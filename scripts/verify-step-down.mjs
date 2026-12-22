// The explorer page's one-time step down from Full, in the production build. A stand-in engine
// reports the frame times each case asks for, so this needs no GPU. Build first.
// WATERSCAPE_BROWSER names a browser executable to use instead of Playwright's Chromium.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createStaticServer } from "./serve.mjs";

const engine = `export async function createWaterscape(canvas, body) {
  const state = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, speed: 40, quality: 2, frames: 0, playing: true },
    diag = { errors: [], frames: 0 },
    ws = { state, diag, settings: {}, lab: {}, width: 0, height: 0, locked: false,
      rt: { describe: () => ({ vendor: "test", architecture: "" }) },
      setPreset: (name) => (state.preset = name || "golden"),
      resize: (w) => { ws.width = w; ws.height = Math.round(w / 2); }, tap() {},
      async step() { diag.frameMs = window.testFrameMs; diag.frames = ++state.frames; diag.ready = true; } };
  return ws;
}`;
const server = createStaticServer(fileURLToPath(new URL("../dist/", import.meta.url)));
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const browser = await chromium.launch({
  ...(process.env.WATERSCAPE_BROWSER ? { executablePath: process.env.WATERSCAPE_BROWSER } : {}),
});
const errors = [];
async function open(query, ms, dismissed = false) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(([frameMs, tips]) => {
    window.testFrameMs = frameMs;
    Object.defineProperty(navigator, "gpu", { value: { requestAdapter: async () => ({}) } });
    if (tips) localStorage.setItem("waterscape.gpuTipDismissed", "1");
  }, [ms, dismissed]);
  await page.route("**/renderer/engine/waterscape.js", (r) => r.fulfill({ contentType: "text/javascript", body: engine }));
  await page.goto(`http://127.0.0.1:${server.address().port}/renderer/explore.html?reservoir=calaveras${query}`);
  await page.waitForFunction(() => window.waterscapeDiagnostics?.ready);
  return page;
}
const quality = (page) => page.inputValue("#quality"),
  pastTheWatch = (page) => page.waitForTimeout(4500); // 1 s settle, 2 s window, and some room
try {
  // Slow at Full: lowered once with a notice, even for someone who dismissed the tips before.
  const slow = await open("", 90, true);
  assert.equal(await quality(slow), "full");
  await slow.waitForSelector("#steppedTip", { state: "visible", timeout: 15000 });
  assert.equal(await quality(slow), "1152");
  assert.deepEqual(await slow.evaluate(() => [window.waterscapeDiagnostics.quality.tier, window.waterscapeDiagnostics.quality.width]), [1, 1152]);
  if (process.env.WATERSCAPE_SHOT) await slow.screenshot({ path: process.env.WATERSCAPE_SHOT });
  // Back to Full is respected, however slow.
  await slow.click("#backToFull");
  await pastTheWatch(slow);
  assert.equal(await quality(slow), "full");
  assert.equal(await slow.isVisible("#steppedTip"), false);
  assert.equal(await slow.evaluate(() => window.waterscapeDiagnostics.quality.tier), 2);

  // Fast enough, a forced tier, and a visitor who already chose: nothing changes by itself.
  const fast = await open("", 20), forced = await open("&quality=high", 90), chosen = await open("", 90);
  await chosen.selectOption("#quality", "1536");
  await chosen.selectOption("#quality", "full");
  await pastTheWatch(chosen);
  for (const page of [fast, forced, chosen]) {
    assert.equal(await quality(page), "full");
    assert.equal(await page.isVisible("#steppedTip"), false);
  }
  assert.deepEqual(errors, []);
  console.log("Step-down checks passed.");
} finally {
  await browser.close();
  server.close();
}

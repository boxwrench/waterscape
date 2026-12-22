// The production build in a browser without WebGPU: no offer that leads nowhere, and a direct
// link to the explorer still shows the reservoir. Needs no GPU. Run `npm run build` first.
// WATERSCAPE_BROWSER names a browser executable to use instead of Playwright's Chromium.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createStaticServer } from "./serve.mjs";

const server = createStaticServer(fileURLToPath(new URL("../dist/", import.meta.url)));
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`,
  browser = await chromium.launch({
    ...(process.env.WATERSCAPE_BROWSER ? { executablePath: process.env.WATERSCAPE_BROWSER } : {}),
  });
async function open(url, noAdapter = false) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } }),
    errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.addInitScript((none) => Object.defineProperty(navigator, "gpu", {
    value: none ? { requestAdapter: async () => null } : undefined,
  }), noAdapter);
  await page.goto(base + url);
  return { page, errors };
}
try {
  // The journey: video and facts, no 3D offers.
  const journey = await open("/");
  await journey.page.waitForFunction(() => document.getElementById("stopName").textContent.length > 0);
  await journey.page.waitForSelector("link[data-prefetch]", { state: "attached" });
  assert.equal(await journey.page.isVisible("#explore"), false);
  assert.equal(await journey.page.isVisible("#fullControls"), false);
  assert.equal(await journey.page.locator("#liveFrame").count(), 0);
  assert.deepEqual(journey.errors, []);

  // Forced live tier: the link is offered, so only the capability check hides it.
  const forced = await open("/?tier=live");
  await forced.page.waitForSelector("#fullControls", { state: "visible" });
  await forced.page.close();

  // A direct link to the explorer: flyover and a link back; no error and no dead controls.
  // Some browsers have no navigator.gpu, others have it but no adapter.
  for (const noAdapter of [false, true]) {
    const { page, errors } = await open("/renderer/explore.html?reservoir=hetch_hetchy", noAdapter);
    await page.waitForSelector("#fallback", { state: "visible" });
    assert.equal(await page.textContent("#fallbackName"), "Hetch Hetchy Reservoir");
    for (const id of ["error", "panel", "survey", "loading", "toggle"])
      assert.equal(await page.isVisible(`#${id}`), false, id);
    await page.waitForFunction(() => document.getElementById("fallbackVideo").readyState >= 1);
    assert.deepEqual(errors, []);
    await page.click("#fallbackLink");
    await page.waitForFunction(() => document.getElementById("stopName")?.textContent === "Hetch Hetchy Reservoir");
    await page.close();
  }

  // A water body that does not exist is still an error.
  const missing = await open("/renderer/explore.html?reservoir=nowhere");
  await missing.page.waitForSelector("#error", { state: "visible" });
  console.log("No-WebGPU checks passed.");
} finally {
  await browser.close();
  server.close();
}

// Eel and Tuolumne in the production build: visitors get the scene controls, ?review=1 adds the
// review tools. The scenes themselves are not started, so this needs no GPU. Build first.
// WATERSCAPE_BROWSER names a browser executable to use instead of Playwright's Chromium.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createStaticServer } from "./serve.mjs";

const scenes = {
  "eel_river/scenes/middle/scotia_bluffs": { visitor: ["pause", "clean"], review: ["mode", "terrain-pass", "pass", "setting-pass", "surface-pass", "water-pass", "measure", "metrics", "environment"] },
  "tuolumne_river/scenes/middle/poopenaut_valley": { visitor: ["native-motion", "clean"], review: ["mode", "water-pass", "measure-native", "river-contact", "guide", "dam", "metrics", "environment"] },
};
const server = createStaticServer(fileURLToPath(new URL("../dist/", import.meta.url)));
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const browser = await chromium.launch({
  ...(process.env.WATERSCAPE_BROWSER ? { executablePath: process.env.WATERSCAPE_BROWSER } : {}),
});
try {
  for (const [scene, ids] of Object.entries(scenes))
    for (const review of [false, true]) {
      const page = await browser.newPage();
      await page.route(/\/(eel|eel-state|tuolumne)\.js$/, (r) => r.fulfill({ contentType: "text/javascript", body: "" }));
      await page.goto(`http://127.0.0.1:${server.address().port}/river-pulse/rivers/${scene}/${review ? "?review=1" : ""}`);
      await page.evaluate(() => (document.getElementById("loading").hidden = true));
      assert.equal(await page.textContent("#review > summary"), review ? "Review tools & runtime cost" : "Scene controls");
      await page.click("#review > summary");
      for (const id of ids.visitor) assert.equal(await page.isVisible(`#${id}`), true, `${scene} ${id}`);
      for (const id of ids.review) assert.equal(await page.isVisible(`#${id}`), review, `${scene} ${id} review=${review}`);
      // Tuolumne's dam and reservoir views swap in their own controls; they are the visitor's too.
      if (scene.startsWith("tuolumne")) {
        await page.evaluate(() => {
          document.getElementById("native-controls").hidden = true;
          document.getElementById("reservoir-controls").hidden = false;
        });
        for (const id of ["light", "motion"]) assert.equal(await page.isVisible(`#${id}`), true, id);
      }
      await page.close();
    }
  console.log("Review tool checks passed.");
} finally {
  await browser.close();
  server.close();
}

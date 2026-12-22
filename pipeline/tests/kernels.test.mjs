import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { compile } from "../../vendor/cuda-webshader/compiler/compiler.js";
import { kernelNames, kernelOptions, slimKernel } from "../../renderer/engine/kernels.js";
import { buildKernels } from "../../scripts/build-kernels.mjs";

const root = new URL("../../", import.meta.url),
  source = await readFile(new URL("renderer/water.cu", root), "utf8"),
  loader = await readFile(new URL("renderer/engine/kernels.js", root), "utf8");

test("the build ships every kernel exactly as the browser would translate it", async () => {
  const out = await mkdtemp(path.join(os.tmpdir(), "waterscape-kernels-"));
  await buildKernels(out);
  const shipped = JSON.parse(await readFile(path.join(out, "renderer/water.kernels.json"), "utf8")),
    names = kernelNames(source);
  assert.equal(names.length, 21);
  assert.deepEqual(shipped.map((k) => k.name), names);
  for (const kernel of shipped) {
    const fresh = slimKernel(compile(source, kernelOptions(kernel.name)));
    assert.equal(kernel.wgsl, fresh.wgsl, kernel.name);
    // JSON drops keys whose value is undefined; everything else must survive.
    assert.deepEqual(kernel, JSON.parse(JSON.stringify(fresh)), kernel.name);
  }
  assert.match(await readFile(path.join(out, "renderer/engine/kernels.js"), "utf8"),
    /const PREBUILT = "\.\.\/water\.kernels\.json";/);
});

test("the committed loader translates water.cu itself", () => {
  assert.match(loader, /^const PREBUILT = null;$/m);
});

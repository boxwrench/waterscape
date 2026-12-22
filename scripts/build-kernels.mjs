// Translates renderer/water.cu to WGSL once and points the built kernels.js at the result, so
// browsers do not repeat it on every engine start. Used by build.mjs; the output is never committed.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { compile } from "../vendor/cuda-webshader/compiler/compiler.js";
import { kernelNames, kernelOptions, slimKernel } from "../renderer/engine/kernels.js";

const root = path.resolve(import.meta.dirname, "..");

export async function buildKernels(out) {
  const source = await readFile(path.join(root, "renderer/water.cu"), "utf8"),
    kernels = kernelNames(source).map((name) => slimKernel(compile(source, kernelOptions(name)))),
    loader = await readFile(path.join(root, "renderer/engine/kernels.js"), "utf8"),
    built = loader.replace(/^const PREBUILT = null;$/m, 'const PREBUILT = "../water.kernels.json";');
  if (built === loader) throw Error("kernels.js has no PREBUILT line to fill in");
  await mkdir(path.join(out, "renderer/engine"), { recursive: true });
  await writeFile(path.join(out, "renderer/water.kernels.json"), JSON.stringify(kernels));
  await writeFile(path.join(out, "renderer/engine/kernels.js"), built);
  return kernels.length;
}

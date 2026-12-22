import { readFile } from "node:fs/promises";
import { compile } from "../vendor/cuda-webshader/compiler/compiler.js";
import { kernelNames, kernelOptions } from "../renderer/engine/kernels.js";
const source = await readFile(new URL("../renderer/water.cu", import.meta.url), "utf8");
for (const entry of kernelNames(source))
  console.log(`${entry}: ${compile(source, kernelOptions(entry)).wgsl.length} WGSL bytes`);

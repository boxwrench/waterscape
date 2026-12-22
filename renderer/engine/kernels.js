// The kernels of renderer/water.cu, ready for GpuRuntime.kernel(). In development they are
// translated from CUDA to WGSL here, so an edit to water.cu shows on reload. `npm run build`
// translates them once and points PREBUILT, in the built copy only, at the result.
const PREBUILT = null;

// One-dimensional sums run in rows of 64; everything else in 8 × 8 blocks.
const ROWS = new Set(["spectrum_rows", "spectrum_norm", "lens_rows"]);

export const kernelNames = (source) => [...source.matchAll(/__global__ void (\w+)/g)].map((m) => m[1]);

export const kernelOptions = (name) => ({ entry: name, workgroupSize: ROWS.has(name) ? [64, 1, 1] : [8, 8, 1] });

// What the runtime reads of a translated kernel; the rest (syntax trees) is many times larger.
export const slimKernel = ({ name, entryPoint, wgsl, metadata, children }) => ({ name, entryPoint, wgsl, metadata, children });

// → [{ name, args }], where args are the arguments for GpuRuntime.kernel().
export async function loadKernels() {
  const get = async (file) => {
    const r = await fetch(new URL(file, import.meta.url));
    if (!r.ok) throw new Error(`${r.status} ${file}`);
    return r;
  };
  if (PREBUILT) return (await (await get(PREBUILT)).json()).map((kernel) => ({ name: kernel.name, args: [kernel] }));
  const source = await (await get("../water.cu")).text();
  return kernelNames(source).map((name) => ({ name, args: [source, kernelOptions(name)] }));
}

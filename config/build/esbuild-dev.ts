import esbuild from "esbuild";
import { config } from "./esbuild-config.ts";

const PORT = Number(process.env.PORT) || 3000;

let ctx = await esbuild.context({
  ...config,
  sourcemap: true,
});

await ctx.watch();

await ctx.serve({
  servedir: config.outdir,
  port: PORT,
});

console.log(`Dev server running at http://localhost:${PORT}`);

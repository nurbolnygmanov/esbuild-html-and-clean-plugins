import esbuild from "esbuild";
import { config } from "./esbuild-config.ts";

await esbuild.build(config);

console.log("Production build completed.");

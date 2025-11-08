import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { type BuildOptions } from "esbuild";
import { cleanPlugin } from "./plugins/clean-plugin.ts";
import { HTMLPlugin } from "./plugins/html-plugin.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const mode = process.env.MODE || "development";

const isDev = mode === "development";
const isProd = mode === "production";

export const config: BuildOptions = {
  outdir: resolvePath("build"),
  entryPoints: [resolvePath("src", "index.tsx")],
  entryNames: "[dir]/[name]-[hash]",
  bundle: true,
  minify: isProd,
  sourcemap: isDev,
  tsconfig: resolvePath("tsconfig.json"),
  loader: {
    ".png": "file",
  },
  define: {
    "process.env.MODE": JSON.stringify(mode),
  },
  plugins: [
    cleanPlugin,
    HTMLPlugin({
      template: resolvePath("public", "index.html"),
      filename: "index.html",
    }),
  ],
  metafile: true,
};

function resolvePath(...segments: string[]) {
  return path.resolve(__dirname, "..", "..", ...segments);
}

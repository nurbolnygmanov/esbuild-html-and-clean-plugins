import { type Plugin } from "esbuild";
import { rm, stat } from "fs/promises";

export const cleanPlugin: Plugin = {
  name: "cleanPlugin",
  setup(build) {
    build.onStart(async () => {
      try {
        const outdir = build.initialOptions.outdir;
        console.log("outdir", outdir);
        if (outdir) {
          // Check if the directory actually exists on the filesystem
          try {
            const stats = await stat(outdir);
            if (stats.isDirectory()) {
              await rm(outdir, { recursive: true });
            }
          } catch (error: any) {
            // Directory doesn't exist, which is fine - nothing to clean
            if (error.code !== "ENOENT") {
              throw error; // Re-throw if it's a different error
            }
          }
        }
      } catch (error) {
        console.error("Error during cleaning:", error);
      }
    });

    build.onEnd(() => {
      console.log("Build process completed.");
    });
  },
};

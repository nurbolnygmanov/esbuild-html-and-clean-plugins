import { type Plugin } from "esbuild";
import { writeFile, readFile } from "fs/promises";
import path from "path";

export const HTMLPlugin = (options: {
  template: string;
  filename: string;
}): Plugin => {
  return {
    name: "html-plugin",
    setup(build) {
      build.onEnd(async (result) => {
        if (
          result.errors.length > 0 ||
          !result.metafile ||
          !build.initialOptions.outdir
        )
          return;

        const outDir = path.resolve(build.initialOptions.outdir);
        let templateContent = await readFile(
          path.resolve(options.template),
          "utf8"
        );

        function stripDirectoryPrefix(output: string) {
          const lastDir = path.basename(outDir);
          return output.startsWith(lastDir)
            ? output.slice(lastDir.length)
            : output;
        }

        const outputs = Object.keys(result.metafile.outputs)
          .filter((output) => !output.endsWith(".map"))
          .map((output) => {
            const fullPath = path.isAbsolute(output)
              ? output
              : path.resolve(outDir, output);
            return stripDirectoryPrefix(
              path.relative(outDir, fullPath).replace(/\\/g, "/")
            );
          })
          .filter((p) => p && !p.startsWith(".."));

        const scripts = outputs
          .filter((p) => p.endsWith(".js"))
          .map((p) => `<script src="${p}"></script>`)
          .join("\n");

        const styles = outputs
          .filter((p) => p.endsWith(".css"))
          .map((p) => `<link rel="stylesheet" href="${p}">`)
          .join("\n");

        let htmlContent = templateContent;

        // Try to replace comments if they exist
        const hasScriptsComment = htmlContent.includes("<!-- SCRIPTS -->");
        const hasStylesComment = htmlContent.includes("<!-- STYLES -->");

        if (hasScriptsComment && scripts) {
          htmlContent = htmlContent.replace("<!-- SCRIPTS -->", scripts);
        }
        if (hasStylesComment && styles) {
          htmlContent = htmlContent.replace("<!-- STYLES -->", styles);
        }

        // If comments don't exist, inject in appropriate places
        if (!hasStylesComment && styles) {
          const headCloseIndex = htmlContent.indexOf("</head>");
          if (headCloseIndex !== -1) {
            htmlContent =
              htmlContent.slice(0, headCloseIndex) +
              "\n    " +
              styles +
              "\n  " +
              htmlContent.slice(headCloseIndex);
          }
        }

        if (!hasScriptsComment && scripts) {
          const bodyCloseIndex = htmlContent.indexOf("</body>");
          if (bodyCloseIndex !== -1) {
            htmlContent =
              htmlContent.slice(0, bodyCloseIndex) +
              "\n    " +
              scripts +
              "\n  " +
              htmlContent.slice(bodyCloseIndex);
          }
        }

        const outputPath = path.resolve(outDir, options.filename);
        await writeFile(outputPath, htmlContent, "utf8");
        console.log(`✅ HTML file generated at: ${outputPath}`);
      });
    },
  };
};

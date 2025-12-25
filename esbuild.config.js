import esbuild from "esbuild";

esbuild.build({
  entryPoints: ["src/index.js"],
  outfile: "dist/os-faker.bundle.js",
  bundle: true,
  minify: true,
  format: "iife",
  globalName: "OSFakerBundle",
  sourcemap: false,
  target: "es2018"
}).catch(() => process.exit(1));

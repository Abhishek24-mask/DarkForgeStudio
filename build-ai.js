const esbuild = require("esbuild");

esbuild
  .build({
    entryPoints: ["background-removal.js"],
    bundle: true,
    outfile: "background-removal.bundle.js",
    platform: "browser",
    format: "iife",
    target: ["chrome120"],
  })
  .catch(() => process.exit(1));

import { defineConfig } from "vite"

export default defineConfig({
  root: ".",
  build: {
    // generate .vite/manifest.json in outDir
    manifest: true,
    // the default is already ./index.html
    rollupOptions: {
      input: '/index.html',
    },
  },
})

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import path from "node:path";

const frontendRoot = path.dirname(fileURLToPath(import.meta.url));

// The Prediction Studio is a React island mounted into the existing
// (vanilla JS) ML Playground page. The build emits fixed-name assets into
// public/prediction-studio/ so public/index.html can reference them
// directly and server.js can serve them as static files.
export default defineConfig({
  root: frontendRoot,
  base: "/prediction-studio/",
  plugins: [react()],
  build: {
    outDir: path.join(frontendRoot, "..", "public", "prediction-studio"),
    emptyOutDir: true,
    rollupOptions: {
      input: path.join(frontendRoot, "src", "main.jsx"),
      output: {
        entryFileNames: "prediction-studio.js",
        chunkFileNames: "prediction-studio.js",
        assetFileNames: "prediction-studio.[ext]",
      },
    },
  },
});

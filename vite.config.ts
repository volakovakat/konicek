/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // Na GitHub Pages běží appka na podadrese /konicek/. Dev server zůstává v kořeni.
  base: command === "build" || isPreview ? "/konicek/" : "/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "node",
  },
}));

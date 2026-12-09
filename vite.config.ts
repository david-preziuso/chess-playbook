import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // The GitHub Pages build serves the app from /chess-playbook/ (see .github/workflows/pages.yml).
  base: process.env.BASE_PATH ?? "/",
  plugins: [react(), tailwindcss()],
  server: {
    port: 4731,
    host: true,
  },
  preview: {
    port: 4731,
    host: true,
  },
});

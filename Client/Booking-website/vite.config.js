import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/book": {
        target:
          "http://localhost:8000" || "https://music-booking-website.vercel.app",
        changeOrigin: true,

        rewrite: (path) => path.replace(/^\/book/, ""),
      },
    },
  },
});

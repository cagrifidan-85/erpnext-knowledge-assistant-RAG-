import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      "/health": {
        target: "http://localhost:5141",
      },
    },
  },
});

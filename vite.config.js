
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const { TMDB_TOKEN } = loadEnv(mode, process.cwd(), "TMDB_");

  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api/movies": {
          target: "https://api.themoviedb.org",
          changeOrigin: true,
          rewrite: (path) =>
            path.replace("/api/movies", "/3/movie/popular"),
          headers: {
            Authorization: `Bearer ${TMDB_TOKEN ?? ""}`,
            Accept: "application/json",
          },
        },
      },
    },
  };
});

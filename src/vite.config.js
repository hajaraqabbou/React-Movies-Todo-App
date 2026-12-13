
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

          rewrite: (path) => {
            const url = new URL(path, "http://localhost");
            const page = url.searchParams.get("page") || "1";

            return `/3/movie/popular?language=fr-FR&page=${page}`;
          },

          headers: {
            Authorization: `Bearer ${TMDB_TOKEN ?? ""}`,
            Accept: "application/json",
          },
        },
      },
    },
  };
});

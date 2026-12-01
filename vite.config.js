import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // load every variable from .env (not only VITE_ ones)
  const env = loadEnv(mode, process.cwd(), "");
  const token = (env.TMDB_TOKEN || env.VITE_TMDB_TOKEN || "").trim();
  const api = new URL(
    (env.TMDB_API_URL || env.VITE_API_URL || "https://api.themoviedb.org/3").trim(),
  );
  const basePath = api.pathname.replace(/\/+$/, "");

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: "serve",
    },
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    server: {
      // Local stand-in for api/tmdb.js: /api/tmdb?path=/movie/popular -> TMDB
      proxy: {
        "/api/tmdb": {
          target: api.origin,
          changeOrigin: true,
          headers: { Authorization: `Bearer ${token}` },
          rewrite: (p) => {
            const url = new URL(p, "http://localhost");
            const path = url.searchParams.get("path") || "";
            url.searchParams.delete("path");
            const qs = url.searchParams.toString();
            return `${basePath}${path}${qs ? `?${qs}` : ""}`;
          },
        },
      },
    },
  };
});

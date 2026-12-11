import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  // Dynamically parse VITE_API_BASE_URL to configure dev proxy
  let proxyTarget = "https://sysadmin.scottishhighdxp.com";
  let proxyPrefix = "/api/v1";

  if (env.VITE_API_BASE_URL) {
    const trimmedUrl = env.VITE_API_BASE_URL.trim();
    if (trimmedUrl.startsWith("http://") || trimmedUrl.startsWith("https://")) {
      try {
        const parsedUrl = new URL(trimmedUrl);
        proxyTarget = parsedUrl.origin;
        if (parsedUrl.pathname && parsedUrl.pathname !== "/") {
          proxyPrefix = parsedUrl.pathname.endsWith("/")
            ? parsedUrl.pathname.slice(0, -1)
            : parsedUrl.pathname;
        }
      } catch {
        // Keep default if URL parsing fails
      }
    } else if (trimmedUrl.startsWith("/")) {
      proxyPrefix = trimmedUrl.endsWith("/") ? trimmedUrl.slice(0, -1) : trimmedUrl;
    }
  }

  return {
    plugins: [react()],

    server: {
      proxy: {
        [proxyPrefix]: {
          target: proxyTarget,
          changeOrigin: true,
          secure: false,
        },
      },
    },

    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
          silenceDeprecations: [
            "legacy-js-api",
            "global-builtin",
            "color-functions",
            "import",
          ],
        },
      },
    },

    assetsInclude: ["**/*.jpg", "**/*.png", "**/*.svg", "**/*.jpeg", "**/*.webp"],

    build: {
      assetsInlineLimit: 4096,
      cssCodeSplit: true,
      sourcemap: false,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules")) {
              if (id.includes("react") || id.includes("react-dom") || id.includes("react-router-dom")) {
                return "vendor";
              }
              if (id.includes("@tanstack/react-query")) {
                return "query";
              }
              if (id.includes("react-helmet-async")) {
                return "helmet";
              }
            }
          },
        },
      },
    },
  };
});

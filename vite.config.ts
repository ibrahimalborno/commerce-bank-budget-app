import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { type Plugin, defineConfig, loadEnv } from "vite";

/** Files that need the app's name or address, written during the build. */
function siteFiles(name: string): Plugin {
  // Vercel sets this. Link previews only work with a full address.
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return {
    name: "site-files",
    transformIndexHtml: () =>
      host
        ? [
            {
              tag: "meta",
              attrs: {
                property: "og:image",
                content: `https://${host}/share.png`,
              },
            },
          ]
        : [],
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "manifest.webmanifest",
        source: JSON.stringify({
          name,
          short_name: name,
          start_url: "/overview",
          display: "standalone",
          background_color: "#f1f6f2",
          theme_color: "#0c6b45",
          icons: [192, 512].map((size) => ({
            src: `/icon-${size}.png`,
            sizes: `${size}x${size}`,
            type: "image/png",
            purpose: "any maskable",
          })),
        }),
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    siteFiles(loadEnv(mode, process.cwd()).VITE_APP_NAME),
  ],
}));

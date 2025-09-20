import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon-16x16.svg",
        "favicon-32x32.svg",
        "budget_and_beyond.png",
      ],
      manifest: {
        name: "Budget & Beyond - Your Financial Freedom Journey",
        short_name: "Budget & Beyond",
        description:
          "A comprehensive financial tracking app to manage your budget, debt, savings, and investments",
        theme_color: "#3B82F6",
        background_color: "#F8FAFC",
        display: "standalone",
        orientation: "portrait-primary",
        scope: "/",
        start_url: "/",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any maskable",
          },
          {
            src: "/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
        shortcuts: [
          {
            name: "Dashboard",
            short_name: "Dashboard",
            description: "View your financial overview",
            url: "/dashboard",
            icons: [
              {
                src: "/icons/icon-192x192.png",
                sizes: "192x192",
              },
            ],
          },
          {
            name: "Budget Planner",
            short_name: "Budget",
            description: "Plan your monthly budget",
            url: "/budget-planner",
            icons: [
              {
                src: "/icons/icon-192x192.png",
                sizes: "192x192",
              },
            ],
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,woff2}"],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
});

// Vite + React. `npm run dev` forwards /api to JOBS_API_ORIGIN (default a local server on :5000), adding the jobs
// site's forwarder headers when JOBS_PROXY_SECRET is set locally (the same thing middleware.js does on Vercel).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const target = process.env.JOBS_API_ORIGIN || "http://localhost:5000";
const secret = process.env.JOBS_PROXY_SECRET || "";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target,
        changeOrigin: true,
        configure: (proxy) => {
          proxy.on("proxyReq", (req) => {
            if (secret) { req.setHeader("x-tdc-jobs-proxy", secret); req.setHeader("x-tdc-visitor-ip", "127.0.0.1"); }
          });
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.js"],
  },
});

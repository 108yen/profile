import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  assetPrefix: "./",
  experimental: {
    // Next.js 16.5: the React debug channel deadlocks hydration in headless
    // browsers, which hangs the Playwright tests on the loading overlay.
    reactDebugChannel: false,
  },
  output: "export",
  turbopack: {
    rules: {
      "*.{glsl,vert}": {
        as: "*.js",
        loaders: ["raw-loader"],
      },
    },
  },
}

export default nextConfig

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // HYPEWAVE runs client-heavy (Web Audio, Spotify SDK). Server only proxies secrets.
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  env: {
    NEXT_PUBLIC_DEMO_ONLY: String(!(
      process.env.SPOTIFY_CLIENT_ID && process.env.SPOTIFY_CLIENT_SECRET &&
      process.env.SPOTIFY_REDIRECT_URI && process.env.LLM_API_KEY && process.env.LLM_PROVIDER
    )),
  },
};

export default nextConfig;

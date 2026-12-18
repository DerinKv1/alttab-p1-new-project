// Next.js yapılandırması.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3"],
  // Next.js'in "npm run dev" sırasında kendiliğinden AGENTS.md üretmesini kapatır.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;

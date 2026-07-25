import type { NextConfig } from "next";

export const legacyRedirects = [
  { source: "/index.html", destination: "/", permanent: true },
  {
    source: "/solucoes.html",
    destination: "/solucoes",
    permanent: true,
  },
  { source: "/ia.html", destination: "/aura", permanent: true },
  { source: "/ia", destination: "/aura", permanent: true },
  { source: "/sobre.html", destination: "/sobre", permanent: true },
  { source: "/contato.html", destination: "/contato", permanent: true },
] as const;

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [...legacyRedirects];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

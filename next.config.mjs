/** @type {import('next').NextConfig} */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
let supabaseHostname = "";
try {
  const parsed = new URL(supabaseUrl);
  if (parsed.protocol === "https:") supabaseHostname = parsed.hostname;
} catch {}

const nextConfig = {
  /* config options here */
  ...(supabaseHostname
    ? {
        images: {
          remotePatterns: [
            {
              protocol: "https",
              hostname: supabaseHostname,
              pathname: "/storage/v1/object/public/portfolio/**",
            },
          ],
        },
      }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The social card and X header read these at request time.
  outputFileTracingIncludes: {
    "/opengraph-image": ["./src/assets/fonts/*.woff"],
    "/brand/x-header": ["./src/assets/fonts/*.woff"],
    "/brand/linkedin-banner": ["./src/assets/fonts/*.woff"],
  },
};

export default nextConfig;

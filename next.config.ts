import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* Align file tracing with this app when other lockfiles exist on the machine. */
  outputFileTracingRoot: path.join(process.cwd()),
};

export default nextConfig;

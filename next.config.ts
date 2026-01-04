import type { NextConfig } from "next";

/** Configuration used by Next.Js to control the compile process. */
const nextConfig: NextConfig = {
    // Compile to static HTML
    'output': 'export',

    // Automated best practice code patcher at compile time
    'reactCompiler': true,

    // Ensure that in dev mode that additional checks are performed to catch common bugs
    'reactStrictMode': true
};

// Expose the config to the Next.JS compiler
export default nextConfig;

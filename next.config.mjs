/** @type {import('next').NextConfig} */
const nextConfig = {
  // Off on purpose: in dev, StrictMode mounts every effect twice, which leaves Sandpack's preview client stuck at "initializing".
  // The preview still renders, but it then ignores edits (no live update, Run shows the old code).
  reactStrictMode: false,
  // Scenario folders, temp run folders and mini-projects are not part of the app bundle.
  outputFileTracingExcludes: { '/*': ['./projects/**', './.runs/**'] },
  // The server reads scenarios/ at request time with computed paths, which the file tracer cannot see. Without this a
  // serverless deployment (Vercel) would start with an empty scenario list.
  outputFileTracingIncludes: { '/*': ['./scenarios/**/*'] },
};
export default nextConfig;

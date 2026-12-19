import path from "node:path";
import { fileURLToPath } from "node:url";

// Keep Next.js inside this folder, even though it lives inside the dashboard repo.
const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
export default { turbopack: { root } };

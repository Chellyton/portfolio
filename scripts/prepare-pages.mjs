import { access, cp, rm } from "node:fs/promises";

const serverEntry = new URL("../dist/server/index.js", import.meta.url);
const serverManifest = new URL(
  "../dist/server/__vite_rsc_assets_manifest.js",
  import.meta.url,
);
const serverSsr = new URL("../dist/server/ssr", import.meta.url);
const pagesEntry = new URL("../dist/client/index.js", import.meta.url);
const pagesWorker = new URL("../dist/client/_worker.js", import.meta.url);
const pagesManifest = new URL(
  "../dist/client/__vite_rsc_assets_manifest.js",
  import.meta.url,
);
const pagesSsr = new URL("../dist/client/ssr", import.meta.url);
const generatedWorkerConfig = new URL(
  "../.wrangler/deploy/config.json",
  import.meta.url,
);

await access(serverEntry);
await rm(pagesSsr, { force: true, recursive: true });
await cp(serverEntry, pagesEntry);
await cp(serverEntry, pagesWorker);
await cp(serverManifest, pagesManifest);
await cp(serverSsr, pagesSsr, { recursive: true });
await rm(generatedWorkerConfig, { force: true });

console.log("Cloudflare Pages output is ready.");

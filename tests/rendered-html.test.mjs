import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders Chellyton's portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Chellyton \| Desenvolvedor Web/);
  assert.match(html, /Sites que transformam/);
  assert.match(html, /chellyton-portrait\.png/);
  assert.doesNotMatch(html, /_vinext\/image/);
  assert.match(html, /wa\.me\/5561981075351/);
  assert.match(html, /Conversar sobre meu projeto/);
  assert.match(html, /Processo colaborativo/);
  assert.match(html, /danielle-mesquita-advocacia\.vercel\.app/);
  assert.match(html, /renato-silva-advocacia\.vercel\.app/);
  assert.match(html, /advocacia-almeida-rodrigues\.vercel\.app/);
  assert.match(html, /previas-iota\.vercel\.app\/demo-odonto/);
  assert.match(html, /previas-iota\.vercel\.app\/demo-estetica/);
  assert.match(html, /previas-iota\.vercel\.app\/demo-orto/);
  assert.match(html, /id="advocacia"/);
  assert.match(html, /id="saude"/);
  assert.doesNotMatch(html, /react-loading-skeleton|codex-preview/i);
  assert.doesNotMatch(html, /url\([A-Z]:[\\/]|_vinext_fonts/i);
});

test("keeps static assets outside the Pages Worker", async () => {
  const routes = JSON.parse(
    await readFile(new URL("../public/_routes.json", import.meta.url), "utf8"),
  );

  assert.deepEqual(routes, {
    version: 1,
    include: ["/*"],
    exclude: ["/assets/*", "/chellyton-portrait.png", "/og.png"],
  });
});

test("keeps the production dependencies free of unused database tooling", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );

  assert.equal(packageJson.dependencies["drizzle-orm"], undefined);
  assert.equal(packageJson.devDependencies["drizzle-kit"], undefined);
  assert.equal(packageJson.scripts["db:generate"], undefined);

  await assert.rejects(access(new URL("../db/index.ts", import.meta.url)));
  await assert.rejects(access(new URL("../drizzle.config.ts", import.meta.url)));
});

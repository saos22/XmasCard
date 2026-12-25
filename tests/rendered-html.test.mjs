import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the Christmas card", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>For Alina, Jon &amp; Walnut \| Merry Christmas<\/title>/i);
  assert.match(html, /For <em>Alina,<\/em>/);
  assert.match(html, /Walnut/);
});

test("includes the requested interactive card capabilities", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.match(page, /walnutPhotos/);
  assert.match(page, /cat-deck/);
  assert.match(page, /Show Joey photo/);
  assert.match(page, /photo-lightbox/);
  assert.match(page, /autoPlay/);
  assert.match(page, /onCanPlay/);
  assert.match(page, /mute/);
  assert.match(page, /cardmusic\.mp3/);
  assert.match(page, /Pet Walnut/);
  assert.match(page, /Previous Joey photo/);
  assert.match(page, /Next Joey photo/);
  assert.doesNotMatch(page, /Your wish for 2026/);
  assert.match(css, /prefers-reduced-motion/);
});

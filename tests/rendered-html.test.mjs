import assert from "node:assert/strict";
import test from "node:test";

async function request(pathname) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the Chinese commercial homepage", async () => {
  const response = await request("/zh");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /把业务流程，建设成/);
  assert.match(html, /预约业务诊断/);
  assert.match(html, /ENTERPRISE AI ENGINEERING/);
  assert.match(html, /hrefLang="en"/);
});

test("renders an English solution and an insight article", async () => {
  const solution = await request("/en/solutions/ai-rd");
  assert.equal(solution.status, 200);
  assert.match(await solution.text(), /Agents do not replace the whole role/);

  const article = await request("/en/insights/demo-to-production");
  assert.equal(article.status, 200);
  assert.match(await article.text(), /Why demos are easy/);
});

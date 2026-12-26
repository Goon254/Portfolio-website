import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import { isPublicAddress, parseAddress, publicLookup, type Page } from "../lib/inspect/fetch.ts";
import { inspect } from "../lib/inspect/index.ts";
import { parseRobots } from "../lib/inspect/robots.ts";
import { readPage } from "../lib/inspect/rules.ts";

const page = (body: string): Page => ({ url: "https://example.com/", status: 200, type: "text/html", body, ms: 1, robotsHeader: "", redirected: false });

test("private and reserved addresses are refused", () => {
  for (const ip of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "fe80::1", "fc00::1", "::ffff:127.0.0.1", "64:ff9b::7f00:1", "2002:7f00:1::"])
    assert.equal(isPublicAddress(ip), false, ip);
  for (const ip of ["8.8.8.8", "1.1.1.1", "2606:4700:4700::1111"]) assert.equal(isPublicAddress(ip), true, ip);
});

test("unsafe addresses are refused before any connection", () => {
  for (const bad of ["http://127.0.0.1", "http://2130706433", "http://0x7f.1", "http://[::1]/", "localhost", "http://example.com:8080", "ftp://example.com", "https://a:b@example.com", "file:///etc/passwd", ""])
    assert.throws(() => parseAddress(bad), Error, bad);
  assert.equal(parseAddress(" Example.com/menu#top ").href, "https://example.com/menu");
});

test("a name that points to a private network is refused at connection time", async () => {
  const error = await new Promise((done) => publicLookup("localhost", { all: true }, (e) => done(e)));
  assert.match(String(error), /public web/);
});

test("robots rules: longest match wins and wildcards work", () => {
  const r = parseRobots("User-agent: *\nDisallow: /private\nAllow: /private/menu\nDisallow: /*.pdf$\n\nUser-agent: Googlebot\nDisallow: /\nSitemap: https://e.com/s.xml");
  assert.equal(r.allows("/", "Other"), true);
  assert.equal(r.allows("/private/x", "Other"), false);
  assert.equal(r.allows("/private/menu", "Other"), true);
  assert.equal(r.allows("/a.pdf", "Other"), false);
  assert.equal(r.allows("/a.pdf?x", "Other"), true);
  assert.equal(r.allows("/", "Googlebot"), false);
  assert.deepEqual(r.sitemaps, ["https://e.com/s.xml"]);
});

test("a page is read correctly", () => {
  const r = readPage(page(`<html lang=en><head><title>Chapati &amp; tea</title><meta name=viewport content="width=device-width"><script src=a.js></script><script defer src=b.js></script></head>
    <body><h1>Fresh <b>chapati</b></h1><svg><title>no</title></svg><a href="tel:+1603">Call <i>us</i></a><img src=a><img src=b alt="" width=1><form><input type=email><textarea></textarea></form><script>var hidden="words"</script></body></html>`));
  assert.equal(r.title, "Chapati & tea");
  assert.deepEqual(r.h1, ["Fresh chapati"]);
  assert.deepEqual(r.links, [{ href: "tel:+1603", text: "Call us" }]);
  assert.deepEqual(r.images, { total: 2, noAlt: 1, noSize: 1 });
  assert.equal(r.headScripts, 1);
  assert.equal(r.forms, 1);
  assert.equal(r.lang, "en");
  assert.ok(!r.text.includes("hidden") && !r.text.includes("no "));
});

test("a hostile, deeply nested page is read quickly", () => {
  const started = performance.now();
  readPage(page("<div>".repeat(300_000) + "x"));
  readPage(page("<a href=x>".repeat(100_000)));
  assert.ok(performance.now() - started < 4000);
});

let server: http.Server;
let base = "";
before(async () => {
  server = http.createServer((req, res) => {
    const html = (body: string, code = 200) => { res.writeHead(code, { "content-type": "text/html" }); res.end(body); };
    if (req.url === "/loop") { res.writeHead(302, { location: "/loop" }); return res.end(); }
    if (req.url === "/blocked") return html("no", 403);
    if (req.url === "/big") { res.writeHead(200, { "content-type": "text/html" }); return res.end("x".repeat(3_000_000)); }
    if (req.url === "/app") return html('<div id="root"></div><script src="a.js"></script><script src="b.js"></script><script src="c.js"></script>');
    if (req.url === "/robots.txt") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("User-agent: *\nDisallow: /secret"); }
    if (req.url === "/") return html('<title>Home</title><a href="/about">About</a><a href="/secret">S</a><a href="/gone">Contact</a>');
    if (req.url === "/about") return html("<title>About</title><h1>About</h1>");
    return html("missing", 404);
  }).listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => server.close());

test("a whole site is inspected, and robots rules are respected", async () => {
  const report = await inspect(base, { allowLocal: true });
  assert.deepEqual(report.pages, ["/", "/about"]);
  assert.equal(report.findings.find((f) => f.id === "broken")?.status, "fail");
  assert.equal(report.findings.find((f) => f.id === "sitemap")?.status, "fail");
  assert.ok(report.score >= 0 && report.score <= 100);
  assert.equal(report.score, report.areaScores.reduce((n, a) => n + a.score, 0));
});

test("a site built in the browser is not scored on what we can’t see", async () => {
  const report = await inspect(`${base}/app`, { allowLocal: true });
  assert.equal(report.limited, true);
  for (const id of ["phone", "titles", "h1", "form", "action"]) assert.equal(report.findings.find((f) => f.id === id)?.status, "not-checked", id);
});

test("loops, blocks and oversized pages give clear errors", async () => {
  await assert.rejects(inspect(`${base}/loop`, { allowLocal: true }), /too many times/);
  await assert.rejects(inspect(`${base}/blocked`, { allowLocal: true }), /blocks automated checks/);
  await assert.rejects(inspect(`${base}/big`, { allowLocal: true }), /too large/);
});

/**
 * Reads public web pages safely.
 *
 * Visitors choose the address, so this must never reach a private network.
 * Every connection checks the address it is about to use, which also covers
 * redirects and names that change between lookup and connection.
 */
import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import zlib from "node:zlib";

export const USER_AGENT = "Mozilla/5.0 (compatible; WebsiteInspection/1.0)";
const MAX_BYTES = 2_000_000;
const MAX_UNZIPPED = 4_000_000;
const MAX_REDIRECTS = 5;

export class InspectError extends Error {}

const blocked4 = new net.BlockList();
for (const [address, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8],
  ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24],
  ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24],
  ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const) blocked4.addSubnet(address, bits, "ipv4");

const public6 = new net.BlockList();
public6.addSubnet("2000::", 3, "ipv6");
const blocked6 = new net.BlockList();
for (const [address, bits] of [["2001::", 23], ["2001:db8::", 32], ["2002::", 16], ["3fff::", 20]] as const)
  blocked6.addSubnet(address, bits, "ipv6");

export function isPublicAddress(ip: string): boolean {
  const family = net.isIP(ip);
  if (family === 4) return !blocked4.check(ip, "ipv4");
  if (family === 6) return public6.check(ip, "ipv6") && !blocked6.check(ip, "ipv6");
  return false;
}

/** Turns what a person typed into a web address, or explains the problem. */
export function parseAddress(input: string, allowLocal = false): URL {
  const text = input.trim();
  if (!text || text.length > 500) throw new InspectError("Enter a website address, such as example.com.");
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    throw new InspectError("That doesn’t look like a website address. Try something like example.com.");
  }
  assertAllowed(url, allowLocal);
  url.hash = "";
  return url;
}

function assertAllowed(url: URL, allowLocal: boolean) {
  if (url.protocol !== "http:" && url.protocol !== "https:")
    throw new InspectError("Use an address that starts with http:// or https://.");
  if (url.username || url.password) throw new InspectError("Remove the username and password from the address.");
  if (allowLocal) return;
  if (url.port) throw new InspectError("Use the public address without a port number.");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(host) ? !isPublicAddress(host) : !host.includes("."))
    throw new InspectError("That address isn’t on the public web.");
}

export const publicLookup: net.LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { all: true, family: options.family }, (error, addresses) => {
    if (error) return callback(error, "", 0);
    if (!addresses.length || addresses.some((a) => !isPublicAddress(a.address)))
      return callback(new InspectError("That address isn’t on the public web."), "", 0);
    if (options.all) return (callback as unknown as (e: null, a: dns.LookupAddress[]) => void)(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
};

export type Page = {
  url: string;
  status: number;
  type: string;
  body: string;
  ms: number;
  robotsHeader: string;
  redirected: boolean;
};

export async function getPage(start: URL, allowLocal = false, timeout = 8000): Promise<Page> {
  let url = start;
  const deadline = Date.now() + timeout;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    assertAllowed(url, allowLocal);
    const reply = await once(url, allowLocal, Math.max(1, deadline - Date.now()));
    if (reply.location) {
      try {
        url = new URL(reply.location, url);
      } catch {
        throw new InspectError("The website redirects to an address that doesn’t work.");
      }
      continue;
    }
    return { ...reply, url: url.href, redirected: hop > 0 };
  }
  throw new InspectError("The website redirects too many times.");
}

type Reply = Omit<Page, "url" | "redirected"> & { location?: string };

function once(url: URL, allowLocal: boolean, timeout: number): Promise<Reply> {
  return new Promise((resolve, reject) => {
    const started = performance.now();
    const client = url.protocol === "https:" ? https : http;
    const request = client.request(
      url,
      {
        lookup: allowLocal ? undefined : publicLookup,
        headers: {
          "user-agent": USER_AGENT,
          accept: "text/html,application/xhtml+xml,text/plain,application/xml;q=0.8",
          "accept-encoding": "gzip, br, deflate",
        },
      },
      (response) => {
        const ms = Math.round(performance.now() - started);
        const status = response.statusCode ?? 0;
        const header = (name: string) => String(response.headers[name] ?? "");
        if (status >= 300 && status < 400 && response.headers.location) {
          response.destroy();
          clearTimeout(timer);
          return resolve({ status, type: "", body: "", ms, robotsHeader: "", location: response.headers.location });
        }
        const chunks: Buffer[] = [];
        let size = 0;
        response.on("data", (chunk: Buffer) => {
          size += chunk.length;
          if (size > MAX_BYTES) return request.destroy(new InspectError("The page is too large to inspect."));
          chunks.push(chunk);
        });
        response.on("error", fail);
        response.on("end", () => {
          clearTimeout(timer);
          try {
            resolve({
              status,
              type: header("content-type"),
              body: unzip(Buffer.concat(chunks), header("content-encoding")).toString("utf8"),
              ms,
              robotsHeader: header("x-robots-tag"),
            });
          } catch {
            reject(new InspectError("The page couldn’t be read."));
          }
        });
      },
    );
    const timer = setTimeout(() => request.destroy(new InspectError("The website took too long to answer.")), timeout);
    function fail(error: Error) {
      clearTimeout(timer);
      reject(error instanceof InspectError ? error : new InspectError("We couldn’t reach that website. Check the address and try again."));
    }
    request.on("error", fail);
    request.end();
  });
}

function unzip(body: Buffer, encoding: string): Buffer {
  const options = { maxOutputLength: MAX_UNZIPPED };
  if (!body.length) return body;
  if (encoding.includes("br")) return zlib.brotliDecompressSync(body, options);
  if (encoding.includes("gzip")) return zlib.gunzipSync(body, options);
  if (encoding.includes("deflate")) return zlib.inflateSync(body, options);
  return body;
}

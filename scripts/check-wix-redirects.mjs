// Checks that every old Wix URL 301/308s to a working page on the new site
// in exactly one hop.
//
// Live (after DNS points at Vercel):
//   node scripts/check-wix-redirects.mjs
// Local (against `npm run build && npm start`):
//   node scripts/check-wix-redirects.mjs --local http://localhost:3000
//
// Local mode sends the old hostname in the Host header so the host-based
// redirects fire, then fetches the destination path from the local server.

import fs from "node:fs";
import http from "node:http";
import https from "node:https";

const args = process.argv.slice(2);
const localIdx = args.indexOf("--local");
const local = localIdx >= 0 ? new URL(args[localIdx + 1] || "http://localhost:3000") : null;
const OLD_HOSTS = ["www.kimberlykingauthor.com", "kimberlykingauthor.com"];
const NEW_ORIGIN = "https://www.toughtopicsmom.com";

const paths = fs
  .readFileSync(new URL("./wix-old-urls.txt", import.meta.url), "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter(Boolean);

// Raw request with no redirect following, so we see each hop.
function head(url, hostHeader) {
  const u = new URL(url);
  const lib = u.protocol === "https:" ? https : http;
  return new Promise((resolve, reject) => {
    const req = lib.request(
      u,
      { method: "GET", headers: { ...(hostHeader && { Host: hostHeader }), "User-Agent": "redirect-check" } },
      (res) => {
        res.resume();
        resolve({ status: res.statusCode, location: res.headers.location });
      },
    );
    req.on("error", reject);
    req.setTimeout(20000, () => req.destroy(new Error("timeout")));
    req.end();
  });
}

let failures = 0;
for (const host of OLD_HOSTS) {
  for (const path of paths) {
    const from = local ? `${local.origin}${path}` : `https://${host}${path}`;
    const label = `${host}${path}`;
    try {
      const first = await head(from, local ? host : undefined);
      if (![301, 308].includes(first.status) || !first.location?.startsWith(NEW_ORIGIN)) {
        failures++;
        console.log(`FAIL ${label} -> ${first.status} ${first.location ?? ""}`);
        continue;
      }
      const dest = new URL(first.location);
      const destUrl = local ? `${local.origin}${dest.pathname}` : first.location;
      const second = await head(destUrl);
      const ok = second.status === 200;
      if (!ok) failures++;
      console.log(`${ok ? "ok  " : "FAIL"} ${label} -> ${first.status} ${dest.pathname} (${second.status})`);
    } catch (err) {
      failures++;
      console.log(`FAIL ${label} -> ${err.message}`);
    }
  }
}
console.log(failures ? `\n${failures} failure(s)` : "\nAll redirects OK: one hop, destination 200.");
process.exit(failures ? 1 : 0);

// Copies pages, images and PDFs from the old site into this project. Run: npm run migrate
import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import * as cheerio from "cheerio";

const START = process.env.OLD_SITE || "https://assamtourism.gov.in/index.php";
const HOST = new URL(START).host;
const slugOf = (u) => path.basename(u.pathname).replace(/\.(php|html?)$/i, "").toLowerCase();
const queue = [START], seen = new Set(), pages = {}, failed = [], saved = new Map();

async function get(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

async function asset(url) {
  if (saved.has(url)) return saved.get(url);
  try {
    const data = Buffer.from(await (await get(url)).arrayBuffer());
    const ext = path.extname(new URL(url).pathname).toLowerCase();
    const file = createHash("sha1").update(url).digest("hex").slice(0, 16) + ext;
    await writeFile(`public/old/${file}`, data);
    saved.set(url, `/old/${file}`);
  } catch (e) {
    failed.push(`${url} (${e.message})`);
    saved.set(url, null);
  }
  return saved.get(url);
}

await mkdir("public/old", { recursive: true });
while (queue.length && seen.size < 500) {
  const url = new URL(queue.shift());
  url.hash = "";
  if (seen.has(url.href)) continue;
  seen.add(url.href);
  try {
    const $ = cheerio.load(await (await get(url.href)).text());
    $("a[href]").each((_, a) => {
      try {
        const next = new URL($(a).attr("href"), url);
        if (next.host === HOST && /\.(php|html?)$/i.test(next.pathname)) queue.push(next.href);
      } catch {}
    });
    const title = $("title").text().trim();
    $("script,style,noscript,nav,header,footer").remove();
    const blocks = [];
    for (const el of $("body").find("h1,h2,h3,h4,h5,p,li,tr,img,a[href$='.pdf']").toArray()) {
      const node = $(el);
      if (el.name === "img") {
        const src = node.attr("src");
        const local = src && (await asset(new URL(src, url).href));
        if (local) blocks.push({ type: "img", src: local, text: node.attr("alt") || "" });
      } else if (el.name === "a") {
        const local = await asset(new URL(node.attr("href"), url).href);
        if (local) blocks.push({ type: "file", src: local, text: node.text().trim() || "Download PDF" });
      } else {
        if (node.find("p,li,tr").length) continue;
        const text = (el.name === "tr" ? node.children().map((_, c) => $(c).text().trim()).get().join(" | ") : node.text()).replace(/\s+/g, " ").trim();
        if (text) blocks.push({ type: el.name.startsWith("h") ? "heading" : "text", text });
      }
    }
    const slug = slugOf(url);
    if (slug && slug !== "index") pages[slug] = { title, source: url.href, blocks };
    console.log("copied", url.pathname, blocks.length);
  } catch (e) {
    failed.push(`${url.href} (${e.message})`);
  }
}
if (!Object.keys(pages).length) {
  console.error("Nothing copied, content/pages.json left unchanged.", failed);
  process.exit(1);
}
await writeFile("content/pages.json", JSON.stringify(pages, null, 1));
await writeFile("content/migration-report.txt", failed.join("\n") || "No failures");
console.log(`Done: ${Object.keys(pages).length} pages, ${failed.length} failures`);

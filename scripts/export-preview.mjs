// Builds a static, JS-free copy of the site that can be hosted anywhere
// (used for sharing draft previews). Output: ./preview-dist
// Production deploys on Vercel do NOT use this; they run `next build`.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const api = path.join(root, "app/api");
const stash = path.join(root, ".api-stash");
const out = path.join(root, "out");
const dist = path.join(root, "preview-dist");

fs.renameSync(api, stash);
try {
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, PREVIEW_EXPORT: "1" } });
} finally {
  fs.renameSync(stash, api);
}

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(out, dist, { recursive: true });

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

for (const file of walk(dist)) {
  if (!file.endsWith(".html")) continue;
  const rel = path.relative(dist, file);
  const depth = rel.split(path.sep).length - 1;
  const up = depth ? "../".repeat(depth) : "";
  let html = fs.readFileSync(file, "utf8");

  // Drop the React runtime: every page is fully server-rendered HTML.
  html = html.replace(/<script\b(?![^>]*data-keep)[^>]*>[\s\S]*?<\/script>/g, "");
  html = html.replace(/<link[^>]+rel="(?:preload|modulepreload)"[^>]*as="script"[^>]*\/?>/g, "");
  html = html.replace(/<link[^>]+as="script"[^>]*\/?>/g, "");

  // Internal links -> relative .html files.
  html = html.replace(/href="\/([^"#?]*)([?#][^"]*)?"/g, (m, p, q = "") => {
    if (p.startsWith("_next/") || p.startsWith("images/") || /\.\w+$/.test(p)) return `href="${up}${p}${q}"`;
    const target = p === "" ? "index.html" : `${p.replace(/\/$/, "")}.html`;
    return `href="${up}${target}${q.startsWith("?") ? "" : q}"`;
  });
  // Assets -> relative.
  html = html.replace(/(src|srcSet|srcset|content)="\/(_next|images)\//g, `$1="${up}$2/`);
  html = html.replace(/(, )\/(images|_next)\//g, `$1${up}$2/`);
  html = html.replace(/url\(\/images\//g, `url(${up}images/`);
  // Third-party iframes (map) can't render in every preview host: link out instead.
  html = html.replace(/<iframe[^>]*title="Map[^"]*"[^>]*><\/iframe>/g,
    '<a href="https://www.google.com/maps/place/Placencia,+Belize" target="_blank" rel="noopener" style="display:grid;place-items:center;height:100%;font-weight:600">Open Placencia Village in Google Maps</a>');
  fs.writeFileSync(file, html);
}

// Some static hosts reserve names starting with "_": move _next -> assets.
fs.renameSync(path.join(dist, "_next"), path.join(dist, "assets"));
for (const file of walk(dist)) {
  if (!file.endsWith(".html")) continue;
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replaceAll("_next/", "assets/"));
}

// The artifact host wraps the entry page in its own document skeleton, so
// index.html there must be head + body content only.
{
  const f = path.join(dist, "index.html");
  const html = fs.readFileSync(f, "utf8");
  const head = html.match(/<head>([\s\S]*?)<\/head>/)[1].replace(/<meta charSet[^>]*>|<meta name="viewport"[^>]*>/g, "");
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/)[1];
  const artifactHead = head
    .replace(/<link rel="preconnect"[^>]*>/g, "")
    .replace(/<title>[^<]*<\/title>/, "<title>Sam's Services Website</title>");
  fs.writeFileSync(path.join(dist, "index.html"), artifactHead + "\n" + body);
  fs.writeFileSync(path.join(dist, "index.full.html"), html);
}

// CSS: absolute /images urls -> relative to the css file.
for (const file of walk(dist)) {
  if (!file.endsWith(".css")) continue;
  const rel = path.relative(path.dirname(file), path.join(dist, "images"));
  let css = fs.readFileSync(file, "utf8");
  css = css.replace(/url\((["']?)\/images\//g, `url($1${rel}/`);
  fs.writeFileSync(file, css);
}
// Remove files the JS-free preview never loads.
for (const file of walk(dist)) {
  const keep = /\.(html|css|webp|png|jpg|svg|woff2?|ico)$/.test(file) && !/(_not-found|404)\.html$/.test(file);
  if (!keep) fs.rmSync(file);
}
fs.rmSync(path.join(dist, "_not-found"), { recursive: true, force: true });
console.log("Preview written to", dist);

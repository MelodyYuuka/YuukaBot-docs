import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { functionCategories } from "../src/.vuepress/config/functions.ts";

const docsRoot = fileURLToPath(new URL("../", import.meta.url));
const sourceRoot = path.join(docsRoot, "src");
const outputRoot = path.join(sourceRoot, ".vuepress/dist");
const pageDataRoot = path.join(sourceRoot, ".vuepress/.temp/pages");
const hostname = "https://bot.yunmengdu.cn";
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const decode = (text) => text.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const attribute = (tag, name) => decode(tag.match(new RegExp(name + '="([^"]*)"'))?.[1] ?? "");
const route = (file) => "/" + file.replaceAll("\\", "/").replace(/(?:README|index)\.md$/i, "").replace(/\.md$/, "");
const normalize = (url) => url.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
const outputFile = (url) => path.join(outputRoot, url.slice(1) + (url.endsWith("/") ? "index.html" : ".html"));
const exists = async (file) => { try { await access(file); return true; } catch { return false; } };

// 使用构建后的页面元数据读取 frontmatter，避免再实现一套 Markdown / YAML 解析。
const pages = new Map();
for (const entry of await readdir(pageDataRoot, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".html.js")) continue;
  const text = await readFile(path.join(entry.parentPath, entry.name), "utf8");
  const serialized = text.match(/const data = JSON\.parse\(("(?:\\.|[^"\\])*")\)/)?.[1];
  assert(serialized, "无法读取页面元数据：" + entry.name);
  const data = JSON.parse(JSON.parse(serialized));
  if (data.filePathRelative?.endsWith(".md")) pages.set(route(data.filePathRelative), data);
}
assert(pages.size, "请先运行 pnpm docs:build");
const featureRoutes = [...pages].filter(([url, data]) => url.startsWith("/function/") && !data.filePathRelative.endsWith("/README.md")).map(([url]) => url);
const sourceFeatures = (await readdir(path.join(sourceRoot, "function"), { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && entry.name !== "README.md")
  .map((entry) => route(path.relative(sourceRoot, path.join(entry.parentPath, entry.name))));
for (const url of sourceFeatures) check(featureRoutes.includes(url), "构建缺少功能页：" + url);
for (const url of featureRoutes) check(sourceFeatures.includes(url), "构建残留已删除的功能页：" + url);
const listed = new Set();
for (const category of functionCategories) {
  const entries = [...category.sections.flatMap((section) => section.items), ...(category.archived ?? [])];
  for (const entry of entries) {
    check(!entry.link.includes("#"), "分类入口应指向整篇功能：" + entry.link);
    check(featureRoutes.includes(entry.link), "分类入口缺少功能页：" + entry.link);
    listed.add(entry.link);
  }
  for (const entry of category.sections.flatMap((section) => section.items)) {
    check(!entry.link.includes("/archive/"), "历史功能混入正常目录：" + entry.link);
  }
}
for (const url of featureRoutes) check(listed.has(url), "功能未收录到分类：" + url);

const redirects = new Map();
for (const [url, data] of pages) {
  const aliases = data.frontmatter.redirectFrom;
  for (const alias of Array.isArray(aliases) ? aliases : aliases ? [aliases] : []) {
    const old = normalize(alias);
    check(!redirects.has(old), "重复旧地址：" + old);
    check(!pages.has(old), "旧地址与正文页冲突：" + old);
    redirects.set(old, url);
  }
}
const clientRedirectSource = await readFile(path.join(sourceRoot, ".vuepress/.temp/function-redirects.js"), "utf8");
const clientRedirects = JSON.parse(clientRedirectSource.replace(/^export default /, "").trim().replace(/;$/, ""));
for (const [old, destination] of redirects) {
  check(clientRedirects[old] === destination, "缺少站内旧址跳转：" + old);
  const oldHtml = old.endsWith("/") ? old + "index.html" : old + ".html";
  check(clientRedirects[oldHtml] === destination, "缺少站内 HTML 旧址跳转：" + oldHtml);
}
const sitemap = await readFile(path.join(outputRoot, "sitemap.xml"), "utf8");
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1])));
const htmlByRoute = new Map();
for (const [url] of pages) {
  const html = await readFile(outputFile(url), "utf8");
  htmlByRoute.set(url, html);
  if (url === "/404") continue;
  const canonicalTag = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]).find((tag) => attribute(tag, "rel") === "canonical");
  check(attribute(canonicalTag ?? "", "href") === hostname + url, "canonical 不匹配：" + url);
  check(sitemapUrls.has(hostname + url), "sitemap 缺少页面：" + url);
}
for (const [old, destination] of redirects) {
  const html = await readFile(outputFile(old), "utf8");
  check(!redirects.has(destination), "出现连续跳转：" + old);
  check(html.includes('content="noindex"'), "跳转页缺少 noindex：" + old);
  check(!sitemapUrls.has(hostname + old) && !sitemapUrls.has(hostname + old + ".html"), "sitemap 包含旧地址：" + old);
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  check(Boolean(script), "跳转页缺少脚本：" + old);
  if (!script) continue;
  for (const hash of ["", "#\u8df3\u8f6c\u68c0\u67e5"]) {
    let actual;
    vm.runInNewContext(script, { window: { location: { hash, replace: (value) => { actual = value; } } } }, { timeout: 1000 });
    check(actual === destination + hash, "跳转目标或锚点不匹配：" + old);
  }
}

// 检查渲染后的链接与锚点，代码块里的示例不会被当成真实链接。
const ids = new Map([...htmlByRoute].map(([url, html]) => [url, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => decode(m[1])))]));
const visited = new Set();
let localLinks = 0;
for (const [from, html] of htmlByRoute) {
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/g)) {
    const href = decode(match[1]);
    if (!href || href === "#") continue;
    const target = new URL(href, hostname + from);
    if (target.origin !== hostname) continue;
    const key = target.pathname + target.hash;
    if (visited.has(key)) continue;
    visited.add(key);
    const targetRoute = normalize(decodeURIComponent(target.pathname));
    if (pages.has(targetRoute)) {
      localLinks++;
      const anchor = decodeURIComponent(target.hash.slice(1));
      if (anchor) check(ids.get(targetRoute).has(anchor), "锚点不存在：" + from + " → " + href);
    } else if (redirects.has(targetRoute)) {
      check(false, "站内链接仍使用旧地址：" + from + " → " + href);
    } else {
      check(await exists(path.join(outputRoot, decodeURIComponent(target.pathname).slice(1))), "本地链接不存在：" + from + " → " + href);
    }
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(JSON.stringify({ featurePages: featureRoutes.length, catalogEntries: listed.size, redirects: redirects.size, localLinks, checkedPages: htmlByRoute.size }, null, 2));
}

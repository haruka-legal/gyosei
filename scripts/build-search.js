// 記事検索用のデータ（search.json）をサイトごとに作る。
// 各記事ページの <!--search-body--> 〜 <!--/search-body--> の間の本文と、タイトル・説明文を集める。
// 使い方: node scripts/build-search.js _site
const fs = require("fs");
const path = require("path");

const SITE = process.argv[2] || "_site";
const TARGETS = [
  { dir: "gyosei/articles", out: "gyosei/search.json" },
  { dir: "souzoku/articles", out: "souzoku/search.json" },
  { dir: "fuei/articles", out: "fuei/search.json" },
  { dir: "visa/guides", out: "visa/search.json" },
  { dir: "visa/es/guides", out: "visa/es/search.json" },
  { dir: "visa/ja/guides", out: "visa/ja/search.json" },
];
const BODY_MAX = 8000;

const decode = (s) =>
  s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
   .replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

let total = 0;
for (const t of TARGETS) {
  const base = path.join(SITE, t.dir);
  if (!fs.existsSync(base)) continue;
  const items = [];
  for (const slug of fs.readdirSync(base)) {
    const file = path.join(base, slug, "index.html");
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    const m = html.match(/<!--search-body-->([\s\S]*?)<!--\/search-body-->/);
    if (!m) continue;
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    const desc = html.match(/<meta name="description" content="([^"]*)"/);
    items.push({
      u: "/" + t.dir + "/" + slug + "/",
      t: h1 ? text(h1[1]) : slug,
      d: desc ? decode(desc[1]) : "",
      b: text(m[1]).slice(0, BODY_MAX),
    });
  }
  fs.writeFileSync(path.join(SITE, t.out), JSON.stringify(items));
  total += items.length;
}
console.log(`✔ 記事検索のデータを作成（${total} 本）`);

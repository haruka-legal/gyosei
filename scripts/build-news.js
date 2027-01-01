// トップページ（_site/index.html）に「新着記事」を差し込む。
// ビザ・相続・風営（あとから民泊も）の各ブログの記事を新しい順に並べ、
// タイトル・日付・リンクだけを載せる（本文はコピーしない）。
//
// 使い方: node scripts/build-news.js [_site]
// 新しいブログを足すときは、SOURCES に1行追加してください（フォルダがなければ飛ばします）。

const fs = require("fs");
const path = require("path");

const SITE_DIR = process.argv[2] || "_site";
const LIMIT = 5;

const SOURCES = [
  { dir: "src/articles", base: "/gyosei/articles/", label: "ビザ" },
  { dir: "src/souzoku/articles", base: "/souzoku/articles/", label: "相続" },
  { dir: "src/fuei/articles", base: "/fuei/articles/", label: "風営" },
  { dir: "src/minpaku/articles", base: "/minpaku/articles/", label: "民泊" },
];

// 日本時間の今日（これより先の日付の記事は載せない）
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);

function frontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const get = (key) => {
    const r = m[1].match(new RegExp("^" + key + ":\\s*(.+)$", "m"));
    if (!r) return null;
    return r[1].trim().replace(/^["']|["']$/g, "");
  };
  return { title: get("title"), date: get("datePublished"), description: get("description") };
}

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const items = [];
for (const src of SOURCES) {
  if (!fs.existsSync(src.dir)) continue;
  for (const file of fs.readdirSync(src.dir)) {
    if (!file.endsWith(".md")) continue;
    const fm = frontMatter(fs.readFileSync(path.join(src.dir, file), "utf8"));
    if (!fm.title || !fm.date || fm.date > today) continue;
    const slug = file.replace(/\.md$/, "");
    if (!fs.existsSync(path.join(SITE_DIR, src.base, slug, "index.html"))) continue; // 実際に公開されたものだけ
    items.push({ ...fm, label: src.label, url: src.base + slug + "/" });
  }
}


// ---- 事務所のお知らせ（src/news/*.md）----
// 1件ごとのページ（/news/<ファイル名>/）と一覧（/news/）を作り、トップの新着にも「お知らせ」として載せる。
const NEWS_DIR = "src/news";
const md = require("markdown-it")({ html: true, breaks: false });
const SITE = "https://haruka-legal.com";
const newsItems = [];
if (fs.existsSync(NEWS_DIR)) {
  for (const file of fs.readdirSync(NEWS_DIR)) {
    if (!file.endsWith(".md")) continue;
    const raw = fs.readFileSync(path.join(NEWS_DIR, file), "utf8");
    const fm = frontMatter(raw);
    if (!fm.title || !fm.date || fm.date > today) continue; // 日付が来るまでは公開しない
    const slug = file.replace(/\.md$/, "");
    const body = md.render(raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, ""));
    newsItems.push({ ...fm, slug, body, url: "/news/" + slug + "/" });
  }
}
newsItems.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

const jdate = (d) => { const [y, m, dd] = d.split("-"); return `${y}年${Number(m)}月${Number(dd)}日`; };
const pageHtml = ({ title, description, canonical, main, jsonld }) => `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} | 遥か行政書士事務所</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)} | 遥か行政書士事務所">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${canonical}">
<meta property="og:image" content="${SITE}/gyosei/images/og-image.jpg">
<link rel="canonical" href="${SITE}${canonical}">
<link rel="icon" href="/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<style>
  :root{--ink:#14315a;--blue:#1f5fae;--line:#cddff0;--muted:#5a6b80;--gothic:'Zen Kaku Gothic New','Hiragino Sans','Yu Gothic',sans-serif}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:var(--gothic);color:var(--ink);background:#fff;line-height:1.95;font-size:16px}
  .wrap{max-width:720px;margin:0 auto;padding:48px 20px 72px}
  .back{font-size:14px;color:var(--blue)}
  h1{font-weight:700;font-size:clamp(24px,4vw,30px);margin:22px 0 6px;letter-spacing:.04em;line-height:1.5}
  .meta{font-size:14px;color:var(--muted)}
  .body{margin-top:32px;padding-top:28px;border-top:1px solid var(--line)}
  .body p{margin:0 0 1.1em}
  .body h2{font-size:19px;margin:32px 0 10px}
  .body ul,.body ol{padding-left:1.4em;margin:0 0 1.1em}
  .body a{color:var(--blue)}
  .body .sign{margin-top:36px;text-align:right}
  .list{list-style:none;margin-top:28px;border-top:1px solid var(--line)}
  .list li{border-bottom:1px solid var(--line)}
  .list a{display:flex;flex-wrap:wrap;gap:4px 16px;padding:14px 2px;color:inherit;text-decoration:none}
  .list time{font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums}
  .list a:hover span{color:var(--blue);text-decoration:underline}
  .more{margin-top:44px;font-size:14px}
  .more a{color:var(--blue)}
  footer{border-top:1px solid var(--line);font-size:13px;color:var(--muted)}
  footer div{max-width:720px;margin:0 auto;padding:20px 20px 28px;text-align:center}
  footer a{color:inherit}
</style>
</head>
<body>
<div class="wrap">
${main}
</div>
<footer><div><p>遥か行政書士事務所　東京都千代田区神田錦町3−6−4</p><p><a href="/privacy/">プライバシーポリシー</a>　© 2026 遥か行政書士事務所</p></div></footer>
</body>
</html>
`;
const writePage = (rel, html) => {
  const out = path.join(SITE_DIR, rel, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
};
const office = { "@type": "LegalService", "@id": SITE + "/#office", name: "遥か行政書士事務所", url: SITE + "/" };

for (const n of newsItems) {
  writePage("news/" + n.slug, pageHtml({
    title: n.title,
    description: n.description || n.title,
    canonical: n.url,
    jsonld: {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Article", headline: n.title, datePublished: n.date, url: SITE + n.url, author: office, publisher: office, inLanguage: "ja" },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "遥か行政書士事務所", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "お知らせ", item: SITE + "/news/" },
          { "@type": "ListItem", position: 3, name: n.title, item: SITE + n.url } ] },
      ],
    },
    main: `<a class="back" href="/news/">お知らせ一覧へ</a>
<h1>${esc(n.title)}</h1>
<p class="meta"><time datetime="${n.date}">${jdate(n.date)}</time></p>
<div class="body">
${n.body}</div>
<p class="more"><a href="/">遥か行政書士事務所トップへ</a></p>`,
  }));
}
if (newsItems.length) {
  writePage("news", pageHtml({
    title: "お知らせ",
    description: "遥か行政書士事務所（東京都千代田区）からのお知らせです。年末年始のご案内や事務所の最新情報を掲載しています。",
    canonical: "/news/",
    jsonld: { "@context": "https://schema.org", "@type": "CollectionPage", name: "お知らせ", url: SITE + "/news/", isPartOf: office },
    main: `<a class="back" href="/">遥か行政書士事務所トップへ</a>
<h1>お知らせ</h1>
<ul class="list">
${newsItems.map((n) => `<li><a href="${n.url}"><time datetime="${n.date}">${n.date.replace(/-/g, ".")}</time><span>${esc(n.title)}</span></a></li>`).join("\n")}
</ul>`,
  }));
  // サイトマップに追加
  const smPath = path.join(SITE_DIR, "sitemap-root.xml");
  if (fs.existsSync(smPath)) {
    const urls = [{ loc: "/news/", lastmod: newsItems[0].date }, ...newsItems.map((n) => ({ loc: n.url, lastmod: n.date }))]
      .map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n");
    fs.writeFileSync(smPath, fs.readFileSync(smPath, "utf8").replace("</urlset>", urls + "\n</urlset>"));
  }
}
console.log(`build-news: お知らせ ${newsItems.length} 件`);

items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));

const html = items
  .slice(0, LIMIT)
  .map(
    (it) =>
      `<li><a href="${it.url}"><time datetime="${it.date}">${it.date.replace(/-/g, ".")}</time><span class="tag">${it.label}</span><span class="tt">${esc(it.title)}</span></a></li>`
  )
  .join("\n        ");

// お知らせ（事務所としての情報）は、記事とは別の枠で新着記事の上に出す。1件もなければ枠ごと出さない
const officeHtml = newsItems.length
  ? `<section class="news info" aria-labelledby="info-h">
      <h2 id="info-h">お知らせ</h2>
      <ul class="nlist">
        ${newsItems.slice(0, 3).map((n) => `<li><a href="${n.url}"><time datetime="${n.date}">${n.date.replace(/-/g, ".")}</time><span class="tt">${esc(n.title)}</span></a></li>`).join("\n        ")}
      </ul>
      <p class="nmore"><a href="news/">お知らせ一覧</a></p>
    </section>`
  : "";
// 紹介文のすぐ下に出す、最新のお知らせ1行
const newsLine = newsItems.length
  ? `<p class="newsline"><a href="${newsItems[0].url}"><span class="nl-l">お知らせ</span><time datetime="${newsItems[0].date}">${newsItems[0].date.replace(/-/g, ".")}</time><span class="nl-t">${esc(newsItems[0].title)} →</span></a></p>`
  : "";
const indexPath = path.join(SITE_DIR, "index.html");
const page = fs.readFileSync(indexPath, "utf8");
if (!page.includes("<!--NEWS-->")) {
  console.error("build-news: index.html に <!--NEWS--> が見つかりません");
  process.exit(1);
}
fs.writeFileSync(indexPath, page.replace("<!--NEWS-->", html).replace("<!--OFFICENEWS-->", officeHtml).replace("<!--NEWSLINE-->", newsLine));
console.log(`build-news: ${Math.min(items.length, LIMIT)} 件を載せました（全 ${items.length} 件）`);

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url));
const articles = JSON.parse(
  await readFile(join(root, "_portfolio/articles.json"), "utf8"),
);
const projects = JSON.parse(
  await readFile(join(root, "_portfolio/projects.json"), "utf8"),
);
import { housingNote, housingMeta, housingSources } from "./housing-note.mjs";
import { siteIndex } from "./site-index.mjs";
import { artHome, artIndex, artDetail } from "./art.mjs";
import { archivePath, notePath, outlookCopy, outlookHome, outlookArchive } from "./outlook.mjs";
const artworks = JSON.parse(await readFile(join(root, "_portfolio/artworks.json"), "utf8"));
const origin = "https://qinjianxyz.github.io";
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const t = (l, zh, en) => (l === "zh" ? zh : en);
const local = (l, path = "") => `${l === "zh" ? "/zh/" : "/"}${path}`;
const arrow = '<span aria-hidden="true">↗</span>';
const photos = [
  ["ray-speaking", "main", "演讲现场", "On stage", "Ray speaking at a podium"],
  [
    "autonomous-car",
    "car",
    "自动驾驶小车",
    "Autonomous car",
    "The autonomous car project, with a camera and onboard computer",
  ],
  [
    "trail-running",
    "run",
    "越野跑",
    "On the trail",
    "Ray running on a hillside trail",
  ],
  [
    "ray-outdoors",
    "outdoors",
    "旅途中",
    "Out exploring",
    "Ray outdoors on a trip",
  ],
  [
    "strength",
    "strength",
    "力量训练",
    "Strength training",
    "Ray strength training",
  ],
];
const routes = [];
const fireInterview = {
  title: { en: "Financial independence and how I spend my time", zh: "财务独立以后，怎样安排自己的时间" },
  url: "https://x.com/rayq_ai/status/2129678023050068057",
};
const personalAgents = { en: "Could our AI agents find where we disagree?", zh: "让各自的 AI 助手找出分歧，行得通吗？" };
function signature(l) {
  return `<a class="wordmark" href="${local(l)}" aria-label="${t(l, "Ray Qin · 首页", "Ray Qin · Home")}"><img src="/assets/mark.svg" width="32" height="32" alt="">Ray Qin</a>`;
}
function header(l, page, path) {
  const nav = [
    [archivePath, "outlook", t(l, "RQS 研究", "RQS Research")],
    ["work.html", "work", t(l, "项目", "Projects")],
    ["writing.html", "writing", t(l, "文章", "Writing")],
    ["art.html", "art", t(l, "诗与画", "Poetry & Art")],
    ["about.html", "about", t(l, "关于我", "About")],
  ];
  const items = nav.map(([href, id, label]) => `<a href="${local(l, href)}"${page === id ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const contact = `<a href="#contact" class="contact-link">${t(l,"联系","Contact")} ${arrow}</a>`;
  return `<a class="skip-link" href="#main">${t(l, "跳到正文", "Skip to content")}</a>
    <header class="site-header"><div class="wrap header-inner">
      ${signature(l)}
      <nav class="desktop-nav" aria-label="${t(l, "主导航", "Main navigation")}">${items}</nav>
      <div class="header-controls">
        <a class="search-link" aria-label="${t(l,"站内搜索","Search the site")}" href="${local(l,"search.html")}"${page === "search" ? ' aria-current="page"' : ""}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/></svg>
        </a>
        <a class="language-link" href="${local(l === "zh" ? "en" : "zh", path)}" lang="${l === "zh" ? "en" : "zh-CN"}" aria-label="${l === "zh" ? "EN · Read this page in English" : "用中文阅读此页"}">${l === "zh" ? "EN" : "中文"}</a>
        ${contact}
        <details class="mobile-menu"><summary>${t(l,"菜单","Menu")}<span class="menu-lines" aria-hidden="true"></span></summary>
          <nav aria-label="${t(l, "手机导航", "Mobile navigation")}">${items}${contact}</nav></details>
      </div>
    </div></header>`;
}
function socialActions(l) {
  return `<div class="profile-actions">
    <a class="profile-action profile-follow" href="https://x.com/rayq_ai"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M2 2h6.1l5.2 7.1L19.5 2h2.2l-7.4 8.45L22.6 22h-6.2l-5.7-7.83L3.85 22H1.6l8.07-9.23L2 2Zm3.1 1.6 12.1 16.8h2.3L7.3 3.6H5.1Z"/></svg>${t(l, "在 X 关注我", "Follow on X")}</a>
    <a class="profile-action profile-message" href="https://t.me/rayq_ai" aria-label="${t(l, "在 Telegram 联系 Ray", "Message Ray on Telegram")}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M2.2 10.9 20.8 3c1.5-.6 2.2.2 1.9 1.7l-3.1 15.1c-.2 1.2-1 1.6-2.1.9L11 16.1c-1-.7-.6-1.2.1-1.9l7.4-7.1c.4-.4 0-.7-.5-.4L7.8 13.2c-.6.4-1.1.4-1.8.2l-3.9-1.1c-1.2-.4-1.2-.9.1-1.4Z"/></svg>Telegram</a>
  </div>`;
}
function footer(l, path) {
  const theme = path.split(/[./]/)[0];
  const prompt = ({
    work: t(l,"你在设备上试过什么？","What have you tried on your device?"),
    art: t(l,"哪一句诗留在了你心里？","Which line stayed with you?"),
    outlook: t(l,"哪条证据会让你改判？","What would change your mind?"),
    writing: t(l,"你怎么看？","Where do you see it differently?"),
    about: t(l,"聊聊你的项目","Tell me about your project"),
  })[theme] || t(l,"你最近在研究什么？","What are you studying right now?");
  const invitation = ({
    work: t(l,"如果你也在做本地 AI，我想听听哪一项测试让你改变了设计。","If you build with local AI, I’d love to hear about a test that changed your design."),
    art: t(l,"可以带着一句诗，来聊聊你读到的画面。","Send me a line of poetry and tell me what you pictured."),
    outlook: t(l,"如果你有另一种解释，欢迎把原始表格或一手资料发给我。","If you read the evidence differently, send me the original table or a source you trust."),
    about: t(l,"咨询项目可以直接在 Telegram 上联系我。告诉我你在做什么、卡在了哪一步。","For consulting, send me a short note on Telegram about the problem and the decision you’re facing."),
  })[theme] || t(l,"我在 X 上写短评。想讨论研究、交流工程问题或洽谈咨询，欢迎在 Telegram 上联系我。","I share short notes on X. For research, engineering or consulting, send me a message on Telegram.");
  return `<footer id="contact">
    <div class="wrap correspondence"><div><h2>${prompt}</h2><p>${invitation}</p></div>${socialActions(l)}</div>
    <div class="wrap site-footer">${signature(l)}<span>© 2026 Ray Qin</span>
      <a href="/lens-duo/privacy.html">Lens Duo ${t(l, "隐私", "privacy")}</a>
      <a href="/pulse/privacy.html">Pulse ${t(l, "隐私", "privacy")}</a>
      <a href="/life-garden/privacy.html">Life Garden ${t(l, "隐私", "privacy")}</a>
      <a href="#top" class="back-top">${t(l, "回到顶部", "Back to top")} ↑</a>
    </div></footer>`;
}
function shell(l, path, page, title, description, body, article, artwork) {
  const url = origin + local(l, path);
  const structured = artwork ? {"@context":"https://schema.org", "@type":"VisualArtwork", name:artwork.title[l], image:origin+artwork.image.src, url, creator:{"@type":"Person",name:"Jian Qin",alternateName:"秦剑"}, inLanguage:l === "zh" ? "zh-CN" : "en", description:artwork.summary[l]} : article
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: l === "zh" ? article.translations?.zh?.title || article.title : article.title,
        datePublished: article.publishedAt,
        dateModified: article.modifiedAt,
        author: {
          "@type": "Person",
          name: "Ray Qin",
          url: origin + "/about.html",
        },
        inLanguage: l === "zh" && article.translations?.zh ? "zh-CN" : "en",
        mainEntityOfPage: url,
        isBasedOn: article.sourceUrl,
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        url,
        inLanguage: l === "zh" ? "zh-CN" : "en",
      };
  const shareKey = ["home","outlook","writing"].includes(page)
    ? (path || "home").split("/").pop().replace(/\.html$/, "") : "";
  const visual = artwork || (page === "art" ? artworks.find(a => a.originalWork) : undefined);
  const shareImage = shareKey ? `/media/social/${l}-${shareKey}.jpg` :
    visual ? visual.image.thumb : page === "work" ? projects[0].image.src : "/media/education/ray-outdoors.jpg";
  const shareAlt = shareKey ? `Ray Qin · ${title}` :
    visual ? visual.alt[l] : page === "work" ? projects[0].image.alt[l] : t(l, "Ray 在旅途中", "Ray outdoors on a trip");
  const socialMeta = `<meta property="og:locale" content="${l === 'zh' ? 'zh_CN' : 'en_US'}">
    <meta property="og:site_name" content="Ray Qin">
    <meta name="twitter:card" content="summary_large_image"><meta name="twitter:creator" content="@rayq_ai">
    <meta name="twitter:image" content="${origin}${shareImage}"><meta name="twitter:image:alt" content="${esc(shareAlt)}">
    ${shareKey ? '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">' : ""}`;
  if (page === "home" || page === "about") {
    structured["@type"] = "ProfilePage";
    structured.mainEntity = {
      "@type":"Person", name:"Ray Qin", alternateName:["秦剑","Jian Qin"],
      url:origin + local(l, "about.html"), image:origin + "/media/education/ray-outdoors.jpg",
      sameAs:["https://x.com/rayq_ai", "https://t.me/rayq_ai"],
    };
  }
  if (article) structured.image = origin + shareImage;
  const styles = ["/assets/ray.css"];
  if (page === "search") styles.push("/assets/search.css");
  if (page === "art") styles.push("/assets/art.css");
  if (page === "home" || path === archivePath) styles.push("/assets/theses.css");
  if (path === notePath) styles.push("/assets/outlook.css");
  const styleLinks = styles.map(href => `<link rel="stylesheet" href="${href}">`).join("");
  const archiveScript = page === "work" ? '<script src="/assets/sales.js" defer></script>' : page === "search" ? '<script src="/assets/search.js" defer></script>' : path === archivePath ? '<script src="/assets/theses.js" defer></script>' : "";
  return `<!doctype html>\n<html lang="${l === "zh" ? "zh-CN" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · Ray Qin</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#fbf8f1"><link rel="icon" href="/assets/mark.svg" type="image/svg+xml"><link rel="preload" as="font" type="font/woff2" href="/assets/fonts/newsreader-latin.woff2" crossorigin><link rel="canonical" href="${url}"><link rel="alternate" hreflang="zh-CN" href="${origin + local("zh", path)}"><link rel="alternate" hreflang="en" href="${origin + local("en", path)}"><link rel="alternate" hreflang="x-default" href="${origin + local("en", path)}"><meta property="og:type" content="${article ? "article" : "website"}"><meta property="og:title" content="${esc(title)} · Ray Qin"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}${shareImage}"><meta property="og:image:alt" content="${esc(shareAlt)}">${socialMeta}${styleLinks}<script src="/assets/ray.js" defer></script>${archiveScript}<script type="application/ld+json">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script></head><body id="top" class="page-${page}">${header(l, page, path)}<main id="main">${body}</main>${footer(l, path)}<dialog class="image-dialog" aria-label="${t(l, "照片与作品大图", "Image viewer")}"><button class="dialog-close" aria-label="${t(l, "关闭大图", "Close image")}">${t(l, "关闭", "Close")} ×</button><img alt=""><p></p><div class="dialog-navigation"><button class="image-previous" aria-label="${t(l,"上一张图片","Previous image")}">← ${t(l,"上一张","Previous")}</button><span class="image-count" role="status" aria-live="polite"></span><button class="image-next" aria-label="${t(l,"下一张图片","Next image")}">${t(l,"下一张","Next")} →</button></div></dialog></body></html>\n`;
}
function board(l) {
  const order = [3,0,2,1,4];
  return `<div class="memory-board" role="group" aria-label="${t(l, "工作与生活相册", "My photo album")}">
    <div class="photos">${order.map(i=>{
      const [id, cls, zh, en, alt] = photos[i];
      const caption = esc(t(l,zh,en));
      return `<a href="/media/education/${id}.jpg" class="memory memory-${cls}" data-image="/media/education/${id}.jpg" data-caption="${caption}" aria-label="${t(l,"放大照片 · ","Enlarge photo · ")+caption}">
        <img src="/media/album/${id}.webp" data-fallback="/media/education/${id}-640.jpg" width="50" height="50" alt="${esc(t(l,zh,alt))}"></a>`;
    }).join("")}</div>
    <a class="album-open" href="/media/education/ray-outdoors.jpg">${t(l,"我的相册","Photo album")} ${arrow}</a>
  </div>`;
}
function articleLink(l, a, i) {
  const title = l === "zh" ? a.translations?.zh?.title || a.title : a.title;
  const topics = a.slug === "ai-bitcoin-and-the-right-to-choose" ? t(l,"AI · BITCOIN · 选择","AI · BITCOIN · CHOICE") : a.slug === "rules-without-rulers" ? t(l,"密码学 · 规则","CRYPTOGRAPHY · RULES") : t(l,"制度 · 判断 · 不确定性","INSTITUTIONS · JUDGMENT · UNCERTAINTY");
  return `<a class="writing-row" href="${local(l, `writing/${a.slug}.html`)}"><span class="writing-index">${String(i+1).padStart(2,"0")}</span><div><div class="article-kicker">${topics}</div><h2 lang="${l === "zh" && a.translations?.zh ? "zh-CN" : "en"}">${esc(title)}</h2>${l === "zh" && a.translations?.zh ? `<p class="article-original-title" lang="en">${esc(a.title)}</p>` : ""}<p>${esc(a.summary[l])}</p><span class="article-date"><time datetime="${a.publishedAt}">${a.publishedAt.slice(0, 10).replaceAll("-", " / ")}</time><span>${a.readMinutes} ${t(l, "分钟 · 附英文原文", "min read · English original")}</span></span></div><span class="article-arrow" aria-hidden="true">↗</span></a>`;
}
function appIntro(l) {
  const project = (id) => local(l, 'work.html') + '#' + id;
  const lens = projects.find(p => p.id === 'lens-duo');
  const prismLink = `<a href="${project('prism-duo')}">Prism Duo</a>`;
  const lensLink = `<a href="${project(lens.id)}">Lens Duo ${esc(lens.version)}</a>`;
  const labLink = `<a href="${esc(lens.links.site[l])}lab/">${t(l, "AI 实验室", "AI Lab")}</a>`;
  const prism = t(l,
    `我创办了 ${prismLink}，想让 iPhone 上的 AI 帮人做出能反复使用的工具。比如每周汇总销量，第一次让它写好脚本，以后换数据就行。模型和代码都在设备上运行，不用云盘，也不按次收费。`,
    `I founded ${prismLink} to see how much useful work AI can do on an iPhone. Give it a recurring job, like adding up weekly sales. It can write a little program you can check, change and run again offline. You keep the code and pay no per-use fees.`
  );
  const comparison = t(l,
    `我做的 ${lensLink} 能把原片和修改后的照片同步放大，也能把两段视频对齐到击球的那一帧，并排慢放。我在${labLink}里用同样的办法检查模型有没有动到不该改的细节。`,
    `I built ${lensLink} to compare the same detail in a photo before and after an edit. I can also line up two golf swings at the frame of impact and replay them side by side. In my ${labLink}, I use the photo comparison to spot changes I never asked for.`
  );
  return `<div class="app-projects"><p>${prism}</p><p>${comparison}</p></div>`;
}
function home(l) {
  const lens = projects.find(p => p.id === "lens-duo");
  const en = l === "en";
  return `<section class="hero">
    <img class="landscape" src="/media/education/ridge.webp" data-fallback="/media/education/mist-small.webp" width="1942" height="809" alt="" fetchpriority="high">
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <h1>${en ? 'I’m <em>Ray Qin</em><span>.</span>' : '我是 Ray Qin<span>。</span>'}</h1>
        <p class="hero-role">${t(l, "一名有工程背景的对冲基金经理。", "Hedge fund manager. Engineer by training.")}</p>
        <p class="hero-intro">${t(l,
          `我用自己搭建的研究系统 RQS 管理个人资金。从年轻人何时能搬出父母家，到 AI 创造的价值留给谁，我长期追踪这<a href="#outlook">五个问题</a>。我也承接<a href="${local(l,'about.html')}#consulting">咨询项目</a>。`,
          `I built RQS to guide how I invest my own capital. I’m testing <a href="#outlook">five theses</a> about the world economy, from the cost of moving out to the returns on AI. I also take on <a href="${local(l,'about.html')}#consulting">consulting projects</a>.`
        )}</p>
        ${socialActions(l)}
      </div>
      ${board(l)}
    </div>
  </section>
  ${outlookHome(l, local)}
  <section class="home-work wrap" id="selected-work" aria-labelledby="projects">
    <header class="section-heading"><div><p class="eyebrow">${t(l,"工程实践","Engineering")}</p>
      <h2 id="projects">${t(l,"我做的两款工具","Tools I’ve built")}</h2></div>
      <a class="text-link" href="${local(l, "work.html")}">${t(l, "全部项目", "All projects")} ${arrow}</a>
    </header>
    <div class="app-projects">
      <article><a class="home-product" href="${local(l,'work.html')}#prism-duo">
        <div class="product-frame prism-print">
          <div><span>${t(l,"本周销量","Units sold")}</span><strong>613 <i aria-hidden="true">→</i> 703</strong>
          <span>${t(l,"两张表，同一个程序","Two Fridays, one script")}</span></div>
        </div>
        <h3>Prism Duo ${arrow}</h3></a>
        <p>${t(l,"我请 iPhone 上的 AI 写了个统计销量的小程序，又拿一张它从没见过的表试了一次。你也可以动手改改数字。程序在手机上就能反复使用，一次买断，不按次收费。","I asked the AI on my iPhone to write a sales tally. Then I gave the same program a second table it had never seen. Try changing the numbers yourself. The app runs offline, with one purchase and no usage fees.")}</p>
        <a class="text-link" href="${local(l,'work.html')}#prism-weekly">${t(l,"看看换表后的结果","See the second run")} →</a>
        <a class="text-link" href="${local(l,'work.html')}#prism-duo-tests">${t(l,"查看真机测试与局限","Device tests and limits")} →</a>
      </article>
      <article><a class="home-product" href="${local(l,'work.html')}#lens-duo">
        <div class="product-frame"><img src="${lens.image.src}" width="${imageDimensions[lens.id][0]}" height="${imageDimensions[lens.id][1]}" alt="${esc(lens.image.alt[l])}" loading="lazy"></div>
        <h3>Lens Duo ${esc(lens.version)} ${arrow}</h3></a>
        <p>${t(l,"我想让照片和视频也能像代码一样并排比对。我可以放大原图，检查一次修图动了哪些细节，也可以把两次挥杆对齐到击球那一帧，同步回放。","I wanted the same side-by-side view for photos and video. I can zoom in on the same detail before and after an edit, or sync two golf swings at the instant of impact.")}</p>
        <a class="text-link" href="${esc(lens.links.site[l])}">${t(l,"产品官网","Product site")} ${arrow}</a>
        <a class="text-link" href="${esc(lens.links.site[l])}lab/">${t(l,"AI 实验室","AI Lab")} ${arrow}</a>
      </article>
    </div>
  </section>
  <section class="home-library wrap" aria-label="${t(l,"文章与诗画","Writing and art")}">
    <div><p class="eyebrow">${t(l,"文章","Writing")}</p>
      <h2><a href="${local(l, "writing.html")}">${t(l, "精选文章", "Selected essays")} ${arrow}</a></h2>
      <ul>${articles.map(a=>`<li><a href="${local(l,'writing/'+a.slug+'.html')}">${esc(en ? a.title : a.translations.zh.title)}<span>${a.readMinutes} ${t(l,"分钟","min")}</span></a></li>`).join("")}</ul>
    </div>${artHome(l)}
  </section>`;
}
const imageDimensions = {
  "prism-duo": [2852, 2006],
  "lens-duo": [1460, 1027],
  "anvil-sim": [1000, 562],
  "autonomous-vehicle": [1400, 1050],
  "life-garden": [1206, 2622],
  pulse: [750, 1334],
};
function imageButton(l, p) {
  if (!p.image) return "";
  return `<figure class="case-image case-image-${p.id}"><a class="image-button" href="${p.image.src}" data-image="${p.image.src}" data-caption="${esc(p.image.caption[l])}" aria-label="${t(l, "查看大图 · ", "View full image · ") + esc(p.name)}"><img src="${p.image.src}" alt="${esc(p.image.alt[l])}" width="${imageDimensions[p.id][0]}" height="${imageDimensions[p.id][1]}" loading="${p.id === "prism-duo" ? "eager" : "lazy"}"><span class="enlarge-label">${t(l, "查看大图", "View full image")} ${arrow}</span></a><figcaption>${esc(p.image.caption[l])}</figcaption></figure>`;
}
function productLinks(l, p) {
  if (!p.links) return "";
  const site = esc(p.links.site[l]);
  if (p.links.research && p.links.example) return `<div class="product-links">
    <a class="button" href="${site}">${t(l, "访问 Prism Duo 官网", "Visit Prism Duo")} ${arrow}</a>
    <a class="text-link" href="${esc(p.links.example)}">${t(l, "试试调色板", "Try the palette")} ${arrow}</a>
    <a class="text-link" href="${esc(p.links.research)}">${t(l, "真机测试", "Device tests")} ${arrow}</a>
  </div>`;
  return `<div class="product-links">
    <a class="button" href="${esc(p.links.store)}">${t(l, "在 App Store 查看", "View on the App Store")} ${arrow}</a>
    <a class="text-link" href="${site}">${t(l, "产品官网", "Product site")} ${arrow}</a>
    <a class="text-link" href="${site}#film">${t(l, "观看 29 秒演示", "Watch the 29s demo")} ${arrow}</a>
  </div>`;
}
// The browser example uses the same simple schema as the downloadable sample.
// The device run below is separate evidence. Never infer its results here.
function salesExample(l, p) {
  const {sample, next} = p.study;
  const base = sample.reduce((n,row)=>n+row.units,0);
  return `<figure class="prism-demo">
    <div class="prism-sheet" data-sales>
      <div class="sheet-head"><span>${t(l,"试改销量","Try your own numbers")}</span><code>sales.csv</code></div>
      ${sample.map((row,i)=>`<label class="sheet-row">
        <span>${esc(row[l])}</span>
        <span aria-hidden="true" class="sheet-track"><span style="width:${row.units/Math.max(...sample.map(r=>r.units))*100}%"></span></span>
        <input type="text" inputmode="numeric" maxlength="6" autocomplete="off" spellcheck="false" required pattern="[0-9]{1,6}" readonly value="${row.units}" data-key="${row.id}" data-next="${next[i]}" aria-describedby="sales-help">
      </label>`).join('')}
      <div class="sheet-sum"><span>${t(l,"合计件数","Units sold")}</span><output aria-label="${t(l,"合计件数","Units sold")}" aria-live="polite">${base}</output></div>
      <div class="sheet-actions" hidden>
        <button type="button" data-next-table>${t(l,"换到下周","Next Friday")}</button>
        <button type="button" data-reset>${t(l,"重置","Reset")}</button>
        <button type="button" data-save>${t(l,"保存 CSV","Save CSV")}</button>
      </div>
      <span id="sales-help" hidden>${t(l,"每行输入 0 到 999999 之间的整数。","Enter a whole number from 0 to 999999 in each row.")}</span>
    </div>
    <figcaption>${t(l,"网页练习用的是示例数据，计算在浏览器内完成，没有运行 AI。下方是独立的手机测试。","A browser calculator with sample data. No AI runs here. The phone test is below.")}</figcaption>
  </figure>`;
}
function prismStudy(l, p) {
  if (p.id !== "prism-duo") return "";
  const study = p.study;
  return `<section id="prism-weekly" class="prism-weekly" aria-labelledby="prism-record">
    <div>
      <p class="case-number">${esc(study.label[l])}</p>
      <h3 id="prism-record">${esc(study.title[l])}</h3>
      <p>${esc(study.body[l])}</p>
      <a class="text-link" href="${esc(p.links.practice[l])}">${t(l,"拿两份文件自己试试","Try the two-file example")} ${arrow}</a>
    </div>
    <figure>
      <div class="prism-path"><code>sales.csv</code><span aria-hidden="true"> → </span><code>report.py</code></div>
      <dl>${study.runs.map(run=>`<div><dt>${esc(run.label[l])}</dt><dd>${run.units}</dd></div>`).join('')}</dl>
      <figcaption>${esc(study.scope[l])}</figcaption>
    </figure>
  </section>
  <section class="prism-voice" aria-labelledby="prism-voice-title">
    <div><p class="case-number">${t(l,"录音测试 · 2026 年 12 月 13 日","Recorded audio · December 13, 2026")}</p>
      <h3 id="prism-voice-title">${t(l,"三种语言，同一杯茶。","One cup of tea in three languages.")}</h3></div>
    <div><p>${esc(study.conversation[l])}</p>
      <p class="scope">${t(l,"这一次测试把录音直接送入联网 Duo 的本地语音流程，未测现场麦克风。","One connected Duo processed the clips locally. This test bypassed the microphone.")}</p>
      <div class="prism-links"><a class="text-link" href="${esc(p.links.conversation)}">${t(l,"查看语音测试","Read the voice test")} ${arrow}</a>
      <a class="text-link" href="${esc(p.links.ability)}">${t(l,"本地模型有多强？","How capable is it?")} ${arrow}</a></div>
    </div>
  </section>
  <aside class="prism-play"><p>${t(l,"再试一个手写的网页项目。乒乓球打到 10 平，下一球该谁发？","Try a web project you can edit. At 10–10 in table tennis, who serves next?")}</p>
    <a class="text-link" href="${esc(p.links.rally[l])}">${t(l,"打开手写记分牌","Play the handwritten example")} ${arrow}</a></aside>`;
}
function lensStudy(l, p) {
  if (p.id !== "lens-duo") return "";
  return `<section class="lens-photos" id="lens-photo-example" aria-labelledby="lens-photo-title">
    <div>
      <p class="case-number">Lens Duo ${esc(p.version)} · ${t(l, "AI 实验室与内置样片", "AI Lab and the sample photos")}</p>
      <h3 id="lens-photo-title">${t(l, "眼睛变蓝了，胡须呢？", "Blue eyes. Same whiskers?")}</h3>
      <p>${t(l, "我让一台 iPhone Duo 把猫的虹膜改成天蓝色，保留瞳孔、反光和毛发。我更关心的其实是胡须。放大对照发现，选定的胡须区域里，6,960 个像素都和原图一致。", "I asked a model running on an iPhone Duo to turn just the cat’s irises sky blue. I was more interested in the whiskers. In the patch I checked, all 6,960 pixels matched the original.")}</p>
      <p>${t(l, "这张蓝眼猫来自本机 AI 实验。商店版内置了两张图，点“对比” → “体验照片对比”就能一起放大。我的目标是让你用一句话提出修改，再从原片刷回想保留的细节。", "The blue eyes came from an on-device experiment. Choose Compare → Try photo demo in Lens Duo to inspect the finished pair. My goal is to let you describe a change, then brush back any details you want to keep from the original.")}</p>
      <a class="text-link" href="${esc(p.links.site[l])}lab/">${t(l, "去 AI 实验室逐处检查", "Inspect the pixels in AI Lab")} ${arrow}</a><br>
      <a class="text-link" href="${esc(p.links.site[l])}#photos">${t(l, "到官网查看照片示例", "More photo examples")} ${arrow}</a>
    </div>
    <figure>
      <div class="lens-pair">
        <img width="451" height="300" loading="lazy" src="/media/projects/chelsea-a.png" alt="${t(l, "金色眼睛的虎斑猫", "Tabby cat with golden eyes")}">
        <img width="451" height="300" loading="lazy" src="/media/projects/chelsea-b.png" alt="${t(l, "同一只猫的蓝眼睛版本", "The same tabby with blue eyes")}">
        <input type="range" aria-label="${t(l,"拖动对照原片和改图","Slide to compare the original and the edit")}" min="0" max="100" value="50" hidden>
      </div>
      <div class="compare-labels" hidden><span>${t(l,"原片","Original")}</span><span>${t(l,"拖动对比","Slide to compare")}</span><span>${t(l,"实验结果","Lab edit")}</span></div>
      <figcaption>${t(l, "Lens Duo 1.2 供你对比成片，不含 AI 修图。", "Lens Duo 1.2 includes the sample pair. AI editing is still in development.")} <a href="/media/projects/lens-duo-credit.txt">Chelsea · CC0</a></figcaption>
    </figure>
  </section>
  <section class="lens-study" aria-labelledby="lens-example">
    <div>
      <p class="case-number">${t(l, "应用内置样片 · 8 秒", "Built-in example · 8 seconds")}</p>
      <h3 id="lens-example">${t(l, "球杆在第几帧碰到球？", "Which frame counts as impact?")}</h3>
      <p>${t(l, "我用两段动画来演示怎么对齐。左边第 2 秒击球，右边第 3 秒击球。把两次击球都标为零点，就能看清两个人挥杆的节奏有什么不同。", "I made two animated clips to show how alignment works. The club meets the ball at 2 seconds on the left and 3 seconds on the right. Setting both hits to time zero makes the difference in tempo easy to see.")}</p>
      <p>${t(l, "我在击球前后各取一秒，用四分之一倍速导出。试着停在第 4 秒，两边的球杆会同时触球。", "I kept one second on either side of contact and exported at quarter speed. Pause at 4 seconds to see both clubs meet the ball.")}</p>
      <a class="text-link" href="${esc(p.links.site[l])}#try">${t(l, "去官网逐帧查看", "Step through the replay frame by frame")} ${arrow}</a>
    </div>
    <figure>
      <video controls playsinline muted preload="none" width="1280" height="800" poster="/media/projects/lens-duo-impact.webp" aria-label="${t(l, "两段挥杆动画在第 4 秒同时击球，无声", "Silent side-by-side swings with both impacts at four seconds")}">
        <source src="/media/projects/lens-duo-compare.mp4" type="video/mp4">
      </video>
      <figcaption>${t(l, "Lens Duo 直接导出 · ¼ 倍速 · 无声 MP4", "Exported from Lens Duo · ¼ speed · Silent MP4")}</figcaption>
    </figure>
  </section>`;
}
function work(l) {
  const active = projects.filter(p => p.id === "prism-duo" || p.id === "lens-duo");
  const archive = projects.filter(p => !active.includes(p));
  const study = (p, i) => `<article class="work-case${p.image ? "" : " text-case"}" id="${p.id}">
    <div class="case-top"><p class="case-number">0${i+1} / ${esc(p.eyebrow[l])}</p><span class="status">${p.version ? esc(p.version) + " · " : ""}${esc(p.status[l])}</span></div>
    <div class="case-grid"><div class="case-heading"><h2>${esc(p.name)}</h2><h3>${esc(p.title[l])}</h3>
      <p class="case-summary">${esc(p.summary[l])}</p>${productLinks(l,p)}</div>
      ${p.id === "prism-duo" ? salesExample(l,p) : imageButton(l,p)}
    </div>
    ${prismStudy(l,p)}${lensStudy(l,p)}
    <details class="case-notes" id="${p.id}-tests"><summary>${t(l,"工程取舍与测试范围","Engineering decisions and test limits")}</summary>
      <div class="case-content">
        <div><h4>${t(l,"我的工作","The work")}</h4><p>${esc(p.contribution[l])}</p></div>
        <div><h4>${t(l,"设计取舍","Design decision")}</h4><p>${esc(p.decision[l])}</p></div>
        <div><h4>${p.links?.store ? t(l,"使用条件","Availability") : t(l,"验证范围","Scope of this version")}</h4><p>${esc(p.boundary[l])}</p></div>
      </div>
      ${p.id==="prism-duo" ? `<div class="prism-model">
        <div><h4>${t(l,"40 亿参数，能做到什么？","What can a 4B model do?")}</h4>
        <p>${esc(p.study.comparison[l])}</p>
        <a class="text-link" href="${esc(p.links.publisher)}">${t(l,"查看原版模型数据","See the original evaluation")} ${arrow}</a></div>
        ${imageButton(l,p)}
      </div>` : ""}
      <ul class="skill-list" aria-label="${t(l,"相关技术","Related technologies")}">${p.skills.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>
    </details></article>`;
  return `<section class="page-intro wrap">
    <div><p class="eyebrow">${t(l,"工程实践","Engineering")}</p><h1>${t(l,"项目与实验","Projects")}</h1></div>
    <p class="lede">${t(l,"手机上的 AI 能帮我做出一件下周还能用的工具吗？修了照片，又怎么知道别处没被动过？我做了两款应用，让我能在手机上亲自核对结果。","Can the AI on my phone make a tool I’ll use again next week? If I edit a photo, how do I know what else changed? I built two apps so I could check the answers for myself.")}</p>
  </section>
  <nav class="project-nav wrap" aria-label="${t(l,"跳到项目","Jump to project")}">
    ${active.map(p=>`<a href="#${p.id}">${p.name}</a>`).join("")}
    <a href="#ziprecruiter">ZipRecruiter</a><a href="#archive">${t(l,"其他项目","Project archive")}</a>
  </nav>
  <div class="work-cases wrap">${active.map(study).join("")}</div>
  <section id="ziprecruiter" class="professional-work wrap">
    <div><p class="eyebrow">${t(l,"工作经历","Experience")}</p><h2>ZipRecruiter</h2><p>${t(l,"前高级软件工程师","Former senior software engineer")}</p></div>
    <article><h3>${t(l,"认证系统","Authentication")}</h3><p>${t(l,"我参与重构注册与认证系统，用 React、Next.js 和 Go、gRPC 开发多个产品团队共用的验证码与自动登录服务。","I helped rebuild sign-up and authentication across product teams. We shared React and Next.js interfaces and Go services over gRPC for one-time codes and automatic login.")}</p></article>
    <article><h3>${t(l,"推荐与检索","Retrieval")}</h3><p>${t(l,"我为职位和候选人推荐开发向量检索流程，把相似度搜索、混合检索和筛选接入产品。","I built retrieval pipelines for job and candidate recommendations, combining embedding similarity, hybrid search and filters.")}</p></article>
  </section>
  <section class="archive wrap" id="archive">
    <h2>${t(l,"其他项目","Project archive")}</h2>
    ${archive.map(p=>`<details class="archive-item" id="${p.id}"><summary><strong>${esc(p.name)}</strong><span>${esc(p.status[l])}</span></summary>
      <div class="case-grid"><div><h3>${esc(p.title[l])}</h3><p>${esc(p.summary[l])}</p><p>${esc(p.contribution[l])}</p><p>${esc(p.decision[l])}</p><p class="case-boundary">${esc(p.boundary[l])}</p>
        <ul class="skill-list">${p.skills.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>${imageButton(l,p)}</div></details>`).join("")}
  </section>`;
}
function writing(l) {
  return `<section class="page-intro wrap">
    <div><p class="eyebrow">${t(l,"文章与访谈","Writing & conversations")}</p>
      <h1>${t(l,"个人选择与技术","Essays on choice")}</h1></div>
    <p class="lede">${t(l,"如果 AI 能替我们做掉大半工作，省下来的时间归谁？我写技术、金钱和制度怎样改变一个人能做的选择。","If AI takes over much of our work, who gets the time back? I write about how technology, money and institutions shape the choices we get to make.")}</p>
  </section>
  <section class="writing-list wrap" aria-label="${t(l, "精选文章", "Selected essays")}">${articles.map((a,i)=>articleLink(l,a,i)).join("")}</section>
  <section class="writing-interview wrap" id="fire-interview">
    <p class="eyebrow">${t(l, "FIRE · 中文访谈","FIRE · In conversation")}</p>
    <div><h2>${esc(fireInterview.title[l])}</h2>
      <p>${t(l,"不用打卡后，怎样安排研究、阅读和锻炼？如果股债同跌，靠投资生活又意味着什么？","How do I make time for research, reading and training? In this Mandarin interview I also discuss what a fall in both stocks and bonds means for someone living off investments.")}</p>
      <a class="text-link" href="${fireInterview.url}">${t(l,"在 X 上查看（可能需要登录）","View on X (sign-in may be required)")} ${arrow}</a></div>
  </section>`;
}
function articlePage(l, a) {
  const translated = l === "zh" && a.translations?.zh;
  const title = translated ? translated.title : a.title;
  const lang = translated ? "zh-CN" : "en";
  const prefix = translated ? "t" : "p";
  const fallback = a.slug === "ai-bitcoin-and-the-right-to-choose" ?
    t(l,["技术与选择","钱储存着选择","怎样度过一生","所有权与丰裕","跨越国界的规则","我们构建的制度"],["Technology & choice","Money as stored choice","A life worth living","Ownership & abundance","Rules across borders","The systems we build"]) :
    t(l,["重新理解无政府","规则与统治者","共同的规则","验证的力量","历史中的问题","没有统治者，仍然有规则"],["Rethinking anarchy","Rules and rulers","Shared rules","The power to verify","A historical question","Rulerless, not ruleless"]);
  const toc = (a.toc?.[l] || fallback).map((x,i) => typeof x === "string" ? {paragraphIndex:i,title:x} : x);
  const headingIndices = new Set((a.toc?.en || []).filter(h => typeof h === "object").map(h=>h.paragraphIndex));
  const paragraphs = translated ? translated.paragraphs : a.paragraphs;
  const render = (values, idPrefix, useHeadings = true) => values.map((p,i) => `<p id="${idPrefix}${i+1}"${useHeadings && headingIndices.has(i) ? ' class="essay-section-title" role="heading" aria-level="2"' : ''}>${esc(p)}</p>`).join("");
  const body = `${translated ? `<p class="translation-label">${esc(translated.label)}</p>` : ""}<div class="${translated?'essay-translation':'essay-original'}" lang="${lang}">${render(paragraphs,prefix)}</div>${translated ? `<details class="essay-source-disclosure"><summary>${t(l,"阅读英文原文","Read the English original")}</summary><div class="essay-original" lang="en">${render(a.paragraphs,"p")}</div></details>` : ""}`;
  return `<div class="reading-progress" aria-hidden="true"></div><article class="essay"><header class="essay-header wrap"><a class="text-link back-link" href="${local(l,"writing.html")}">← ${t(l,"全部文章","All writing")}</a><p class="eyebrow">${t(l,"文章 / Ray Qin","ESSAY / RAY QIN")}</p><h1 lang="${lang}">${esc(title)}</h1>${translated?`<p class="essay-original-title" lang="en">${esc(a.title)}</p>`:''}<p class="essay-deck">${esc(a.summary[l])}</p><div class="essay-meta"><span>Ray Qin</span><time datetime="${a.publishedAt}">${a.publishedAt.slice(0,10)} <abbr title="Coordinated Universal Time">UTC</abbr></time><span>${a.readMinutes} ${t(l,"分钟 · 英文原作","min read · English original")}</span><a href="${a.sourceUrl}">${t(l,"X 原文","Original on X")} ${arrow}</a></div></header><div class="essay-layout wrap"><nav class="essay-aside" aria-label="${t(l, "本篇脉络", "In this essay")}"><p class="eyebrow">${t(l,"本篇脉络","In this essay")}</p><ol>${toc.map((x,i)=>`<li><a href="#${prefix}${x.paragraphIndex+1}"><span>${String(i+1).padStart(2,'0')}</span>${esc(x.title)}</a></li>`).join('')}</ol><button class="copy-link" data-copy-link hidden>${t(l,"复制文章链接","Copy article link")} ${arrow}</button><p class="copy-status" role="status" aria-live="polite"></p></nav><div class="essay-body" lang="${lang}">${body}<div class="essay-end" aria-label="${t(l,"文章结束","End of essay")}">Ray Qin <span>—</span> ${a.publishedAt.slice(0,10)}</div></div></div></article><section class="related-writing wrap"><p class="eyebrow">${t(l,"继续阅读","Keep reading")}</p>${articles.filter(x=>x!==a).map((x,i)=>articleLink(l,x,i)).join('')}<div class="essay-conversation"><p>${t(l,"有不同的看法？我也想听听。","See it differently? I’d like to hear your perspective.")}</p><a class="text-link" href="${a.sourceUrl}">${t(l,"去 X 参与讨论","Join the conversation on X")} ${arrow}</a></div></section>`;
}
function gaming(l) {
  const en = [
    "I grew up playing The Legend of Cao Cao (曹操传) and The Legend of Yue Fei (岳飞传), planning where to place each unit, which character to develop, and which equipment was worth investing in.",
    "That interest now stretches from Civilization VII and Clash of Clans to Dota-style games, Catan, and Power Grid. I’m drawn to the point where a small decision starts changing the whole system: an upgrade opens a strategy, a trade shifts incentives, or a teammate’s specialization changes what everyone else can do.",
    "My favorite kind of progression happens within a match. You begin with little, build something powerful, then start again. The numbers reset; what you learned stays with you.",
    "I’m exploring how that experience might work around a table, through boards, cards, and tokens. Chess sets a high bar: simple rules, decisions you can spend a lifetime studying. I’d like to explore economic systems and tactical competition with that kind of restraint.",
    "My research list includes Brass: Birmingham, Eclipse: Second Dawn, Through the Ages, Root, Dune: Imperium, and Guards of Atlantis II. I’m early in this exploration, and would love to meet players and designers in the Bay Area and Beijing who enjoy pulling a game apart to understand why it works."
  ];
  const zh = [
    "小时候玩《曹操传》和《岳飞传》，我会琢磨每个兵该站在哪里、先培养谁，以及一件装备值不值得投入资源。",
    "后来喜欢的游戏，从《文明 VII》《部落冲突》到 Dota 类游戏、卡坦岛和《电力公司》。我特别在意一个小决定怎样改变整个局面：一次升级打开新的打法，一笔交易改变各方的利益，一个队友的分工让整支队伍有了新的可能。",
    "我最喜欢的成长发生在一局之内。从很少的资源开始，逐渐建立强大的能力，然后重新开局。数值归零，学到的东西留下。",
    "我正在探索，怎样用棋盘、卡牌和标记，把这种体验带到桌面上。国际象棋是我的一个参照：规则能够理解，决策却值得研究一生。我想试试，用同样克制的规则容纳经济系统与战术竞争。",
    "Brass: Birmingham、Eclipse: Second Dawn、Through the Ages、Root、Dune: Imperium 和 Guards of Atlantis II 都在我的研究清单上。这项探索还在早期；我很想认识湾区和北京的玩家与设计者，一起拆解：一款游戏为什么值得反复玩？"
  ];
  return `<section class="gaming-section wrap" id="games"><div><p class="eyebrow">${t(l,"策略游戏与桌游设计","STRATEGY & GAME DESIGN")}</p><h2>${t(l,"重新开局，<br>经验留下。","Building Up,<br>Starting Over")}</h2></div><div class="gaming-copy">${(l==='zh'?zh:en).map(p=>`<p>${esc(p)}</p>`).join('')}</div></section>`;
}
function about(l) {
  return `<section class="about-hero wrap"><div>
    <p class="eyebrow">${t(l, "关于我", "About me")}</p>
    <h1>Ray Qin <span lang="zh-CN">秦剑</span></h1>
    <p class="lede" id="consulting">${t(l, '我全职做对冲基金管理，也承接<a href="https://t.me/rayq_ai">咨询项目</a>。', 'I work full time as a hedge fund manager and also take on <a href="https://t.me/rayq_ai">consulting projects</a>.')}</p>
    <p class="about-position">${t(l, "我搭建了 RQS，用它研究如何投资自己的资金。我不对外募资，不出售 RQS 的使用权，也不提供投资建议。", "I built RQS to guide how I invest my own capital. I don’t raise outside money, sell access to RQS, or offer investment advice.")}</p>

    <p>${t(l, "我在北京长大，后来到美国求学、工作。学工程时养成的习惯，我带到了投资中。看到一个数字，我会先问它到底量了什么。", "I grew up in Beijing and later studied and worked in the US. Engineering left me with a habit I still rely on in markets. Before I trust a number, I want to know exactly what it measures.")}</p>
    <a class="text-link" href="${local(l, archivePath)}">${t(l, "我的 RQS 研究", "My RQS research")} →</a>
  </div><figure><img src="/media/education/ray-outdoors.jpg" data-fallback="/media/education/ray-outdoors-640.jpg" alt="${t(l, "Ray 在旅途中", "Ray outdoors on a trip")}" width="1400" height="1400"><figcaption>${t(l, "旅途中。", "On a trip.")}</figcaption></figure></section>
  <section class="about-story wrap"><div><h2>${t(l, "求学与工作", "Education & work")}</h2></div>
    <div class="timeline">
      <article><h3>San Domenico School</h3><p>${t(l, "在这里读高中，毕业时获 Veritas Award。", "I attended high school here and received the Veritas Award at graduation.")}</p></article>
      <article><h3>UC San Diego</h3><p>${t(l, "取得机械工程和数学–计算机科学双学士学位，以优等成绩毕业。", "I graduated cum laude with bachelor’s degrees in mechanical engineering and mathematics–computer science.")}</p></article>
      <article><h3>ZipRecruiter</h3><p>${t(l, "作为高级软件工程师，我参与了推荐检索和用户认证系统的开发。", "As a senior software engineer, I worked on recommendation retrieval and authentication.")}</p><a class="text-link" href="${local(l, "work.html")}">${t(l, "工程经历与项目", "Engineering projects")} →</a></article>
    </div>
  </section>
  <section class="about-story wrap">
    <div><p class="eyebrow">${t(l,"工程与 AI","Engineering & AI")}</p>
      <h2>${t(l,"我想试的下一件事","What I want to try next")}</h2></div>
    <div><section id="personal-ai">
      <h3>${esc(personalAgents[l])}</h3>
      <p>${t(l, "假如我们研究同一个问题，却得出了不同结论，我想让两个个人 AI 助手只看各自获准分享的资料，找出最早出现分歧的地方。是我漏看了一张表，还是我们对同一个数字有不同的解释？", "Suppose you and I study the same company and disagree. I’d like our personal AI agents to compare only the evidence each of us agrees to share. Did I miss a table, or did we read the same number differently?")}</p>
    </section>
    ${appIntro(l)}</div>
  </section>
  <section class="about-outside wrap"><h2>${t(l, "工作之外", "Outside work")}</h2><div>
    <p>${t(l,"我喜欢拳击，也关心财务独立以后怎么安排自己的时间。","I’m interested in boxing and in the question of how to spend my time after financial independence.")} <a class="text-link" href="${local(l,'writing.html')}#fire-interview">${t(l,"FIRE 访谈","FIRE conversation")} →</a></p>
    <p>${t(l, "我以「秦剑」署名写诗、作画。", "I write poetry and make art under the name Jian Qin.")} <a class="text-link" href="${local(l, "art.html")}">${t(l,"诗与画","Poetry & art")} →</a></p>
    <details class="earlier-interests"><summary>${t(l,"早期兴趣笔记","Earlier interests")}</summary>
      <p>${t(l, "我曾探索个人 AI 如何帮助人回看自己的文字与选择。", "I explored how personal AI might help someone revisit their writing and the choices they made.")}</p>
      <p id="life-aspiration">${t(l, "学习、运动、和家人朋友相处的时间，也让我对能源、自动化与农场生活感到好奇。", "A desire for time to learn, exercise and be with family and friends drew me to energy, automation and life on a farm.")}</p>
      ${gaming(l)}
    </details>
  </div></section>`;
}
async function save(l, path, page, title, description, body, article, artwork) {
  const target = join(root, l === "zh" ? "zh" : "", path || "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(
    target,
    shell(l, path, page, title, description, body, article, artwork).replace(/[ \t]+$/gm, ""),
  );
  routes.push(local(l, path));
}
for (const l of ["en", "zh"]) {
  await save(
    l,
    "",
    "home",
    t(l, "投资管理与 RQS 研究", "Hedge fund management & RQS research"),
    t(
      l,
      "Ray Qin 的全球经济与投资研究、工程经历、随笔及署名秦剑的诗画。",
      "Global economic and investment research by Ray Qin, a hedge fund manager with an engineering background. Also featuring essays, poetry and art.",
    ),
    home(l),
  );
  await save(
    l,
    "work.html",
    "work",
    t(l, "工程与实践", "Engineering & projects"),
    t(
      l,
      "用手机上的 Prism Duo 制作可以反复用的小工具，试用 Lens Duo 的照片与视频对比，了解 Ray 的工程经历。",
      "See what on-device AI can build with Prism Duo, try the Lens Duo photo comparison and explore Ray’s engineering work.",
    ),
    work(l),
  );
  await save(
    l,
    "writing.html",
    "writing",
    t(l, "文章与思考", "Writing & ideas"),
    t(
      l,
      "Ray Qin 关于技术、Bitcoin、制度与自主性的精选文章。",
      "Selected essays by Ray Qin on technology, Bitcoin, institutions, and autonomy.",
    ),
    writing(l),
  );
  await save(
    l,
    "about.html",
    "about",
    t(l, "关于秦剑", "About Ray"),
    t(
      l,
      "Ray Qin 的投资研究、咨询、软件工程和求学经历，以及对个人 AI 助手协作的思考。",
      "Ray Qin on investing, consulting, engineering and how personal AI agents could work together.",
    ),
    about(l),
  );
  await save(l,"search.html","search",t(l,"站内搜索","Site index"),
    t(l,"查找研究、文章、应用、工程项目与中文诗句。","Find research, essays, projects and poetry by Ray Qin."),
    siteIndex(l, { articles, projects, artworks, fireInterview, personalAgents }, { esc, t, local }));
  const outlook = outlookCopy(l);
  await save(l, archivePath, "outlook", outlook.title, outlook.intro, outlookArchive(l, local));
  const housing = housingMeta(l);
  await save(l, notePath, "outlook", housing.title, housing.summary, housingNote(l, local), {
    title: housing.title,
    translations: { zh: { title: housingMeta("zh").title } },
    modifiedAt: "2026-11-27",
    sourceUrl: housingSources,
  });
  await save(l, "art.html", "art", t(l,"诗与画","Poetry & art"), t(l,"秦剑的五件诗词与视觉艺术作品：四首古诗的当代演绎，以及原创《袖中星》。","Five works by Jian Qin: Chinese poetry in contemporary visual art, including the original poem and painting A Star Within the Sleeve."), artIndex(l, artworks));
  for (const [i, a] of artworks.entries()) await save(l, `art/${a.slug}.html`, "art", a.title[l], a.summary[l], artDetail(l,a,i,artworks), undefined, a);
  for (const a of articles)
    await save(
      l,
      `writing/${a.slug}.html`,
      "writing",
      l === "zh" ? a.translations?.zh?.title || a.title : a.title,
      a.summary[l],
      articlePage(l, a),
      a,
    );
}
// Keep previously shared English URLs working after moving English to the root.
const aliases = routes.filter(path => !path.startsWith('/zh/'));
for (const dest of aliases) {
  const target = join(root, 'en', dest === '/' ? 'index.html' : dest.slice(1));
  await mkdir(dirname(target), { recursive: true });
  await writeFile(
    target,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ray Qin</title><meta name="robots" content="noindex"><link rel="canonical" href="${origin + dest}"><script>location.replace(${JSON.stringify(dest)} + location.search + location.hash);</script><noscript><meta http-equiv="refresh" content="0;url=${dest}"></noscript></head><body><p><a href="${dest}">Continue to Ray Qin’s website</a></p></body></html>\n`,
  );
}
const extra = [
  "/lens-duo/privacy.html",
  "/lens-duo/support.html",
  "/pulse/privacy.html",
  "/pulse/support.html",
  "/life-garden/privacy.html",
  "/life-garden/support.html",
];
await writeFile(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...routes, ...extra].map((p) => `  <url><loc>${origin + p}</loc></url>`).join("\n")}\n</urlset>\n`,
);
console.log(
  `Built ${routes.length} pages, ${aliases.length} legacy English aliases, and sitemap. No dependencies or network access.`,
);

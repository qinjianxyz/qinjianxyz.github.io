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
import { projectWork } from "./projects.mjs";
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
function conversations(l, actions) {
  const hourlyUSD = 500;
  const rate = t(l, `每小时 ${hourlyUSD} 美元`, `US$${hourlyUSD} an hour`);
  return `<section id="consulting" class="wrap conversations" aria-labelledby="conversation-title">
    <div class="conversation-intro">
      <h2 id="conversation-title">${t(l, "聊聊吧", "Let’s talk")}</h2>
      <p>${t(l,
        "请只用公开的例子。我不提供投资建议。",
        "Please use public examples. I don’t offer investment advice."
      )}</p>
    </div>
    <div class="conversation-topics">
      <h3>${t(l, "喝杯咖啡", "Over coffee")}</h3>
      <p>${t(l,
        "喝咖啡聊天不收费。聊市场、从工程转到投资，或财务自由后的生活都好。",
        "I don’t charge for coffee chats. Ask me about markets, my move from engineering to investing or financial freedom."
      )}</p>
      <h3>${t(l, "一起做个实验", "A joint experiment")}</h3>
      <p>${t(l,
        `读同一张公开报表时，能不能让<a href="${local(l,'work.html')}#contact">各自的 AI 助手</a>找出分歧从哪一行开始？`,
        `Could <a href="${local(l,'work.html')}#contact">our AI agents</a> trace a disagreement to a single row in a public table?`
      )}</p>
      <h3>${t(l, "一对一咨询", "One-on-one consulting")}</h3>
      <p>${t(l,
        `可以聊系统设计、产品取舍或职业选择。比如，第一版可以先不做哪个功能？`,
        `We can weigh a system design, product or career decision. What could you cut from a first release?`
      )}</p>
      <p data-nosnippet>${t(l,
        `咨询费为<span>${rate}</span>。约时间前，我们会先确认内容和费用。`,
        `My rate is <span>${rate}</span>. We’ll agree on the scope and fee before we book.`
      )}</p>
    </div>
    ${actions}
    <aside id="prism-example" aria-labelledby="test-title">
      <p class="eyebrow">Prism Duo · ${t(l,"2026 年 12 月 11 日","December 11, 2026")}</p>
      <h3 id="test-title">${t(l,"一次开发测试，两份文件","One development test, two files")}</h3>
      <p>${t(l,
        "在一台联网的 iPhone Duo 上，标准模型在本地运行，测试程序自动批准修改。脚本修正后，换一份文件再跑一次。两份表的合计都算对了，分别为 613 件和 703 件。",
        "One iPhone Duo was online. The Standard model ran locally and test software approved edits. After a fix, the same script correctly counted 613 units in one file and 703 after we swapped files."
      )}</p>
      <p>${t(l,
        "这次没有测试定时执行、离线可靠性或客户使用效果。公开记录未注明开发版构建号。练习表另行制作，原始测试文件的公开授权不明。",
        "We didn’t test scheduled runs, offline reliability or customer outcomes. The public notes omit the build number. Practice data is separate. Permission to share the original files is unknown."
      )}</p>
      <p class="test-links"><a href="${local(l,'work.html')}#prism-weekly">${t(l,"两次计算","Both runs")}</a>
        <a href="https://prism-duo-web.pages.dev/research/#results">${t(l,"测试条件（英文）","Test conditions")}</a>
        <a href="https://prism-duo-web.pages.dev/products/#weekly-units">${t(l,"练习表（英文）","Practice data")}</a></p>
    </aside>
  </section>`;
}

function footer(l, path) {
  const theme = path.split(/[./]/)[0];
  const collaborate = theme === "work" || theme === "about";
  const prompt = ({
    "": t(l,"你最近在做什么？","What are you working on?"),
    work: t(l,"一起做点什么？","Work with me"),
    art: t(l,"哪一句诗留在了你心里？","Which line stayed with you?"),
    outlook: t(l,"哪条证据会让你改判？","What would change your mind?"),
    writing: t(l,"你怎么看？","Where do you see it differently?"),
  })[theme] || t(l,"你最近在研究什么？","What are you studying right now?");
  const invitation = ({
    "": t(l,
      `你对哪条判断有不同看法？欢迎发来公开的原表和你的解读。如果你想做一件<a href="${local(l,'about.html')}#mission">让人多一种选择</a>的事，欢迎和我<a href="${local(l,'work.html')}#contact">一起做项目</a>。也可以约我<a href="${local(l,'about.html')}#consulting">喝咖啡或咨询</a>。`,
      `Which thesis would you challenge? Send me a public table and your reading of it. If you’re building something that <a href="${local(l,'about.html')}#mission">gives people more choice</a>, let’s <a href="${local(l,'work.html')}#contact">work together</a>. You can also reach me for <a href="${local(l,'about.html')}#consulting">coffee or consulting</a>.`
    ),
    work: t(l,
      `我想邀请你一起做个实验。让两个 AI 助手读同一张公开表格，再比对引用的行和各自的假设。发来表格链接和你的解读就好。也欢迎聊<a href="#autonomous-vehicle">软硬件协作</a>、<a href="#pulse">数据可视化</a>，或约<a href="${local(l,'about.html')}#consulting">一对一咨询</a>。`,
      `I’d like to see how two personal AI agents read the same public table. Which rows do they cite? Where do their assumptions differ? Send the link and your reading. I’m also open to <a href="#autonomous-vehicle">hardware projects</a>, <a href="#pulse">data visualization</a> and <a href="${local(l,'about.html')}#consulting">one-on-one consulting</a>.`
    ),
    art: t(l,"可以带着一句诗，来聊聊你读到的画面。","Send me a line of poetry and tell me what you pictured."),
    outlook: t(l,"如果你有另一种解释，欢迎把原始表格或一手资料发给我。","If you read the evidence differently, send me the original table or a source you trust."),
  })[theme] || t(l,"我在 X 上写短评。想讨论研究、交流工程问题或洽谈咨询，欢迎在 Telegram 上联系我。","I share short notes on X. For research, engineering or consulting, send me a message on Telegram.");
  const actions = collaborate ? `<div class="profile-actions">
    <a class="profile-action profile-follow" href="https://t.me/rayq_ai">${t(l,"在 Telegram 联系我","Message me on Telegram")} ${arrow}</a>
    <a class="text-link" href="https://x.com/rayq_ai">${t(l,"在 X 关注我","Follow on X")} ${arrow}</a>
  </div>` : socialActions(l);
  return `<footer id="contact">
    ${theme === "about" ? conversations(l, actions) : `<div class="wrap correspondence"><div><h2>${prompt}</h2><p>${invitation}</p></div>${actions}</div>`}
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
  const vehicleImage = projects.find(p => p.id === "autonomous-vehicle").image;
  const shareImage = shareKey ? `/media/social/${l}-${shareKey}.jpg` :
    visual ? visual.image.thumb : page === "work" ? vehicleImage.src : "/media/education/ray-outdoors.jpg";
  const shareAlt = shareKey ? `Ray Qin · ${title}` :
    visual ? visual.alt[l] : page === "work" ? vehicleImage.alt[l] : t(l, "Ray 在旅途中", "Ray outdoors on a trip");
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
  if (page === "work") styles.push("/assets/projects.css");
  if (page === "art") styles.push("/assets/art.css");
  if (page === "home" || path === archivePath) styles.push("/assets/theses.css");
  if (path === notePath) styles.push("/assets/outlook.css");
  const styleLinks = styles.map(href => `<link rel="stylesheet" href="${href}">`).join("");
  const pageScript = page === "work" ? '<script src="/assets/projects.js" defer></script><script src="/assets/sales.js" defer></script>' : page === "search" ? '<script src="/assets/search.js" defer></script>' : path === archivePath ? '<script src="/assets/theses.js" defer></script>' : "";
  return `<!doctype html>\n<html lang="${l === "zh" ? "zh-CN" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · Ray Qin</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#fbf8f1"><link rel="icon" href="/assets/mark.svg" type="image/svg+xml"><link rel="preload" as="font" type="font/woff2" href="/assets/fonts/newsreader-latin.woff2" crossorigin><link rel="canonical" href="${url}"><link rel="alternate" hreflang="zh-CN" href="${origin + local("zh", path)}"><link rel="alternate" hreflang="en" href="${origin + local("en", path)}"><link rel="alternate" hreflang="x-default" href="${origin + local("en", path)}"><meta property="og:type" content="${article ? "article" : "website"}"><meta property="og:title" content="${esc(title)} · Ray Qin"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}${shareImage}"><meta property="og:image:alt" content="${esc(shareAlt)}">${socialMeta}${styleLinks}<script src="/assets/ray.js" defer></script>${pageScript}<script type="application/ld+json">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script></head><body id="top" class="page-${page}">${header(l, page, path)}<main id="main">${body}</main>${footer(l, path)}<dialog class="image-dialog" aria-label="${t(l, "照片与作品大图", "Image viewer")}"><button class="dialog-close" aria-label="${t(l, "关闭大图", "Close image")}">${t(l, "关闭", "Close")} ×</button><img alt=""><p></p><div class="dialog-navigation"><button class="image-previous" aria-label="${t(l,"上一张图片","Previous image")}">← ${t(l,"上一张","Previous")}</button><span class="image-count" role="status" aria-live="polite"></span><button class="image-next" aria-label="${t(l,"下一张图片","Next image")}">${t(l,"下一张","Next")} →</button></div></dialog></body></html>\n`;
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
  const lensLink = `<a href="${project(lens.id)}">Lens Duo</a>`;
  const labLink = `<a href="${esc(lens.links.site[l])}lab/">${t(l, "AI 实验室", "AI Lab")}</a>`;
  const taoyuan = `<a href="${project('taoyuan-mandarin')}">Taoyuan Mandarin</a>`;
  const now = t(l,
    `现在，我的工程时间放在两件事上。一件是 RQS，另一件是 ${taoyuan}，写给英语母语者的中文课。中文是我的母语，很多我觉得理所当然的地方，很少有人对初学者讲清楚。`,
    `My engineering time now goes to two things. One is RQS. The other is ${taoyuan}, a Mandarin course for English speakers. Mandarin is my first language, and much of what I take for granted is rarely explained to a beginner.`
  );
  const earlier = t(l,
    `之前我做了 ${prismLink}，让 iPhone 上的 AI 写出能反复使用的小工具，还做了 ${lensLink}，让照片和视频留在自己的设备上编辑。${labLink}里保留着当时的本地 AI 实验。`,
    `Before that I made ${prismLink}, which lets the AI on an iPhone write small tools you can reuse, and ${lensLink}, for editing photos and videos on your own device. The ${labLink} keeps the local AI experiments from that work.`
  );
  return `<div class="app-projects"><p>${now}</p><p>${earlier}</p></div>`;
}
function home(l) {
  const en = l === "en";
  return `<section class="hero">
    <img class="landscape" src="/media/education/ridge.webp" data-fallback="/media/education/mist-small.webp" width="1942" height="809" alt="" fetchpriority="high">
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <h1>${en ? 'I’m <em>Ray Qin</em><span>.</span>' : '我是 Ray Qin<span>。</span>'}</h1>
        <p class="hero-role">${t(l, "一名有工程背景的对冲基金经理。", "Hedge fund manager. Engineer by training.")}</p>
        <div class="hero-intro">
          <p>${t(l,
            `价格是全世界一起给出的估值。我寻找它出错的地方，再弄清人们为什么会错。为了用自己的钱投资，我搭建了研究系统 RQS，目前在检验<a href="#outlook">五个判断</a>。`,
            `A price is the whole world’s estimate of what something is worth. I look for places where that estimate is wrong, and for the reason people got it wrong. I built RQS to do this with my own capital, and I’m testing <a href="#outlook">five theses</a>.`
          )}</p>
          <div class="hero-paths">
            <a href="${local(l,'outlook.html')}#method">${t(l,"我怎样找错误的价格","How I look for a wrong price")}</a>
            <a href="${local(l,'work.html')}#ziprecruiter">${t(l,"我在 ZipRecruiter 的工作","My work at ZipRecruiter")}</a>
            <a href="${local(l,'about.html')}#consulting">${t(l,"约聊或咨询","Coffee & consulting")}</a>
          </div>
        </div>
        ${socialActions(l)}
      </div>
      ${board(l)}
    </div>
  </section>
  ${outlookHome(l, local)}
  <section class="home-work wrap" id="selected-work" aria-labelledby="projects">
    <header class="section-heading"><div><p class="eyebrow">${t(l,"我最看重的四件事","The work I’m proudest of")}</p>
      <h2 id="projects">${t(l,"我做的项目","Selected projects")}</h2></div>
      <a class="text-link" href="${local(l, "work.html")}">${t(l, "全部项目", "All projects")} ${arrow}</a>
    </header>
    <div class="app-projects">
      <article><a class="home-product" href="${local(l,'work.html')}#autonomous-vehicle">
        <div class="product-frame photo-cover"><img src="/media/education/autonomous-car.jpg" data-fallback="/media/education/autonomous-car-640.jpg" width="1400" height="1050" alt="${t(l,"装有摄像头和车载电脑的 1∶8 小车","A 1:8 scale car carrying a camera and an onboard computer")}" loading="lazy"></div>
        <h3>${t(l,"自动驾驶小车","A self-driving car")} ${arrow}</h3></a>
        <p>${t(l,"在 UC San Diego，我把摄像头、车载视觉模型和转向接到一起，让一辆 1∶8 小车自己沿车道行驶。","At UC San Diego I connected a camera, an onboard vision model and the steering so a 1:8 scale car could follow a lane by itself.")}</p>
      </article>
      <article><a class="home-product" href="${local(l,'work.html')}#ziprecruiter">
        <div class="product-frame career-cover"><strong>30+</strong><span>${t(l,"个登录入口，接到同一套系统","sign-in paths, one system")}</span></div>
        <h3>ZipRecruiter ${arrow}</h3></a>
        <p>${t(l,"三年高级软件工程师。我参与统一登录，做了职位与候选人推荐的检索，也主持了公司第一场 Cursor 工作坊。","Three years as a senior software engineer. I helped unify sign-in, built retrieval for job and candidate recommendations, and led the company’s first Cursor workshop.")}</p>
      </article>
      <article><a class="home-product" href="${local(l,'outlook.html')}#record">
        <div class="product-frame rqs-cover"><span>${t(l,"我的估值","My value")}</span><i aria-hidden="true"></i><span>${t(l,"市场价格","Market price")}</span></div>
        <h3>RQS ${arrow}</h3></a>
        <p>${t(l,"我给自己用的 Mac 研究系统。它把我对世界的估值和市场价格放在一起，追问差距从哪里来。到目前为止，它还没有证明自己能胜过市场。我把结果也写了出来。","The Mac research system I built for myself. It puts my estimate of value beside the market’s price and asks where the gap comes from. So far it has not shown it can beat the market. I publish that, too.")}</p>
      </article>
      <article><a class="home-product" href="${local(l,'work.html')}#taoyuan-mandarin">
        <div class="product-frame taoyuan-cover"><span lang="zh-CN">世外桃源</span><small>${t(l,"研发中","In development")}</small></div>
        <h3>Taoyuan Mandarin ${arrow}</h3></a>
        <p>${t(l,"写给英语母语者的中文课。先讲清汉字、拼音和声调怎样配合，再开始练习。我想做一门能从零一直学下去的课，现在正在做第一个单元。","A Mandarin course for English speakers. It explains how characters, sounds and tones fit together before it asks you to practise. I want one path that starts from nothing and keeps going. I’m building the first unit now.")}</p>
      </article>
    </div>
    <p class="earlier-apps">${t(l,"小一些的项目","Smaller projects")} · ${[["prism-duo","Prism Duo"],["lens-duo","Lens Duo"],["life-garden","Life Garden"],["pulse","Pulse"],["enterprise-os","Enterprise OS"]].map(([id,name])=>`<a href="${local(l,'work.html')}#${id}">${name}</a>`).join(" · ")}</p>
  </section>
  <section class="home-library wrap" aria-label="${t(l,"文章与诗画","Writing and art")}">
    <div><p class="eyebrow">${t(l,"文章","Writing")}</p>
      <h2><a href="${local(l, "writing.html")}">${t(l, "精选文章", "Selected essays")} ${arrow}</a></h2>
      <ul>${articles.map(a=>`<li><a href="${local(l,'writing/'+a.slug+'.html')}">${esc(en ? a.title : a.translations.zh.title)}<span>${a.readMinutes} ${t(l,"分钟","min")}</span></a></li>`).join("")}</ul>
    </div>${artHome(l)}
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
    <p class="lede" id="mission">${t(l, "我希望每个人都能更自由地选择自己的生活。", "I want everyone to have more freedom to choose how they live.")}</p>
    <p>${t(l,
      `房租影响你有没有底气拒绝一份工作。推荐系统影响你能不能看到这份工作。我在 ZipRecruiter 做过<a href="${local(l,'work.html')}#ziprecruiter">职位推荐</a>，现在用 RQS 研究<a href="${local(l,archivePath)}#young-adults">年轻人何时能负担得起独立生活</a>。`,
      `Rent shapes which jobs you can afford to turn down. A recommendation system shapes which ones you see in the first place. At ZipRecruiter, I worked on <a href="${local(l,'work.html')}#ziprecruiter">job recommendations</a>. At RQS, I study <a href="${local(l,archivePath)}#young-adults">what it costs to move out</a>.`
    )}</p>
    <p>${t(l,"我也珍惜另一种自由。留一个下午陪家人，写几句诗，或是在大家都点头时，再想一想。","I also want the freedom to spend an afternoon with family, write a poem or question an idea everyone else accepts.")}</p>
    <p>${t(l, '我全职做对冲基金管理，偶尔也接<a href="#consulting">一对一咨询</a>。', 'I work full time as a hedge fund manager. I also make time for occasional <a href="#consulting">consulting work</a>.')}</p>
    <p class="about-position">${t(l, "我用 RQS 研究和管理自己的资金。我不对外募资，不出售 RQS 的访问权限，也不提供投资建议。", "I built RQS to guide how I invest my own capital. I don’t raise outside money, sell access to RQS, or offer investment advice.")}</p>

    <div class="about-links"><a class="text-link" href="${local(l,archivePath)}">${t(l, "我的 RQS 研究", "My RQS research")} →</a>
      <a class="text-link" href="${local(l,'work.html')}#contact">${t(l,"和我合作","Ways to work with me")} →</a></div>
  </div><figure><img src="/media/education/ray-outdoors.jpg" data-fallback="/media/education/ray-outdoors-640.jpg" alt="${t(l, "Ray 在旅途中", "Ray outdoors on a trip")}" width="1400" height="1400"></figure></section>
  <section class="about-story wrap"><div><h2>${t(l, "求学与工作", "Education & work")}</h2>
      <p>${t(l, "我在北京长大，后来到美国求学、工作。我把工程师的习惯带进了投资。看到一个数字，我会先问它量的究竟是什么。", "I grew up in Beijing and later studied and worked in the US. Engineering left me with a habit I still rely on in markets. Before I trust a number, I want to know exactly what it measures.")}</p></div>
    <div class="timeline">
      <article><h3>San Domenico School</h3><p>${t(l, "在这里读高中，毕业时获 Veritas Award。", "I attended high school here and received the Veritas Award at graduation.")}</p></article>
      <article><h3>UC San Diego</h3><p>${t(l, "取得机械工程和数学–计算机科学双学士学位，以优等成绩毕业。", "I graduated cum laude with bachelor’s degrees in mechanical engineering and mathematics–computer science.")}</p><a class="text-link" href="${local(l,'work.html')}#autonomous-vehicle">${t(l,"看小车的软硬件","See my autonomous car")} →</a></article>
      <article><h3>ZipRecruiter</h3><p>${t(l, "我曾任高级软件工程师，参与整合注册与登录入口，为求职者和雇主开发推荐检索，也主持了公司第一场 Cursor 工作坊。", "As a senior software engineer, I helped unify sign-in, built retrieval for job and candidate recommendations and led the company’s first Cursor workshop.")}</p><a class="text-link" href="${local(l, "work.html")}#ziprecruiter">${t(l, "我在 ZipRecruiter 做了什么", "My work at ZipRecruiter")} →</a></article>
    </div>
  </section>
  <section class="about-story wrap">
    <div><p class="eyebrow">${t(l,"工程与 AI","Engineering & AI")}</p>
      <h2>${t(l,"我想试的下一件事","What I want to try next")}</h2></div>
    <div><section id="personal-ai">
      <h3>${esc(personalAgents[l])}</h3>
      <p>${t(l, "假如我们研究同一个问题，却得出了不同结论，我想让两个个人 AI 助手只看各自获准分享的资料，找出最早出现分歧的地方。是我漏看了一张表，还是我们对同一个数字有不同的解释？", "Suppose you and I study the same company and disagree. I’d like our personal AI agents to compare only the evidence each of us agrees to share. Did I miss a table, or did we read the same number differently?")}</p>
    </section>
    <p><a class="text-link" href="${local(l,'work.html')}#enterprise-os">${t(l,"我怎样让 AI 助手交接工作","How I handle handoffs between agents")} →</a></p>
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
    t(l, "工程项目与合作", "Engineering projects & collaboration"),
    t(
      l,
      "从 UC San Diego 的自动驾驶小车到 ZipRecruiter 的推荐系统，再到个人 AI 工具。了解我做过什么，以及怎样和我合作。",
      "See how my track car steered, how I built job recommendations at ZipRecruiter and what I build for phones. Get in touch about a project.",
    ),
    projectWork(l, projects, local),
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

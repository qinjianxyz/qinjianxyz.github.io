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
function header(l, page, path) {
  const nav = [
    [archivePath, "outlook", t(l, "RQS 研究", "RQS Research")],
    ["art.html", "art", t(l, "诗与画", "Art")],
    ["writing.html", "writing", t(l, "文章", "Writing")],
    ["work.html", "work", t(l, "工程与实践", "Work")],
    ["about.html", "about", t(l, "关于我", "About")],
  ];
  return `<a class="skip-link" href="#main">${t(l, "跳到正文", "Skip to content")}</a><header class="site-header"><div class="wrap header-inner"><a class="wordmark" href="${local(l)}" aria-label="${t(l, "Ray Qin · 首页", "Ray Qin · Home")}">Ray Qin<span lang="zh-CN">秦剑</span></a><nav class="desktop-nav" aria-label="${t(l, "主导航", "Main navigation")}">${nav.map(([href, id, label]) => `<a href="${local(l, href)}"${page === id ? ' aria-current="page"' : ""}>${label}</a>`).join("")}<a href="#contact">${t(l, "联系", "Contact")} ${arrow}</a></nav><div class="header-controls"><a class="language-link" href="${local(l === "zh" ? "en" : "zh", path)}" lang="${l === "zh" ? "en" : "zh-CN"}" aria-label="${l === "zh" ? "Read this page in English" : "用中文阅读此页"}">${l === "zh" ? "EN" : "中文"}</a><details class="mobile-menu"><summary>${t(l, "菜单", "Menu")}<span class="menu-lines" aria-hidden="true"></span></summary><nav aria-label="${t(l, "手机导航", "Mobile navigation")}">${nav.map(([href, id, label]) => `<a href="${local(l, href)}"${page === id ? ' aria-current="page"' : ""}>${label}</a>`).join("")}<a href="#contact">${t(l, "联系", "Contact")} ${arrow}</a></nav></details></div></div></header>`;
}
function socialActions(l) {
  return `<div class="profile-actions">
    <a class="profile-action profile-follow" href="https://x.com/rayq_ai">${t(l, "在 X 关注我", "Follow on X")} ${arrow}</a>
    <a class="profile-action profile-message" href="https://t.me/rayq_ai" aria-label="${t(l, "在 Telegram 联系 Ray", "Message Ray on Telegram")}">Telegram ${arrow}</a>
  </div>`;
}
function footer(l, path) {
  const hasInvitation = ["", "work.html", "writing.html", "about.html"].includes(path);
  const social = socialActions(l);
  return `<footer id="contact">${hasInvitation ? `<section class="correspondence" aria-labelledby="contact-title"><div class="wrap correspondence-inner">
      <div><h2 id="contact-title">${t(l, "你最近在跟踪<br>什么市场问题？", "What are you watching<br>in the markets?")}</h2>
        <p>${t(l, "我在 X 记录日常观察。如果你也在追同一个问题，欢迎在 Telegram 上和我聊。", "I share shorter observations on X. If you’re following the same question, message me on Telegram.")}</p></div>
      ${social}</div></section>` : ""}
    <div class="site-footer wrap"><div class="footer-line">
      <a class="wordmark" href="${local(l)}">Ray Qin<span lang="zh-CN">秦剑</span></a>
      <p>${t(l, "保持好奇，也保留改变主意的自由。", "Stay curious. Leave room to change your mind.")}</p>
      <a href="#top" class="back-top">${t(l, "回到顶部", "Back to top")} ↑</a></div>${hasInvitation ? "" : social}
      <div class="footer-meta"><span>© 2026 Ray Qin</span><div>
        <a href="/pulse/privacy.html">Pulse ${t(l, "隐私政策", "privacy policy")}</a>
        <a href="/life-garden/privacy.html">Life Garden ${t(l, "隐私政策", "privacy policy")}</a>
      </div></div></div></footer>`;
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
  const styles = ["/assets/ray.css"];
  if (page === "art" || page === "home") styles.push("/assets/art.css");
  if (page === "home" || path === archivePath) styles.push("/assets/theses.css");
  if (path === notePath) styles.push("/assets/outlook.css");
  const styleLinks = styles.map(href => `<link rel="stylesheet" href="${href}">`).join("");
  const archiveScript = path === archivePath ? '<script src="/assets/theses.js" defer></script>' : "";
  return `<!doctype html>\n<html lang="${l === "zh" ? "zh-CN" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · Ray Qin</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#f7f5ef"><link rel="icon" href="/favicon.ico"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="zh-CN" href="${origin + local("zh", path)}"><link rel="alternate" hreflang="en" href="${origin + local("en", path)}"><link rel="alternate" hreflang="x-default" href="${origin + local("en", path)}"><meta property="og:type" content="${article ? "article" : "website"}"><meta property="og:title" content="${esc(title)} · Ray Qin"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}${artwork ? artwork.image.src : "/media/education/ray-outdoors.jpg"}"><meta property="og:image:alt" content="${esc(artwork ? artwork.alt[l] : t(l, "Ray 在旅途中", "Ray outdoors on a trip"))}"><meta name="twitter:card" content="summary_large_image">${styleLinks}<script src="/assets/ray.js" defer></script>${archiveScript}<script type="application/ld+json">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script></head><body id="top" class="page-${page}">${header(l, page, path)}<main id="main">${body}</main>${footer(l, path)}<dialog class="image-dialog" aria-label="${t(l, "照片与作品大图", "Image viewer")}"><button class="dialog-close" aria-label="${t(l, "关闭大图", "Close image")}">${t(l, "关闭", "Close")} ×</button><img alt=""><p></p><div class="dialog-navigation"><button class="image-previous" aria-label="${t(l,"上一张图片","Previous image")}">← ${t(l,"上一张","Previous")}</button><span class="image-count" role="status" aria-live="polite"></span><button class="image-next" aria-label="${t(l,"下一张图片","Next image")}">${t(l,"下一张","Next")} →</button></div></dialog></body></html>\n`;
}
function board(l) {
  return `<div class="memory-board" aria-label="${t(l, "我的工作与生活照片", "A few moments from my work and life")}"><span class="board-label">${t(l, "工作，也生活。", "Work. And a life beyond it.")}</span>${photos.map(([id, cls, zh, en, alt], i) => `<button class="memory memory-${cls}" data-image="/media/education/${id}.jpg" data-caption="${esc(t(l, zh, en))}" aria-label="${t(l, "放大照片：", "Enlarge photo: ") + esc(t(l, zh, en))}"><img src="/media/education/${id}-640.jpg" alt="${esc(t(l, zh, alt))}" width="640" height="640" ${i === 0 ? 'fetchpriority="high"' : 'loading="eager"'}><span class="memory-caption"><span>0${i + 1}</span>${t(l, zh, en)}${arrow}</span></button>`).join("")}<p class="board-note" lang="zh-CN">琴心剑胆<br>静能生慧</p></div>`;
}
function articleLink(l, a, i, feature = false) {
  const title = l === "zh" ? a.translations?.zh?.title || a.title : a.title;
  const topics = a.slug === "ai-bitcoin-and-the-right-to-choose" ? t(l,"AI · BITCOIN · 选择","AI · BITCOIN · CHOICE") : a.slug === "rules-without-rulers" ? t(l,"密码学 · 规则","CRYPTOGRAPHY · RULES") : t(l,"制度 · 判断 · 不确定性","INSTITUTIONS · JUDGMENT · UNCERTAINTY");
  return `<a class="writing-row${feature ? " writing-feature" : ""}" href="${local(l, `writing/${a.slug}.html`)}"><span class="writing-index">${String(i+1).padStart(2,"0")}</span><div><div class="article-kicker">${topics}</div><h3 lang="${l === "zh" && a.translations?.zh ? "zh-CN" : "en"}">${esc(title)}</h3>${l === "zh" && a.translations?.zh ? `<p class="article-original-title" lang="en">${esc(a.title)}</p>` : ""}${feature ? `<blockquote lang="${l==='zh'?'zh-CN':'en'}">${t(l,'“人的价值，从来不等同于他的工业价值。”','“Human value was never identical to industrial value.”')}</blockquote>` : ""}<p>${esc(a.summary[l])}</p><span class="article-date"><time datetime="${a.publishedAt}">${a.publishedAt.slice(0, 10).replaceAll("-", " / ")}</time><span>${a.readMinutes} ${t(l, "分钟 · 附英文原文", "min read · English original")}</span></span></div><span class="article-arrow" aria-hidden="true">↗</span></a>`;
}
function appIntro(l, home = false) {
  const project = (id) => local(l, 'work.html') + '#' + id;
  const lens = projects.find(p => p.id === 'lens-duo');
  const prismLink = `<a href="${project('prism-duo')}">Prism Duo</a>`;
  const lensLink = `<a href="${home ? esc(lens.links.site[l]) : project(lens.id)}">Lens Duo ${esc(lens.version)}</a>`;
  const labLink = `<a href="${esc(lens.links.site[l])}lab/">${t(l, "AI 实验室", "AI Lab")}</a>`;
  const prism = t(l,
    `我创办了 ${prismLink}，让 iPhone 和 iPad 离线也能调试代码。测试失败时，设备上的 AI 助手提出修改，我逐行核对，再跑一次测试。`,
    `I founded ${prismLink} to debug software offline on iPhone and iPad. When a test fails, a local AI agent proposes a fix. I review the changes line by line and rerun the test.`
  );
  const comparison = home ? t(l,
    `我做 ${lensLink}，是为了让照片和视频也能像代码一样并排比对。我可以把两次挥杆对齐到击球那一帧，同步回放，也可以对着原图逐处检查${labLink}里的修图结果。`,
    `I wanted the same side-by-side view for photos and video, so I built ${lensLink}. I can sync two golf swings at impact or check an ${labLink} edit against the original, pixel by pixel.`
  ) : t(l,
    `我做的 ${lensLink} 能把原片和修改后的照片同步放大，也能把两段视频对齐到击球的那一帧，并排慢放。我在${labLink}里用同样的办法检查模型有没有动到不该改的细节。`,
    `I built ${lensLink} to compare the same detail in a photo before and after an edit. I can also line up two golf swings at the frame of impact and replay them side by side. In my ${labLink}, I use the photo comparison to spot changes I never asked for.`
  );
  return `<div class="app-projects"><p>${prism}</p><p>${comparison}</p></div>`;
}
function home(l) {
  return `<section class="hero wrap">
    <div class="hero-copy">
      <p class="eyebrow hero-byline">Ray Qin / RQS</p>
      <h1>${t(l, "我是 Ray Qin，<br>一名有工程背景的<br><em>对冲基金经理。</em>", "I’m Ray Qin, a hedge fund manager with an <em>engineering background.</em>")}</h1>
      <p class="hero-intro">${t(l,
        `我管理自己的资金，也承接<a href="${local(l, 'about.html')}#consulting">咨询项目</a>。我搭建了个人研究系统 RQS，持续检验关于年轻人独立生活、退休照护、主权债务、能源和 AI 的<a href="#outlook">五个判断</a>。`,
        `I manage my own capital and take on <a href="${local(l, 'about.html')}#consulting">consulting projects</a>. I built RQS, my research system, to test <a href="#outlook">five theses</a> on young adults, retirement, sovereign debt, energy and AI.`
      )}</p>
      ${appIntro(l, true)}
      ${socialActions(l)}
    </div>
    ${board(l)}
  </section>
  ${outlookHome(l, local)}
  <nav class="author-index wrap" id="selected-work" aria-label="${t(l, "更多作品", "More by Ray")}">
    <a id="projects" href="${local(l, "work.html")}"><h2>${t(l, "工程经历", "Engineering projects")}</h2><p>${t(l, "机械工程、软件与应用 AI", "Mechanical engineering, software and applied AI")}</p><span aria-hidden="true">→</span></a>
    <a href="${local(l, "writing.html")}"><h2>${t(l, "随笔", "Selected essays")}</h2><p>${t(l, "关于技术、Bitcoin 与选择", "On technology, Bitcoin and choice")}</p><span aria-hidden="true">→</span></a>
    ${artHome(l)}
  </nav>`;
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
  return `<figure class="case-image case-image-${p.id}"><button class="image-button" data-image="${p.image.src}" data-caption="${esc(p.image.caption[l])}" aria-label="${t(l, "放大", "Enlarge ") + p.name}"><img src="${p.image.src}" alt="${esc(p.image.alt[l])}" width="${imageDimensions[p.id][0]}" height="${imageDimensions[p.id][1]}" loading="lazy"><span class="enlarge-label">${t(l, "查看大图", "View full image")} ${arrow}</span></button><figcaption>${esc(p.image.caption[l])}</figcaption></figure>`;
}
function productLinks(l, p) {
  if (!p.links) return "";
  const site = esc(p.links.site[l]);
  if (p.links.research && p.links.example) return `<div class="product-links">
    <a class="button" href="${site}">${t(l, "访问 Prism Duo 官网", "Visit Prism Duo")} ${arrow}</a>
    <a class="text-link" href="${esc(p.links.example)}">${t(l, "查看示例项目", "Sample project")} ${arrow}</a>
    <a class="text-link" href="${esc(p.links.research)}">${t(l, "真机测试", "Device tests")} ${arrow}</a>
  </div>`;
  return `<div class="product-links">
    <a class="button" href="${esc(p.links.store)}">${t(l, "在 App Store 查看", "View on the App Store")} ${arrow}</a>
    <a class="text-link" href="${site}">${t(l, "产品官网", "Product site")} ${arrow}</a>
    <a class="text-link" href="${site}#film">${t(l, "观看 29 秒演示", "Watch the 29s demo")} ${arrow}</a>
  </div>`;
}
function lensStudy(l, p) {
  if (p.id !== "lens-duo") return "";
  return `<section class="lens-photos" aria-labelledby="lens-photo-example">
    <div>
      <p class="case-number">Lens Duo ${esc(p.version)} · ${t(l, "AI 实验室与内置样片", "AI Lab and the sample photos")}</p>
      <h3 id="lens-photo-example">${t(l, "眼睛变蓝了，胡须呢？", "Blue eyes. Same whiskers?")}</h3>
      <p>${t(l, "我让一台 iPhone Duo 把猫的虹膜改成天蓝色，保留瞳孔、反光和毛发。我更关心的其实是胡须。放大对照发现，选定的胡须区域里，6,960 个像素都和原图一致。", "I asked a model running on an iPhone Duo to turn just the cat’s irises sky blue. I was more interested in the whiskers. In the patch I checked, all 6,960 pixels matched the original.")}</p>
      <p>${t(l, "这张蓝眼猫来自本机 AI 实验。商店版内置了两张图，点“对比” → “体验照片对比”就能一起放大。我的目标是让你用一句话提出修改，再从原片刷回想保留的细节。", "The blue eyes came from an on-device experiment. Choose Compare → Try photo demo in Lens Duo to inspect the finished pair. My goal is to let you describe a change, then brush back any details you want to keep from the original.")}</p>
      <a class="text-link" href="${esc(p.links.site[l])}lab/">${t(l, "去 AI 实验室逐处检查", "Inspect the pixels in AI Lab")} ${arrow}</a><br>
      <a class="text-link" href="${esc(p.links.site[l])}#photos">${t(l, "拖动分界线，对比猫眼", "Try the photo comparison")} ${arrow}</a>
    </div>
    <figure>
      <div class="lens-pair">
        <img width="451" height="300" loading="lazy" src="/media/projects/chelsea-a.png" alt="${t(l, "金色眼睛的虎斑猫", "Tabby cat with golden eyes")}">
        <img width="451" height="300" loading="lazy" src="/media/projects/chelsea-b.png" alt="${t(l, "同一只猫的蓝眼睛版本", "The same tabby with blue eyes")}">
      </div>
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
  return `<section class="page-intro wrap"><p class="eyebrow">${t(l, "工程与实践", "Engineering & projects")}</p><h1>${t(l, "项目与实验", "Projects & experiments")}</h1><div class="intro-split"><p class="lede">${t(l, "机械工程与数学–计算机科学的背景，让我习惯在软件、硬件和现实约束之间来回思考。", "My background in mechanical engineering and mathematics–computer science keeps me moving between software, hardware, and the constraints of the real world.")}</p><p>${t(l, "我曾在 ZipRecruiter 担任高级软件工程师。这里记录了我正在做的产品和过去的工程项目。", "I previously worked as a senior software engineer at ZipRecruiter. These notes cover my current apps and earlier engineering projects.")}</p></div></section><section class="professional-work wrap"><div class="professional-heading"><p class="eyebrow">${t(l, "职业经历 / ZipRecruiter", "Professional work / ZipRecruiter")}</p><h2>${t(l, "在 ZipRecruiter 的工程工作", "Engineering at ZipRecruiter")}</h2></div><div class="professional-columns"><article><h3>${t(l, "认证系统", "Authentication systems")}</h3><p>${t(l, "参与注册与认证系统的重构，开发共享的 React/Next.js 与 Go/gRPC 服务，支持验证码和自动登录，并推动多个产品团队采用。", "Worked on rebuilding registration and authentication with shared React/Next.js and Go/gRPC services for one-time codes and automatic login across product teams.")}</p></article><article><h3>${t(l, "推荐与检索", "Recommendations & retrieval")}</h3><p>${t(l, "为职位与候选人推荐构建基于嵌入向量的检索流程，把相似度搜索、混合检索和过滤接入具体产品功能。", "Built embedding-based retrieval for job and candidate recommendations, bringing similarity search, hybrid retrieval, and filtering into product features.")}</p></article></div></section><nav class="project-nav wrap" aria-label="${t(l, "跳到项目", "Jump to project")}">${projects.map((p) => `<a href="#${p.id}">${p.name}</a>`).join("")}</nav><div class="work-cases wrap">${projects.map((p, i) => `<article class="work-case${p.image ? "" : " text-case"}" id="${p.id}"><div class="case-top"><p class="case-number">0${i + 1} / ${esc(p.eyebrow[l])}</p><span class="status">${p.version ? esc(p.version) + " · " : ""}${esc(p.status[l])}</span></div><div class="case-grid"><div class="case-heading"><h2>${esc(p.name)}</h2><h3>${esc(p.title[l])}</h3><p class="case-summary">${esc(p.summary[l])}</p>${productLinks(l, p)}</div>${imageButton(l, p)}<div class="case-content"><div class="case-detail"><h4>${t(l, "我的工作", "The work")}</h4><p>${esc(p.contribution[l])}</p><h4>${t(l, "设计取舍", "Design decision")}</h4><p>${esc(p.decision[l])}</p></div><p class="case-boundary"><span>${p.links?.store ? t(l, "使用条件", "Availability") : t(l, "当时的验证范围", "Scope of this version")}</span>${esc(p.boundary[l])}</p><ul class="skill-list" aria-label="${t(l, "相关技术", "Related technologies")}">${p.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div></div>${lensStudy(l, p)}</article>`).join("")}</div>`;
}
function writing(l) {
  return `<section class="page-intro writing-intro wrap"><p class="eyebrow">${t(l, "文章与思考", "Writing & ideas")}</p><h1>${t(l, "精选文章", "Selected essays")}</h1><p class="lede">${t(l, "我写技术、Bitcoin 和制度，也关心它们怎样影响一个人的生活与选择。写作帮我理清思路，公开讨论让我检验自己的判断。", "I write about technology, Bitcoin, and institutions, and how they shape our lives and choices. Writing helps me clarify an idea; discussing it in public helps me test it.")}</p><div class="writing-topics"><span>${t(l,"技术","Technology")}</span><span>Bitcoin</span><span>${t(l, "制度与自主性", "Institutions & autonomy")}</span><span>${t(l, "真实生活", "Everyday life")}</span></div></section><section class="writing-list wrap" aria-label="${t(l, "精选文章", "Selected essays")}">${articles.map((a, i) => articleLink(l, a, i, i === 0)).join("")}</section><section class="writing-footnote wrap"><p>${t(l, "这里是精选文章。日常想法、讨论和还没想明白的问题，我会继续发在 X 上。", "These are selected essays. I share shorter observations, conversations, and open questions on X.")}</p><a class="text-link" href="https://x.com/rayq_ai">@rayq_ai ${arrow}</a></section>`;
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
  return `<div class="reading-progress" aria-hidden="true"></div><article class="essay"><header class="essay-header wrap"><a class="text-link back-link" href="${local(l,"writing.html")}">← ${t(l,"全部文章","All writing")}</a><p class="eyebrow">${t(l,"文章 / Ray Qin","ESSAY / RAY QIN")}</p><h1 lang="${lang}">${esc(title)}</h1>${translated?`<p class="essay-original-title" lang="en">${esc(a.title)}</p>`:''}<p class="essay-deck">${esc(a.summary[l])}</p><div class="essay-meta"><span>Ray Qin</span><time datetime="${a.publishedAt}">${a.publishedAt.slice(0,10)} <abbr title="Coordinated Universal Time">UTC</abbr></time><span>${a.readMinutes} ${t(l,"分钟 · 英文原作","min read · English original")}</span><a href="${a.sourceUrl}">${t(l,"X 原文","Original on X")} ${arrow}</a></div></header><div class="essay-layout wrap"><aside class="essay-aside"><p class="eyebrow">${t(l,"本篇脉络","In this essay")}</p><ol>${toc.map((x,i)=>`<li><a href="#${prefix}${x.paragraphIndex+1}"><span>${String(i+1).padStart(2,'0')}</span>${esc(x.title)}</a></li>`).join('')}</ol><button class="copy-link" data-copy-link>${t(l,"复制文章链接","Copy article link")} ${arrow}</button><p class="copy-status" role="status" aria-live="polite"></p></aside><div class="essay-body" lang="${lang}">${body}<div class="essay-end" aria-label="${t(l,"文章结束","End of essay")}">Ray Qin <span>—</span> ${a.publishedAt.slice(0,10)}</div></div></div></article><section class="related-writing wrap"><p class="eyebrow">${t(l,"继续阅读","Keep reading")}</p>${articles.filter(x=>x!==a).map((x,i)=>articleLink(l,x,i)).join('')}<div class="essay-conversation"><p>${t(l,"有不同的看法？我也想听听。","See it differently? I’d like to hear your perspective.")}</p><a class="text-link" href="${a.sourceUrl}">${t(l,"去 X 参与讨论","Join the conversation on X")} ${arrow}</a></div></section>`;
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
    ${appIntro(l)}
    <p>${t(l, "我在北京长大，后来在美国求学、工作。工程训练给我留下一个习惯：看到一个数字，先弄清它量了什么，再决定给它多大分量。", "I grew up in Beijing and later studied and worked in the US. Engineering left me with a habit I still rely on in markets. Before I trust a number, I want to know exactly what it measures.")}</p>
    <a class="text-link" href="${local(l, archivePath)}">${t(l, "我的 RQS 研究", "My RQS research")} →</a>
  </div><figure><img src="/media/education/ray-outdoors.jpg" alt="${t(l, "Ray 在旅途中", "Ray outdoors on a trip")}" width="1400" height="1400"><figcaption>${t(l, "旅途中。", "On a trip.")}</figcaption></figure></section>
  <section class="about-story wrap"><div><h2>${t(l, "求学与工作", "Education & work")}</h2></div>
    <div class="timeline">
      <article><h3>San Domenico School</h3><p>${t(l, "在这里读高中，毕业时获 Veritas Award。", "I attended high school here and received the Veritas Award at graduation.")}</p></article>
      <article><h3>UC San Diego</h3><p>${t(l, "取得机械工程和数学–计算机科学双学士学位，以优等成绩毕业。", "I graduated cum laude with bachelor’s degrees in mechanical engineering and mathematics–computer science.")}</p></article>
      <article><h3>ZipRecruiter</h3><p>${t(l, "作为高级软件工程师，我参与了推荐检索和用户认证系统的开发。", "As a senior software engineer, I worked on recommendation retrieval and authentication.")}</p><a class="text-link" href="${local(l, "work.html")}">${t(l, "工程经历与项目", "Engineering projects")} →</a></article>
    </div>
  </section>
  <section class="about-outside wrap"><h2>${t(l, "工作之外", "Outside work")}</h2><div>
    <p>${t(l, "我以「秦剑」署名写诗、作画。", "I write poetry and make art under the name Jian Qin.")} <a class="text-link" href="${local(l, "art.html")}">${t(l,"诗与画","Poetry & art")} →</a></p>
    <details class="earlier-interests"><summary>${t(l,"早期兴趣笔记","Earlier interests")}</summary>
      <p id="personal-ai">${t(l, "我曾探索个人 AI 如何帮助人回看自己的文字与选择。", "I explored how personal AI might help someone revisit their writing and the choices they made.")}</p>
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
    shell(l, path, page, title, description, body, article, artwork),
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
      "自动驾驶、Life Garden、Enterprise OS 与 Pulse，以及已放弃的 Anvil Sim：具体工作、工程取舍和已记录的验证范围。",
      "Selected engineering work: autonomous driving, Life Garden, Enterprise OS, and Pulse — plus Anvil Sim, now abandoned.",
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
      "Ray Qin 的投资管理、软件工程和求学经历，以及署名秦剑的诗画作品。",
      "Ray Qin’s work in investment management and engineering, and the poetry and art he signs as Jian Qin.",
    ),
    about(l),
  );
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

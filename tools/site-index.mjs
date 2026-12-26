import { archivePath, topics } from "./outlook.mjs";
import { housingMeta, notePath } from "./housing-note.mjs";

export function siteIndex(l, { articles, projects, artworks, fireInterview, personalAgents }, { esc, t, local }) {
  const other = l === "zh" ? "en" : "zh";
  const essayTitle = (a, lang) => lang === "zh" ? a.translations?.zh?.title || a.title : a.title;
  const interview = t(l, "FIRE 中文访谈", "FIRE · A conversation in Mandarin");
  const groups = [
    {
      title: t(l, "RQS 研究", "RQS research"), path: archivePath,
      entries: [
        [archivePath + "#method", t(l, "我怎样找错误的价格", "How I look for a wrong price"), t(l, "四个问题，和到目前为止的检验结果", "Four questions, and what the tests show so far"), ["RQS valuation mispricing market track record 估值 错误定价 市场 检验"]],
        ...topics.map(topic => [
          archivePath + "#" + topic.id, topic[l].headline, topic[l].question,
          [topic[l].name, topic[l].homeReading, topic[other].name, topic[other].question, topic[other].homeReading],
        ]),
        [notePath, housingMeta(l).title, t(l, "美国住房资料札记 · 美国人口普查局 ACS B25007", "US housing field note · Census ACS B25007"),
          [housingMeta(other).title, "租房 首购 renter homebuyer"]],
      ],
    },
    {
      title: t(l, "文章与访谈", "Essays & interviews"), path: "writing.html",
      entries: [
        ["writing.html#fire-interview", fireInterview.title[l], interview,
          [fireInterview.title[other], "financial independence early retirement 财务独立 提前退休"]],
        ...articles.map(a => ["writing/" + a.slug + ".html", essayTitle(a, l), a.summary[l], [essayTitle(a, other), a.summary[other]]]),
      ],
    },
    {
      title: t(l, "工程经历与项目", "Engineering projects"), path: "work.html",
      entries: [
        ["work.html#rqs", "RQS", t(l, "我自己使用的 Mac 研究系统", "The Mac research system I use to invest"), ["research system Mac valuation 研究系统 估值 投资"]],
        ["work.html#taoyuan-mandarin", "Taoyuan Mandarin", t(l, "写给英语母语者的中文课 · 研发中", "A Mandarin course for English speakers · In development"), ["世外桃源 中文 汉语 学习 learn Chinese Mandarin iPhone"]],
        ...["ziprecruiter","autonomous-vehicle","prism-duo","lens-duo","life-garden","pulse","enterprise-os"].map(id => {
          if (id === "ziprecruiter") return ["work.html#ziprecruiter", "ZipRecruiter", t(l, "高级软件工程师 · 登录、推荐与 AI 开发", "Senior Software Engineer · Sign-in, recommendations & AI"),
            ["职业经历 高级软件工程师 认证 推荐 检索 求职 authentication recommendation retrieval Cursor React Next.js gRPC Go senior software engineer"]];
          const p = projects.find(project => project.id === id);
          const label = id === "autonomous-vehicle" ? t(l,"自动驾驶小车","Autonomous vehicle") : id === "pulse" ? t(l,"从 Pulse 到 RQS","Pulse to RQS") : p.name;
          return ["work.html#" + id, label, p.title[l], [p.name, p.title[other], p.summary[l], p.summary[other], p.eyebrow[l], p.eyebrow[other], ...p.skills]];
        }),
        ["work.html#contact", t(l, "和我合作", "Work with me"), t(l, "个人 AI 助手、软硬件和数据可视化", "Personal AI agents, hardware and data visualization"), ["consulting consultant collaboration visualization personal agents hardware Telegram 咨询 合作 数据可视化 联系 个人助手"]],
      ],
    },
    {
      title: t(l, "秦剑的诗与画", "Poetry & art by Jian Qin"), path: "art.html",
      entries: artworks.map(a => ["art/" + a.slug + ".html", a.title[l], a.sourceTitle[l] + " · " + a.author[l],
        [a.title[other], a.author[other], a.sourceTitle[other], a.theme[l], a.theme[other], ...a.poemLines, ...a.translationLines]]),
    },
    {
      title: t(l, "关于我", "About Ray"), path: "about.html",
      entries: [
        ["about.html", "Ray Qin · 秦剑", t(l, "投资研究、教育与工程经历", "Investment research, education and engineering"),
          ["hedge fund manager RQS 对冲基金经理 北京 UC San Diego San Domenico"]],
        ["about.html#mission", t(l, "我为什么做这些事", "Why I do this"), t(l,"选择自己生活的自由","The freedom to choose how to live"), ["mission freedom 自由 使命 初衷"]],
        ["about.html#consulting", t(l, "喝杯咖啡与一对一咨询", "Coffee chats & consulting"), t(l, "免费交流、合作实验与付费咨询", "Free coffee chats, a joint experiment and paid consulting"), ["coffee chat consulting rate pricing fee contact Telegram engineering review design decision career 咖啡 聊天 咨询 收费 价格 费用 合作 联系 工程 系统设计 职业选择"]],
        ["about.html#personal-ai", personalAgents[l], t(l, "我对不同人的个人 AI 助手协作的兴趣", "My interest in cooperation between people’s personal AI agents"),
          [personalAgents[other], "personal AI agent collaboration cooperation 个人 AI 智能体 助手 协作 合作"]],
      ],
    },
  ];

  return `<div class="site-index wrap"><header class="index-heading">
    <h1>${t(l, "站内查找", "Site index")}</h1>
    <form id="index-search" role="search" hidden><label for="site-query">${t(l, "搜索标题、主题或诗句", "Search by title, topic, or a line of poetry")}</label>
      <div class="index-input"><input type="search" id="site-query" name="q" autocomplete="off" enterkeyhint="search" aria-controls="index-results">
        <button type="reset" hidden>${t(l, "清除", "Clear")}</button></div>
      <p id="index-status" role="status" aria-live="polite"></p>
    </form></header><div id="index-results">
    ${groups.map(group => `<section class="index-group"><h2><a href="${local(l, group.path)}">${esc(group.title)}</a></h2><ul>
      ${group.entries.map(([path, title, description, aliases]) => `<li data-terms="${esc(aliases.join(" "))}"><a href="${local(l, path)}">${esc(title)}</a><p>${esc(description)}</p></li>`).join("")}
    </ul></section>`).join("")}</div></div>`;
}

// Editorial copy and sources for the public research archive.
export const archivePath = "outlook.html";
export const notePath = "outlook/2026-11-18-household-formation.html";
export const issueDate = "2026-11-18";

const livingSource = "https://www.census.gov/newsroom/press-releases/2025/families-and-living-arrangements.html";
const tenureSource = "https://api.census.gov/data/2024/acs/acs1/groups/B25007.html";
const email = "mailto:qinjianxyz@gmail.com?subject=RQS%20household%20formation%20note";
const parentHomeEstimates = [
  { group: "18–24", share: 58 },
  { group: "25–34", share: 16 },
];

const labels = {
  en: {
    title: "Global Economic Outlook",
    intro: "I follow what changes for a household when the cost of borrowing, working, retiring or keeping the lights on shifts.",
    notes: "Research notes",
    topic: "U.S. housing",
    date: "18 November 2026",
    note: "How long from leaving home to buying a first home?",
    summary: "Two Census surveys tell us where young adults live and which households rent. Measuring the wait to buy takes a different kind of evidence.",
    read: "Read the note",
    back: "All research notes",
    chartTitle: "Living in a parent’s home",
    chartContext: "United States · 2025",
    age: group => `Ages ${group}`,
    chartSource: "U.S. Census Bureau · CPS ASEC",
    chartUnit: "Share of each age group",
    firstHeading: "What the two percentages measure",
    first: "Each bar counts people in a different age group in 2025. The gap tells us how living arrangements differed that year. To learn when people moved out, we would need to follow them over time.",
    firstDetail: "Survey and source",
    firstMethod: "The estimates come from the Annual Social and Economic Supplement to the U.S. Current Population Survey. The denominator for each percentage is everyone in that age group.",
    source1: "U.S. Census Bureau · Release of 2 December 2025",
    secondHeading: "When two renters count as one",
    second: "The 2024 American Community Survey counts occupied homes by the age of the designated householder. Two partners sharing a rental count as one renter-occupied home. Either partner could have moved out of a parental home.",
    secondDetail: "Rental share, headship and their denominators",
    rentalMethod: "For homes with a householder aged 25–34, divide renter-occupied units (B25007_014E) by the sum of those units and owner-occupied units (B25007_004E). This gives the renter share of occupied homes in that group.",
    headshipMethod: "Headship asks a different question. Divide the number of designated householders aged 25–34 by the population of that age, stating whether the population includes people in group quarters. A partner or roommate can leave home without becoming the householder. Marriage and childbirth each need their own event histories.",
    source2: "U.S. Census Bureau · 2024 ACS one-year table B25007",
    testHeading: "What would settle the question?",
    test: "Follow a comparable group from leaving a parental home through a first rental and a first purchase. Keep people who are still renting in the analysis. Check whether changes in age mix or moves back home explain an apparent shift.",
    outcomes: [
      ["Stable household starts, longer wait to buy", "Evidence against the idea that fewer households are forming."],
      ["Fewer household starts, stable time renting", "Evidence against the idea that a longer rental spell explains the change."],
    ],
    verdict: "Neither survey follows that sequence. The length of the wait remains open.",
    feedback: "If you trade or invest and you’re watching the housing market, I’d like to hear what you’re seeing.",
    write: "Email Ray",
    revision: "Initial version. Figures refer to the releases cited above.",
    revisionLabel: "Revision",
  },
  zh: {
    title: "全球经济展望",
    intro: "政府借钱、年轻人安家、老人看病、货车加油，成本变化最后落到谁身上？我从家庭的日常账目追踪这些问题。",
    notes: "研究札记",
    topic: "美国住房",
    date: "2026 年 11 月 18 日",
    note: "离开父母家，到买下第一套房，中间隔了多久？",
    summary: "两项美国人口调查能说明年轻人住在哪里、哪些家庭租房。要知道他们等了多久才买房，还需要另一种证据。",
    read: "读这篇札记",
    back: "全部研究札记",
    chartTitle: "与父母同住的年轻人",
    chartContext: "美国 · 2025 年",
    age: group => `${group} 岁`,
    chartSource: "美国人口普查局 · CPS ASEC",
    chartUnit: "占各自年龄组人数的比例",
    firstHeading: "两个百分比各自说明什么",
    first: "图中两组人都在 2025 年接受调查。两个百分比的差距描绘了当年不同年龄段的居住状况。要知道人们是在什么时候搬出去的，还得跟踪同一批人的居住经历。",
    firstDetail: "调查与数据来源",
    firstMethod: "数据来自美国当期人口调查的年度社会与经济补充调查（CPS ASEC）。每个百分比都以各自年龄组的总人数为分母。",
    source1: "美国人口普查局 · 2025 年 12 月 2 日发布",
    secondHeading: "两个人租房，为什么只算一户？",
    second: "2024 年美国社区调查看的是有人居住的住房，按登记户主的年龄分组。一对伴侣合租一套房，在表里只算一户，两个人都可能有过搬出父母家的经历。",
    secondDetail: "租住比例、户主率与各自的分母",
    rentalMethod: "对户主为 25 至 34 岁的住房，用租住房屋数（B25007_014E）除以租住房屋数与自住房屋数（B25007_004E）之和，即得这组有人居住房屋的租住比例。",
    headshipMethod: "算户主率则要按人头来算。先界定是否纳入集体宿舍等集体居住人口，再用 25 至 34 岁登记户主的人数，除以同口径的同龄总人数。与伴侣或室友同住的人可能已经离开父母家，而登记的户主是另一人。何时结婚、何时生育，也各自需要相应的事件记录。",
    source2: "美国人口普查局 · 2024 年 ACS 单年表 B25007",
    testHeading: "什么证据能回答这个问题？",
    test: "跟踪条件相近的一批人，记录他们搬离父母家、首次租房和首次买房的时间。仍在租房的人也要留在样本里，还要检验年龄构成变化或搬回父母家能否解释观察到的变化。",
    outcomes: [
      ["独立成户的发生率稳定，买房等待时间拉长", "「成户变少」的解释就会减弱。"],
      ["独立成户的发生率下降，租房时长稳定", "「租得更久」的解释就会减弱。"],
    ],
    verdict: "这两项截面调查都没有记录这段历程。等待时间有多长，仍是一个待回答的问题。",
    feedback: "如果你也做交易或投资，正关注住房市场，我很想听听你观察到了什么。",
    write: "给我写信",
    revision: "初版。文中估计采用上述发布版本。",
    revisionLabel: "修订记录",
  },
};

export function outlookCopy(language) {
  return labels[language];
}

function issueStamp(copy) {
  return `<time datetime="${issueDate}">${copy.date}</time>`;
}

function livingChart(copy) {
  return `<figure class="living-chart">
    <figcaption>
      <span class="outlook-meta">${copy.chartContext}</span>
      <strong>${copy.chartTitle}</strong>
      <span class="living-unit">${copy.chartUnit}</span>
    </figcaption>
    <dl class="living-rows">${parentHomeEstimates.map(({ group, share }) => `<div class="living-row">
      <dt>${copy.age(group)}</dt>
      <dd><span class="living-track" aria-hidden="true"><i style="width:${share}%"></i></span><span class="living-value">${share}<small>%</small></span></dd>
    </div>`).join("")}</dl>
    <p class="living-source">${copy.chartSource}</p>
  </figure>`;
}

export function outlookHome(language, local) {
  const copy = labels[language];
  return `<section class="outlook-intro wrap" id="outlook" aria-labelledby="outlook-title">
    <div class="outlook-feature">
      <div class="outlook-feature-copy"><p class="outlook-meta">RQS · ${copy.notes}<span>${issueStamp(copy)}</span></p>
        <h2 id="outlook-title">${copy.note}</h2>
        <a class="outlook-link" href="${local(language, notePath)}">${copy.read}<span aria-hidden="true">→</span></a>
      </div>
      ${livingChart(copy)}
    </div></section>`;
}

export function outlookArchive(language, local) {
  const copy = labels[language];
  return `<header class="outlook-heading wrap"><p class="outlook-meta">RQS / Ray Qin</p>
    <h1>${copy.title}</h1><p class="outlook-deck">${copy.intro}</p></header>
    <section class="outlook-archive wrap" aria-labelledby="notes-title"><h2 id="notes-title">${copy.notes}</h2>
      <article class="outlook-entry"><div class="entry-date">${issueStamp(copy)}</div>
        <div class="entry-copy"><p class="outlook-meta">${copy.topic}</p>
          <h3><a href="${local(language, notePath)}">${copy.note}<span aria-hidden="true"> ↗</span></a></h3>
          <p>${copy.summary}</p>
        </div>
      </article>
    </section>`;
}

export function formationNote(language, local) {
  const copy = labels[language];
  return `<article class="outlook-note wrap">
    <header class="outlook-note-header"><a class="note-back" href="${local(language, archivePath)}">← ${copy.back}</a>
      <div class="note-opening"><div class="note-heading"><p class="outlook-meta">RQS / Ray Qin<span>${issueStamp(copy)}</span></p>
        <h1>${copy.note}</h1><p class="outlook-deck">${copy.summary}</p></div>
        ${livingChart(copy)}
      </div>
    </header>
    <div class="note-body">
      <section class="note-section"><h2>${copy.firstHeading}</h2><div class="note-reading"><p>${copy.first}</p>
        <details class="note-detail"><summary>${copy.firstDetail}</summary><div><p>${copy.firstMethod}</p>
          <a href="${livingSource}">${copy.source1} ↗</a></div></details></div></section>
      <section class="note-section"><h2>${copy.secondHeading}</h2><div class="note-reading"><p>${copy.second}</p>
        <details class="note-detail"><summary>${copy.secondDetail}</summary><div><p>${copy.rentalMethod}</p><p>${copy.headshipMethod}</p>
          <a href="${tenureSource}">${copy.source2} ↗</a></div></details></div></section>
      <section class="note-section" id="evidence"><h2>${copy.testHeading}</h2><div class="note-reading"><p>${copy.test}</p>
        <dl class="note-outcomes">${copy.outcomes.map(([observation, meaning]) => `<div><dt>${observation}</dt><dd>${meaning}</dd></div>`).join("")}</dl>
        <p class="note-verdict">${copy.verdict}</p></div></section>
    </div>
    <footer class="note-footer"><p class="note-revision"><strong>${copy.revisionLabel}</strong> · ${issueStamp(copy)}<br>${copy.revision}</p>
      <div class="note-invitation"><p>${copy.feedback}</p><a class="outlook-link" href="${email}">${copy.write}<span aria-hidden="true">↗</span></a></div>
    </footer></article>`;
}

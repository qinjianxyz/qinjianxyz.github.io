const observations = [
  { year: 2024, released: "2025-09-11", renters: 12011485, owners: 8151235 },
  { year: 2025, released: "2026-10-29", renters: 12210955, owners: 7896773 },
];

export const notePath = "outlook/2026-11-18-household-formation.html";

const fieldGuide = "https://api.census.gov/data/2025/acs/acs1/groups/B25007.html";
const livingSource = "https://www.census.gov/newsroom/press-releases/2025/families-and-living-arrangements.html";
const email = "mailto:qinjianxyz@gmail.com?subject=RQS%20household%20formation%20note";
const formatCount = new Intl.NumberFormat("en-US");
const households = row => row.renters + row.owners;
const percentRenting = row => 100 * row.renters / households(row);
const formatRenterShare = row => percentRenting(row).toFixed(2) + "%";
const difference = (percentRenting(observations[1]) - percentRenting(observations[0])).toFixed(2);

function rawTable(year) {
  return `https://www2.census.gov/programs-surveys/acs/summary_file/${year}/table-based-SF/data/1YRData/acsdt1y${year}-b25007.dat`;
}

export const housingSources = observations.map(row => rawTable(row.year));

const labels = {
  en: {
    title: "How long from leaving home to buying a first home?",
    sampleLabel: "Research note · US housing", sampleScope: "U.S. occupied homes · householder aged 25–34", sampleYear: "Survey year",
    summary: `Among U.S. households headed by someone aged 25–34, the estimated renter share rose by ${difference} percentage points from 2024 to 2025. I would track demand for occupied rentals separately from first-home sales. Measuring the wait to buy requires following people.`,
    back: "All RQS research", published: "Original note", date: "18 November 2026",
    updated: "Added the two-year ACS comparison", checked: "27 November 2026",
    tableHeading: "Two years of U.S. housing data",
    tableIntro: "I start with homes occupied by a householder aged 25–34. A couple sharing a rental contributes one home to the renter count. The age of the designated householder determines which age group it goes into.",
    caption: "U.S. occupied housing units by tenure, householder aged 25–34 · ACS one-year estimates",
    measure: "Measure", rent: "Renter-occupied", own: "Owner-occupied", total: "Total occupied", share: "Renter share",
    sourceLabel: "Original ACS tables", sourceYear: year => `${year} data file`,
    releases: "Census release dates",
    reproduce: "Reproduce the calculation",
    recipe: "Open either text file without an API key. Split the columns on the vertical bar (|). In the U.S. row, GEO_ID = 0100000US, read B25007_E014 for renter-occupied units and B25007_E004 for owner-occupied units. The data dictionary labels the same fields B25007_014E and B25007_004E.",
    formula: "For each year, renter share (%) = 100 × renters ÷ (renters + owners). Subtract the unrounded 2024 share from the unrounded 2025 share, then round the difference to two decimal places. Subtracting the rounded values printed above can change the last digit.",
    uncertainty: "These are survey estimates. The M014 and M004 columns give the margins of error for the counts. I have not tested the statistical significance of the difference between the two shares.",
    definitions: "Census field definitions for B25007",
    scopeHeading: "Whose housing decision changed?",
    evidence: "The estimated renter count rose by 199,470 and the owner count fell by 254,462. Both changes raised the renter share. For someone studying demand, I would track occupied rentals separately from sales to first-time buyers. The two can move in different directions. I have not tested what rents or asset prices already imply.",
    alternative: "The age band itself changes members. A 34-year-old homeowner can turn 35 and leave the count while living in the same house. A shift toward younger householders or toward cities with more renters could also lift the share, even if a comparable renter’s wait to buy stayed the same.",
    cpsHeading: "Leaving a parent’s home is a separate event",
    cps: "The 2025 U.S. Current Population Survey’s Annual Social and Economic Supplement estimates that 58% of 18–24-year-olds and 16% of 25–34-year-olds lived in a parental home. Each percentage uses everyone in its age group as the denominator. A person who moves in with a roommate may never appear as the householder. These snapshots cannot tell us when someone first bought or how long they rented.",
    cpsSource: "U.S. Census Bureau · CPS ASEC release",
    testHeading: "Two measures that could change my reading",
    testIntro: "My working question is whether the shift toward renting persists among comparable households. Over the next two annual survey releases I would follow two measures.",
    indicator1: "Householders per 100 people aged 25–34",
    first: "Use a consistent population in housing units, excluding group quarters, and hold the age and geography mix fixed. This shows how common it is for a person in this group to head a household.",
    indicator2: "The one-year move from renting to owning",
    second: "In longitudinal data, follow the same renters and count who becomes an owner a year later. Keep continuing renters in the denominator and report loss to follow-up. To identify a first purchase, verify the person bought the home and has not previously owned one.",
    falsifier: "If the 2024–25 renter share is flat or falls after holding age and geography constant, I would drop the idea that comparable households shifted toward renting. If renter-to-owner transitions then hold steady while headship declines, I would investigate household formation first.",
    contact: "If you track housing and know a source that follows renters through a first purchase, or spot a problem in my calculation, I’d welcome the reference.",
    write: "Email Ray", period: "Data through survey year 2025",
  },
  zh: {
    title: "离开父母家，到买下第一套房，中间隔了多久？",
    sampleLabel: "研究札记 · 美国住房", sampleScope: "美国有人居住的住房 · 户主 25 至 34 岁", sampleYear: "调查年",
    summary: `2024 到 2025 年，美国户主年龄为 25 至 34 岁的家庭中，租住比例的估计值上升了 ${difference} 个百分点。判断住房需求，我会把实际租住的房屋和首次购房成交分开看。买房究竟等了多久，还要跟踪同一批人。`,
    back: "全部 RQS 研究", published: "初稿", date: "2026 年 11 月 18 日",
    updated: "补入两年 ACS 住房比较", checked: "2026 年 11 月 27 日",
    tableHeading: "美国年轻户主的住房，两年间有哪些变化？",
    tableIntro: "我先看登记户主为 25 至 34 岁的住房。一对伴侣合租一套房，表中只计一套租住房屋。这套房归入哪个年龄组，取决于登记户主的年龄。",
    caption: "美国有人居住的住房，按租住和自有划分 · 户主 25 至 34 岁 · ACS 单年估计，单位为套",
    measure: "项目", rent: "租住", own: "自有", total: "合计", share: "租住比例",
    sourceLabel: "ACS 原表", sourceYear: year => `${year} 年数据文件`,
    releases: "人口普查局公布原表的日期",
    reproduce: "打开原表，复算租住比例",
    recipe: "两份文本文件都可以直接打开，无需 API 密钥。用竖线（|）分列，在 GEO_ID 为 0100000US 的全国行，取 B25007_E014（租住）和 B25007_E004（自有）。字段说明页上这两个变量分别写作 B25007_014E 和 B25007_004E。",
    formula: "每年租住比例（%）= 100 × 租住房屋数 ÷（租住＋自有房屋数）。用未取整的 2025 年比例减去未取整的 2024 年比例，再把差值保留两位小数。直接用上表已取整的比例相减，末位可能相差一位。",
    uncertainty: "这些是抽样估计。M014 和 M004 列分别给出租住与自有户数的误差范围。这里没有对两个比例之差做统计显著性检验。",
    definitions: "美国人口普查局 · B25007 字段说明",
    scopeHeading: "这些变化来自谁的住房选择？",
    evidence: "按估计值，租住房屋多了 199,470 套，自有房屋少了 254,462 套，两项变化都推高了租住比例。判断住房需求时，我会分开跟踪已经住进人的出租房，以及首次购房者的成交量。这两个数可以朝不同方向走。我还没有检验当前租金或资产价格已经计入了哪种预期。",
    alternative: "每年的年龄组都会换人。一位 34 岁的业主过完生日，房子没换，就退出了这个统计范围。如果组内较年轻的户主变多，或户主更多集中到租房普遍的城市，即使条件相近的租客买房没有等得更久，整体租住比例也会上升。",
    cpsHeading: "搬出父母家，是另一件事",
    cps: "2025 年美国当期人口调查（CPS ASEC）估计，18 至 24 岁人群中有 58% 住在父母家，25 至 34 岁人群中为 16%。两个百分比各以该年龄段的全体人口为分母。有人搬出去和室友合租，登记户主可能一直是别人。无论这组截面数字还是上面的 ACS 表，都没有记录这个人的首次购房日期或租房时长。",
    cpsSource: "美国人口普查局 · CPS ASEC 公告",
    testHeading: "我接下来会核对的两个指标",
    testIntro: "我想检验的是，在条件相近的家庭中，租住比例是否持续上升。接下来两个年度调查发布周期，我会看两项指标。",
    indicator1: "每百名 25 至 34 岁居民中，有多少人是户主",
    first: "分母统一用住在普通住房中的同龄人，排除集体宿舍等集体居住人口，并固定年龄与地区构成。这样能看出这个年龄段的人自己当户主有多常见。",
    indicator2: "一年后，从租房变为自己拥有住房的比例",
    second: "用纵向数据跟踪同一批租客，统计一年后成为业主的比例。把仍租房的人保留在分母里，另报失访情况。要识别首次购房，还要核实房子由本人购买，且此前没有拥有过住房。",
    falsifier: "如果固定年龄和地区构成后，2024 至 2025 年的租住比例持平或下降，我会收回「条件相近的家庭转向租住」这一解释。若之后租客一年内成为业主的比例保持稳定，而户主率下降，我会优先研究独立成户。",
    contact: "如果你在跟踪住房市场，知道哪份资料能一路追踪租客到首次购房，或发现计算有误，欢迎把出处发给我。",
    write: "给我写信", period: "数据截至 2025 调查年",
  },
};

export function housingMeta(lang) {
  const { title, summary } = labels[lang];
  return { title, summary };
}

export function housingSample(lang, local) {
  const t = labels[lang];
  return `<aside class="rqs-sample" aria-labelledby="housing-sample-title">
    <div class="sample-invite"><p class="outlook-meta">${t.sampleLabel}</p>
      <h3 id="housing-sample-title"><a href="${local(lang, notePath)}">${t.title} <span aria-hidden="true">→</span></a></h3></div>
    <table class="sample-table"><caption>${t.sampleScope} · <span class="sample-source">ACS B25007</span></caption>
      <thead><tr><th scope="col">${t.sampleYear}</th><th scope="col">${t.share}</th></tr></thead>
      <tbody>${observations.map(row => `<tr><th scope="row">${row.year}</th><td>${formatRenterShare(row)}</td></tr>`).join("")}</tbody>
    </table></aside>`;
}

function tenureTable(t) {
  const measures = [
    [t.rent, row => formatCount.format(row.renters)],
    [t.own, row => formatCount.format(row.owners)],
    [t.total, row => formatCount.format(households(row))],
    [t.share, formatRenterShare],
  ];
  return `<table class="housing-table"><caption>${t.caption}</caption>
    <thead><tr><th scope="col">${t.measure}</th>${observations.map(row => `<th scope="col">${row.year}</th>`).join("")}</tr></thead>
    <tbody>${measures.map(([label, value]) => `<tr><th scope="row">${label}</th>${observations.map(row => `<td>${value(row)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table>`;
}

export function housingNote(lang, local) {
  const t = labels[lang];
  return `<article class="outlook-note wrap">
    <header class="outlook-note-header"><a class="note-back" href="${local(lang, "outlook.html")}">← ${t.back}</a>
      <div class="note-opening"><div class="note-heading"><p class="outlook-meta">RQS / Ray Qin</p><h1>${t.title}</h1>
        <p class="note-revision">${t.published} <time datetime="2026-11-18">${t.date}</time><br>${t.updated} <time datetime="2026-11-27">${t.checked}</time></p></div>
        <p class="outlook-deck">${t.summary}</p>
      </div></header>
    <div class="note-body">
      <section class="note-section"><h2>${t.tableHeading}</h2><div class="note-reading"><p>${t.tableIntro}</p>
        ${tenureTable(t)}
        <p class="outlook-source">${t.sourceLabel} · ${observations.map(row => `<a class="text-link" href="${rawTable(row.year)}">${t.sourceYear(row.year)} ↗</a>`).join(" · ")}</p>
        <details class="note-detail"><summary>${t.reproduce}</summary><div><p>${t.recipe}</p><p>${t.formula}</p><p>${t.uncertainty}</p>
          <a href="${fieldGuide}">${t.definitions} ↗</a>
          <p>${t.releases} · ${observations.map(row => `<a href="https://www.census.gov/programs-surveys/acs/news/data-releases/${row.year}/release.html">${row.year} (<time datetime="${row.released}">${row.released}</time>) ↗</a>`).join(" · ")}</p></div></details></div></section>
      <section class="note-section" id="scope"><h2>${t.scopeHeading}</h2><div class="note-reading"><p>${t.evidence}</p><p>${t.alternative}</p></div></section>
      <section class="note-section"><h2>${t.cpsHeading}</h2><div class="note-reading"><p>${t.cps}</p>
        <a class="text-link" href="${livingSource}">${t.cpsSource} · <time datetime="2025-12-02">2025-12-02</time> ↗</a></div></section>
      <section class="note-section" id="evidence"><h2>${t.testHeading}</h2><div class="note-reading"><p>${t.testIntro}</p>
        <dl class="note-outcomes"><div><dt>${t.indicator1}</dt><dd>${t.first}</dd></div><div><dt>${t.indicator2}</dt><dd>${t.second}</dd></div></dl>
        <p>${t.falsifier}</p></div></section>
    </div>
    <footer class="note-footer"><p class="note-revision">${t.period}</p><div class="note-invitation"><p>${t.contact}</p>
      <a class="outlook-link" href="${email}">${t.write}<span aria-hidden="true">↗</span></a></div></footer></article>`;
}

import { housingSample, notePath } from "./housing-note.mjs";

export const archivePath = "outlook.html";
export { notePath };

const sources = {
  fed: ["https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-executive-summary.htm", "美联储 · 美国家庭经济状况调查", "Federal Reserve · Household well-being survey"],
  cms: ["https://www.cms.gov/data-research/research/medicare-current-beneficiary-survey", "CMS · Medicare 受益人调查", "CMS · Medicare Current Beneficiary Survey"],
  bis: ["https://www.bis.org/publications/aer-2026/high-public-debt-shifting-financial-markets", "国际清算银行 · 高债务与利率传导", "BIS · High public debt and monetary transmission"],
  eia: ["https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints", "美国能源信息署 · 石油运输要道", "U.S. EIA · Oil transit chokepoints"],
  russia: ["https://www.eia.gov/international/content/analysis/countries_long/Russia/pdf/Russia%20CAB_2025.pdf", "美国能源信息署 · 俄罗斯出口与贸易改道", "U.S. EIA · Russian exports and trade routes"],
  ammonia: ["https://iea.blob.core.windows.net/assets/6ee41bb9-8e81-4b64-8701-2acc064ff6e4/AmmoniaTechnologyRoadmap.pdf#page=29", "国际能源署 · 从原料到氮肥（PDF）", "IEA · From feedstocks to nitrogen fertilizer (PDF)"],
  qwen: ["https://huggingface.co/Qwen/Qwen3-8B", "Qwen · 原始模型卡与开放权重", "Qwen · Model card and released weights"],
  apple: ["https://machinelearning.apple.com/research/exploring-llms-mlx-m5", "Apple · MacBook Pro 本地推理实测", "Apple · Local inference on a MacBook Pro"],
};

export const topics = [
  {
    id: "young-adults", sources: ["fed"],
    en: {
      name: "Young adults", question: "When can a young adult afford to move out?",
      headline: "Buying later can mask strong demand for rentals",
      homeReading: "I separate graduates who stay with parents from those who move out and rent longer. How much of a steady paycheck is left after rent and student loans?",
      view: "I think a poor return on education can delay a first move. If graduates move out but rent for longer, I would expect a different mix of housing demand.",
      chain: "In the US, I put inflation-adjusted starting pay, hours a worker can count on, student loan payments and local rent in one budget. In China, I also ask what kind of job a graduate can get and how much help the family provides. Moving out, continuing to rent and buying a first home each tell me something different about housing demand.",
      indicators: ["Regular hours of take-home pay needed for a month’s rent on an available home of comparable quality, after allowing for student loan payments. I compare people of similar age and education within each area.", "The share of young adults initially living with parents who then form their first independent household. I follow renting duration and the first purchase separately."],
      fact: "The US Federal Reserve asks households about employment, housing and student loans. The accompanying Census note counts homes by the age of their householder.",
      unknown: "A snapshot misses help with a deposit and the sequence of moves. Linking that budget to a particular move or birth requires following people over time. The US figures do not measure outcomes in China.",
      counter: "If regular take-home pay buys more housing for comparable young adults in the same area and more of them consistently form their first household, I would put less weight on this constraint.",
    },
    zh: {
      name: "年轻人", question: "年轻人何时有条件独立生活？",
      headline: "买房更晚，租房需求却可能更强",
      homeReading: "我把毕业后仍与父母同住的人，和已独立成户、只是租得更久的人分开看。靠稳定工时挣来的税后工资，还完学贷、付完房租还剩多少？",
      view: "我认为，第一份工作的收入如果抵不上教育投入，一些年轻人就很难搬出去。已经独立成户、只是租得更久，则意味着住房需求的结构变了。",
      chain: "在美国，我把扣除物价影响的起薪、能稳定排到的工时、学贷月供和当地房租放进同一份预算。在中国，我还看毕业后能找到什么岗位、家里能帮多少。搬出父母家、成户后继续租住、买下第一套房，各自反映不同的住房需求。",
      indicators: ["付过学贷后，同地一套能租到、居住条件相近的房子，一个月房租需要多少常规工时的税后工资。按年龄、学历和地区分别比较。", "原先与父母同住的年轻人中，后来首次独立成户的比例。成户后的租住时长和首购另行跟踪。"],
      fact: "美联储的家庭调查询问就业、住房和学生贷款。随附的住房札记用人口普查局原表，按户主年龄统计住房。",
      unknown: "一次调查很难看清谁帮付了首付、每次搬家是什么时候。判断一笔开支是否推迟搬家或生育，需要跟踪同一批人。中国的情况还要用中国的资料核验。",
      counter: "如果同龄、同地区、条件相近的年轻人用常规工时的税后工资能买到更多住房，首次独立成户的比例也持续上升，我会下调对这项压力的判断。",
    },
  },
  {
    id: "retirement", sources: ["cms"],
    en: {
      name: "Retirement and care", question: "How much care can a retirement income actually buy?",
      headline: "A pension can hold its value while care slips out of reach",
      homeReading: "A covered bed is little help if no one can staff it. I track how long a family waits and how much of its retirement income goes to care.",
      view: "I think a pension can hold its purchasing power on paper while the care a family can actually get becomes harder to find.",
      chain: "I start with pension income, insurance payments, bills paid out of pocket and medical debt. Then I ask who can provide the care locally, whether a bed is available and how many paid hours a relative gives up while waiting. That shows where the bill lands across retirees, families, employers, insurers and government.",
      indicators: ["Time from an assessed need to receiving care of comparable quality, within the same area and at a similar level of need.", "Premiums and health or care bills actually paid by the household as a share of retirement income. I record unpaid debt and relatives’ lost working hours separately."],
      fact: "The US Medicare Current Beneficiary Survey records service use, costs and who paid. A reimbursement rate alone leaves waiting time and unfilled care needs open.",
      unknown: "A paid claim says little about the appointment a family gave up on. I need local service records and family time-use evidence to see that part of the burden.",
      counter: "If both the wait for comparable care and the family’s out-of-pocket burden fall, I would count that as better access, even if total medical spending rises.",
    },
    zh: {
      name: "退休与照护", question: "退休收入能换来多少真正可获得的照护？",
      headline: "养老金保值了，照护却可能更难找",
      homeReading: "医保能报销，床位却可能因为缺人手而空着。我追踪老人等多久、家庭自付费用占退休收入多少，也看子女为此少上了多少班。",
      view: "我担心，养老金的购买力在账面上保住了，家里需要的照护却更难找。",
      chain: "我先查退休收入、医保支付、实际自付和医疗债务。再问当地有没有护理人员、床位何时能排上、等候期间家人要少上多少班。这样才看得清老人、子女、雇主、保险人和财政各自付出了什么。",
      indicators: ["同地区、病情和照护需求相近的老人，从确认需要照护到实际获得同等质量服务，要等多久。", "家庭实付的保费、医疗和照护费用占退休收入多少。未偿医疗债务和家人放弃的工作时间分别记录。"],
      fact: "美国 Medicare 受益人调查分别记录服务使用、费用和付款方。单看报销比例，仍不知道要等多久、多少需求落空。",
      unknown: "一笔报销记录看不到一家人放弃了哪次预约。这部分负担需要当地服务记录和家庭时间调查来核对。",
      counter: "如果同等质量照护的等候时间和家庭自付负担一起下降，即使医疗总支出上升，我也会认可照护变得更容易获得。",
    },
  },
  {
    id: "sovereign-debt", sources: ["bis"],
    en: {
      name: "Sovereign debt", question: "Who gets the extra interest a government pays?",
      headline: "Bond income can soften the squeeze of higher rates",
      homeReading: "As old debt rolls over, governments may pay more interest. How much do domestic bondholders spend, and how much do taxes, budget cuts and tighter credit take back?",
      view: "I think the interest income some bondholders receive can cushion part of the spending squeeze from higher rates.",
      chain: "An existing fixed-rate bond can lose value when yields rise. Extra cash reaches holders as cheap government debt matures and is refinanced at higher rates. I compare maturities, domestic and foreign creditors, and how the US, China, European issuers and Japan fund the bill. A household spending its interest has a different effect from a foreign holder saving it.",
      indicators: ["The extra annual interest on debt already refinanced, relative to recurring government revenue, with the remaining maturity schedule alongside it.", "How much additional consumption domestic interest recipients show relative to comparable households. I track savings, asset purchases and payments abroad separately."],
      fact: "The BIS distinguishes bond valuation losses from interest income that changes as debt rolls over. I keep government interest payments, central bank bond purchases and changes in the money supply in separate accounts.",
      unknown: "A government interest bill does not reveal how the recipients spent it. I need evidence on taxes, spending cuts and private credit before drawing an inflation conclusion.",
      counter: "If most extra interest stays in savings, or taxes, spending cuts and tighter credit offset the extra spending, I would lower my estimate of this channel’s contribution to inflation.",
    },
    zh: {
      name: "主权债务", question: "政府多付的利息去了哪里？",
      headline: "加息也可能让一部分家庭有更多钱可花",
      homeReading: "低息国债到期后，政府以更高利率续借。国内持债人把新增利息花出去多少？增税、削支和信贷收缩又抵消了多少？",
      view: "我认为，高利率压低借款人的开支时，部分持债者多收到的利息，也可能托住一部分需求。",
      chain: "收益率上升时，存量固定利率债券可能先跌价。等低息旧债到期、以高息续借，持债者才陆续收到更多现金。我比较美国、中国、欧洲各发行国和日本的到期安排、国内外债权人和财政筹资方式。本国家庭把利息花掉，与海外持有人把它存起来，影响不同。",
      indicators: ["已完成再融资的旧债每年新增多少利息，占经常财政收入多少，同时看剩余债务何时到期。", "国内收息群体相对可比家庭新增了多少消费。储蓄、买资产和流向海外的利息分别记录。"],
      fact: "国际清算银行把债券估值损失和债务逐步再融资带来的利息收入分开分析。我也将财政付息、央行购债和货币供应变化分开核算。",
      unknown: "财政付息总额看不出谁把钱花了。判断物价影响之前，还需要增税、削支和私人信贷的证据。",
      counter: "如果新增利息主要留在储蓄里，或增加的开支被加税、削支和信贷收缩抵消，我会调低对持债者利息收入渠道推高通胀的估计。",
    },
  },
  {
    id: "energy", sources: ["russia", "eia", "ammonia"],
    en: {
      name: "Energy and food", question: "When does an energy shock reach the dinner table?",
      headline: "Energy can cost more without a shortage on the farm",
      homeReading: "I track Russian exports and shipments through Hormuz. Will local diesel and fertilizer stocks last until the next cargo arrives?",
      view: "I take the risk to food supply more seriously when deliveries fall short and inventories run down before a replacement can arrive.",
      chain: "For Russia, I check whether sanctions have cut production or sent the same cargo to a different buyer. For Iran, I separate domestic production from the freight and insurance costs of crossing Hormuz. I follow crude through refining to diesel and freight, and natural gas through ammonia and nitrogen fertilizer to farm costs and food supply.",
      indicators: ["Physical quantities delivered on time to the affected destination, including rerouted shipments and substitutes, for the same product and period.", "Days of usable inventory at the local rate of consumption, compared with the lead time for a replacement shipment."],
      fact: "The EIA documents export routes and shipping chokepoints. The IEA describes how gas supplies feedstock and energy for ammonia, which is used to make nitrogen fertilizer.",
      unknown: "A price quoted today can include insurance against a disruption that never happens. I still need local volumes and buyers’ costs to see what a farm or food shopper absorbs.",
      counter: "If rerouted cargo, inventories and replacement supplies keep deliveries on schedule, I would narrow the shortage claim to the places that actually ran short.",
    },
    zh: {
      name: "能源与食物", question: "能源冲击何时会走到餐桌？",
      headline: "运输变贵了，农户却未必会缺货",
      homeReading: "我追踪俄罗斯出口和霍尔木兹海峡的航运。判断农户会不会缺柴油或化肥，我把当地库存能撑的天数和替代货物到港所需的时间放在一起比。",
      view: "当到货量不足、当地库存又撑不到替代货源抵达时，我才会更担心粮食供应。",
      chain: "看俄罗斯，我先查制裁之后是实际减产，还是同一批货换了买家。看伊朗，我把本国产量和穿越霍尔木兹海峡的运费、保险费分开。原油沿炼化、柴油和货运追，天然气沿合成氨、氮肥、农户成本和粮食供给追。",
      indicators: ["同一产品、同一期间，受影响地区按时收到了多少实物，包括改道和替代货源。", "按当地消耗速度，可用库存能撑多少天，与下一批替代货物的到港时间相比是否够用。"],
      fact: "美国能源信息署记录了出口路线和海运要道。国际能源署说明了天然气如何为合成氨提供原料和能源，氨又用于制造氮肥。",
      unknown: "今天的报价里可能包含对未来中断的担心。农户和消费者最后多付了多少，还要查当地物量和采购成本。",
      counter: "如果绕行、库存和替代供应保住了按时交货，我会把短缺判断收窄到真正断供的地区。",
    },
  },
  {
    id: "ai", sources: ["apple", "qwen"],
    en: {
      name: "AI and capital", question: "Who keeps the value AI creates?",
      headline: "AI can cut costs while a data center fails to pay for itself",
      homeReading: "If a laptop can do the same job for less, will new cloud demand offset falling prices? I track the cash left after power bills and equipment replacement.",
      view: "I expect AI to make many digital tasks cheaper. I worry that some of today’s data centers will struggle to earn back their cost as prices fall.",
      chain: "When the same task gets cheaper, I ask whether workers earn more per hour, firms keep the saving or customers pay less. I compare cloud inference with local inference on Apple silicon, including open-source projects and open-weight models from China and elsewhere. Quality, latency and privacy have to match. I compare growth in paid use with the fall in price per task, then trace who financed the equipment and who collected the cash.",
      indicators: ["The full cost per acceptable result on a matched task, including labor and compute. I follow the saving into wages, margins or the customer’s price.", "Cash collected from independent customers after operating costs, including power, and hardware replacement, relative to capital invested. Utilization and changes in paid volume help explain that return."],
      fact: "Apple has demonstrated local inference on a MacBook Pro. Qwen publishes model weights. These sources establish that a particular task can run locally. They leave the cost and quality of a buyer’s actual workload to be tested.",
      unknown: "A benchmark cannot tell me how much production work will move off the cloud or who will keep the savings. Cheaper digital tasks alone do not establish economy-wide deflation.",
      counter: "If paid demand and cash returns after hardware replacement consistently keep pace with new capacity, I would be less concerned about overinvestment in that infrastructure.",
    },
    zh: {
      name: "AI 与资本", question: "AI 创造的价值会留给谁？",
      headline: "AI 能替用户省钱，机房却未必能回本",
      homeReading: "同样的任务，笔记本上的开放权重模型也许能做得更便宜。我关心的是，云端新增的付费需求能否抵消降价，扣掉电费和设备更新后，扩建还值不值。",
      view: "我看好 AI 技术，也担心投资者为今天建设的部分基础设施付得太多。",
      chain: "同样的任务变便宜后，我想知道劳动者每小时挣得更多了，企业留下了利润，还是消费者买得更便宜。我把中国和全球的开源项目、开放权重模型放到实际任务里，在同等质量、延迟和隐私要求下比较云端与 Apple 芯片上的本地推理。我看付费使用量的增长能否抵消单价下跌，再追问谁出钱买设备、谁收到了客户实付的现金。",
      indicators: ["同样的任务每完成一个合格结果需要的完整成本，包括人工和算力。再跟踪节省的成本去了工资、利润还是终端价格。", "独立客户实付的现金，扣除含电费在内的运营成本和硬件更新开支后，相对投入资本能留下多少。结合利用率和付费用量理解这项回报。"],
      fact: "Apple 在 MacBook Pro 上演示过本地推理，Qwen 公开了模型权重。这说明特定任务可以在本地运行，真实工作负载的质量与成本还要实测。",
      unknown: "模型跑分看不出多少生产任务会迁离云端，也看不出谁能留下节省的钱。部分数字任务降本，还不足以推断总体通缩。",
      counter: "如果付费需求和扣除硬件更新后的现金回报持续赶上扩产，我会减轻对这部分基础设施过度投资的担忧。",
    },
  },
];

const labels = {
  en: {
    series: "RQS / Global Economic Outlook", title: "Five theses I’m testing",
    intro: "My working views on housing, retirement, government debt, energy and AI, with primary sources and the evidence that would change my mind.",
    homeIntro: "When I look at an investment, I ask who pays, who keeps the cash, and how much of that outcome the price already assumes.",
    enter: "Read the full outlook", housing: "Read the US housing note",
    mechanism: "How I trace it", indicators: "Two things I track", fact: "What the evidence establishes", unknown: "What I still need to know", counter: "What would change my mind", sources: "Primary sources",
    asof: "27 November 2026", archive: "Five research theses",
    horizon: "I look 5–10 years ahead. Each thesis has a test that could change my view in the next 6–18 months.",
  },
  zh: {
    series: "RQS / 全球经济展望", title: "我在检验的五个判断",
    intro: "我对住房、退休、主权债务、能源与 AI 的判断，各自有哪些一手依据，什么新证据会让我改判。",
    homeIntro: "看一笔投资，我先问谁付了钱、谁留下现金，再看价格已经反映了多少预期。",
    enter: "读完整研究展望", housing: "读美国住房札记",
    mechanism: "我怎么追", indicators: "我跟踪的两个指标", fact: "已有证据", unknown: "我还缺什么证据", counter: "什么会让我改判", sources: "一手资料",
    asof: "2026 年 11 月 27 日", archive: "五条研究判断",
    horizon: "我看五到十年的变化，也写下未来六到十八个月，哪些证据会让我改判。",
  },
};

const method = {
  en: {
    title: "How I look for a wrong price",
    steps: [
      ["What do people want?", "Most people want enough money to live as they choose, and laws that protect that choice. I start with what a family, a company or a government is trying to do."],
      ["What is it worth?", "I follow who pays, who keeps the cash and for how long. That gives me a range of values. I don’t trust a single number."],
      ["What does the price assume?", "I work out what has to happen for today’s price to make sense, then compare it with my range over the same period."],
      ["Why would the price be wrong?", "A rule, a debt or a short deadline can push people to buy or sell at a bad price. If I can’t name the reason, I assume the market is right."],
    ],
    rule: "A gap counts only when it is wider than my own uncertainty plus costs and tax. Most of the time, it isn’t.",
    record: "What the tests show so far", date: "As of 26 December 2026",
    intro: "RQS has not shown that it can beat the market.",
    results: [
      ["Choosing sectors by past performance", "Beat an equal split by 0.31% a year. The likely range runs from −0.47% to 1.10%, so I can’t tell it from luck."],
      ["Calling the market’s direction each week", "Did worse than using the historical average."],
      ["Forecasting energy inventories", "Did worse than repeating last week’s number. I stopped using it."],
    ],
    note: "This is my own research. It is not investment advice.",
  },
  zh: {
    title: "我怎样找错误的价格",
    steps: [
      ["人们想要什么？", "多数人想有足够的钱，按自己的意愿生活，也需要法律保护这份选择。我先看一个家庭、一家公司或一个政府想做成什么。"],
      ["它值多少？", "我追踪谁付钱、谁留下现金、能持续多久，得出一个估值范围。我不相信单独一个数字。"],
      ["价格假设了什么？", "我倒推今天的价格要成立，未来必须发生什么，再和我的估值范围放在同一段时间里比较。"],
      ["价格为什么会错？", "一条规定、一笔债务或一个太近的期限，都可能逼着人们在不好的价格买卖。说不出原因，我就当市场是对的。"],
    ],
    rule: "差距要大过我自己的误差，再加上成本和税，才算机会。多数时候并没有。",
    record: "到目前为止的检验结果", date: "截至 2026 年 12 月 26 日",
    intro: "RQS 还没有证明自己能胜过市场。",
    results: [
      ["按过去的表现选行业", "每年比平均分配多 0.31%。可能的范围是 −0.47% 到 1.10%，分不清是不是运气。"],
      ["每周判断市场涨跌", "不如直接用历史平均。"],
      ["预测能源库存", "不如照搬上周的数字，已经停用。"],
    ],
    note: "这是我自己的研究，不是投资建议。",
  },
};
function methodSection(lang) {
  const m = method[lang];
  return `<section class="rqs-method wrap" id="method" aria-labelledby="method-title">
      <h2 id="method-title">${m.title}</h2>
      <ol>${m.steps.map(([q,a]) => `<li><h3>${q}</h3><p>${a}</p></li>`).join("")}</ol>
      <p class="method-rule">${m.rule}</p>
    </section>`;
}
function recordSection(lang) {
  const m = method[lang];
  return `<section class="rqs-record wrap" id="record" aria-labelledby="record-title">
      <header><h2 id="record-title">${m.record}</h2><p><time datetime="2026-12-26">${m.date}</time></p></header>
      <div><p class="record-lead">${m.intro}</p>
        <dl>${m.results.map(([q,a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
        <p class="record-note">${m.note}</p></div>
    </section>`;
}

export const outlookCopy = lang => labels[lang];

// Small line drawings identify a topic in the index and again inside the archive.
const marks = [
  '<path d="M3 37h38M6 36V19l10-7 10 7v17M3 20l13-10 13 10m-16 17V26h6v11m5-23V6h12v30M28 10h1m3 0h1m-5 4h1m3 0h1m-3 5h3m-3 5h3m-3 5h3"/>',
  '<path d="M10 5h24M10 39h24M13 5c0 8 0 13 8 17-8 4-8 9-8 17m18-34c0 8 0 13-8 17 8 4 8 9 8 17M14 13h16M15 36l7-5 7 5m-7-10v1"/><path fill="currentColor" stroke="none" d="M17 15h10l-5 5z"/>',
  '<path d="m3 14 19-9 19 9H3Zm2 3h34M4 34h36M2 38h40M8 20v11m4-11v11m6-11v11m8-11v11m6-11v11m4-11v11"/><circle cx="22" cy="10" r="1"/>',
  '<path d="M3 38h38M8 38l7-32h3l7 32M10 30h13L13 19h7l-8 11M9 16h14m-7-1v-4M6 6h16m6 21V14l3-5 3 5v13m-6-10h6m-6 4h6m-8 17v-9h13v9m-9-5h5"/>',
  '<rect x="9" y="9" width="26" height="26" rx="3"/><path d="M14 4v5m8-5v5m8-5v5M14 35v5m8-5v5m8-5v5M4 14h5m-5 8h5m-5 8h5m26-16h5m-5 8h5m-5 8h5"/><path d="M15 15h14v14H15zM20 20h4v4h-4z"/>'
];
const mark = i => `<svg viewBox="0 0 44 44" aria-hidden="true" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${marks[i]}</svg>`;
const topicLabel = (v,i) => `<span class="topic-index"><span>0${i+1}</span>${mark(i)}</span><span class="topic-name">${v.name}</span>`;

export function outlookHome(lang, local) {
  const c = labels[lang];
  const archive = local(lang, archivePath);
  return `<section class="thesis-index-home outlook-intro wrap" id="outlook" aria-labelledby="outlook-title">
    <header class="section-heading">
      <div><p class="eyebrow">${c.series}</p><h2 id="outlook-title">${c.title}</h2></div>
      <a class="text-link" href="${archive}">${c.enter} <span aria-hidden="true">↗</span></a>
    </header>
    <ol class="thesis-home-list">${topics.map((topic,i) => {
      const v = topic[lang];
      return `<li class="thesis-home-entry">
        <p class="thesis-home-topic">${topicLabel(v,i)}</p>
        <h3 class="thesis-home-heading"><a class="thesis-home-link" href="${archive}#${topic.id}"><span class="thesis-home-claim">${v.headline}</span></a></h3>
        <p class="thesis-home-reading">${v.homeReading}</p><span class="read-arrow" aria-hidden="true">↗</span></li>`;
    }).join("")}</ol>
  </section>`;
}
export function outlookArchive(lang, local) {
  const c = labels[lang];
  const zh = lang === "zh";
  const sourceLink = key => {
    const [url, cn, en] = sources[key];
    return `<a href="${url}">${zh ? cn : en} <span aria-hidden="true">↗</span></a>`;
  };
  return `<header class="research-masthead wrap">
    <div><p class="eyebrow">${c.series}</p><h1>${c.title}</h1></div>
    <p class="outlook-deck">${c.homeIntro} ${c.horizon}</p>
    </header>
    ${methodSection(lang)}
    <section class="outlook-archive wrap" aria-label="${c.archive}">
      <div class="research-tools"><time datetime="2026-11-27">${zh?"研究截至 ":"Research as of "}${c.asof}</time>
        <button type="button" data-expand hidden>${zh?"展开全部":"Expand all"}</button>
      </div>
      ${topics.map((topic,i) => {
        const v = topic[lang];
        return `<article class="rqs-thesis" id="${topic.id}"><details class="thesis-detail">
          <summary class="thesis-summary"><h2 class="thesis-title"><span class="thesis-topic">${topicLabel(v,i)}</span><span class="thesis-claim">${v.headline}</span></h2></summary>
          <div class="thesis-content">
            <div class="position">
              <p class="thesis-question">${v.question}</p><p class="thesis-view">${v.view}</p>
              <p class="thesis-chain"><strong>${c.mechanism}</strong>${v.chain}</p>
              <p class="thesis-counter"><strong>${c.counter}</strong>${v.counter}</p>
            </div>
            <div class="evidence">
              <p class="indicator-title">${c.indicators}</p><ol class="thesis-indicators">${v.indicators.map(x => `<li>${x}</li>`).join("")}</ol>
              <p class="thesis-fact"><strong>${c.fact}</strong>${v.fact}</p>
              <p class="thesis-unknown"><strong>${c.unknown}</strong>${v.unknown}</p>
            </div>
            <div class="research-sources"><strong>${c.sources}</strong>${topic.sources.map(sourceLink).join("")}</div>
            <div class="research-actions">
              ${topic.id === "young-adults" ? `<a class="text-link" href="${local(lang,notePath)}">${c.housing} →</a>` : ""}
              <button hidden data-copy-link="#${topic.id}" aria-label="${zh?"复制本条判断链接":"Copy thesis link"} · ${v.name}">${zh?"复制本条链接":"Copy thesis link"}</button>
              <p class="copy-status" role="status"></p>
            </div>
          </div></details></article>`;
      }).join("")}${housingSample(lang, local)}
    </section>
    ${recordSection(lang)}`;
}

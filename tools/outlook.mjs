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

const topics = [
  {
    id: "young-adults", sources: ["fed"],
    en: {
      name: "Young adults", question: "When can a young adult afford to move out?",
      headline: "Rent and student debt can keep working graduates at home",
      homeReading: "For US graduates, I compare regular take-home pay with student loan payments and local rent. When fewer hours of work cover a similar apartment, do more young adults move out? I track that first move separately from a first home purchase.",
      view: "I think the gap between what an education costs and what a first job pays can keep a young worker at home.",
      chain: "In the US, I put inflation-adjusted starting pay, hours a worker can count on, student loan payments and local rent in one budget. In China, I also ask what kind of job a graduate can get and how much help the family provides. Moving out, continuing to rent and buying a first home each tell me something different about housing demand.",
      indicators: ["Regular hours of take-home pay needed for a month’s rent on an available home of comparable quality, after allowing for student loan payments. I compare people of similar age and education within each area.", "The share of young adults initially living with parents who then form their first independent household. I follow renting duration and the first purchase separately."],
      fact: "The US Federal Reserve asks households about employment, housing and student loans. The accompanying Census note counts homes by the age of their householder.",
      unknown: "A snapshot misses help with a deposit and the sequence of moves. Linking that budget to a particular move or birth requires following people over time. The US figures do not measure outcomes in China.",
      counter: "If regular take-home pay buys more housing for comparable young adults in the same area and more of them consistently form their first household, I would put less weight on this constraint.",
    },
    zh: {
      name: "年轻人", question: "年轻人何时有条件独立生活？",
      headline: "房租和学贷可能让有工作的毕业生也搬不出去",
      homeReading: "看美国毕业生，我把稳定工时挣来的税后工资、学贷月供和当地房租放在一起算。如果租下同样的房子需要的工时少了，有没有更多人搬出父母家？我把第一次搬出去和第一次买房分开看。",
      view: "我认为，读书花了多少钱，与第一份工作能挣回多少钱之间的落差，可能让有工作的年轻人也搬不出去。",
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
      headline: "Pensions can keep up with prices while the wait for care grows",
      homeReading: "When care is covered but nobody nearby can take a new patient, a family member may have to give up paid work. I’d call access better if people with similar needs waited less and paid a smaller share of retirement income out of pocket.",
      view: "I think a pension can hold its purchasing power on paper while the care a family can actually get becomes harder to find.",
      chain: "I start with pension income, insurance payments, bills paid out of pocket and medical debt. Then I ask who can provide the care locally, whether a bed is available and how many paid hours a relative gives up while waiting. That shows where the bill lands across retirees, families, employers, insurers and government.",
      indicators: ["Time from an assessed need to receiving care of comparable quality, within the same area and at a similar level of need.", "Premiums and health or care bills actually paid by the household as a share of retirement income. I record unpaid debt and relatives’ lost working hours separately."],
      fact: "The US Medicare Current Beneficiary Survey records service use, costs and who paid. A reimbursement rate alone leaves waiting time and unfilled care needs open.",
      unknown: "A paid claim says little about the appointment a family gave up on. I need local service records and family time-use evidence to see that part of the burden.",
      counter: "If both the wait for comparable care and the family’s out-of-pocket burden fall, I would count that as better access, even if total medical spending rises.",
    },
    zh: {
      name: "退休与照护", question: "退休收入能换来多少真正可获得的照护？",
      headline: "养老金跟得上物价，等照护的时间仍可能变长",
      homeReading: "即使医保能报销，当地找不到护理人员，子女还是可能要请假照顾父母。如果病情相近的老人能更早得到同等照护，家里自付的费用占退休收入的比例也降了，我会认为情况在改善。",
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
      headline: "Bondholders may spend more as higher rates squeeze borrowers",
      homeReading: "When governments refinance cheap debt at higher rates, some bondholders receive more cash. I track what domestic recipients spend. If they save the extra interest, or tax increases and spending cuts offset it, I’d expect little lift to demand.",
      view: "I think the interest income some bondholders receive can cushion part of the spending squeeze from higher rates.",
      chain: "An existing fixed-rate bond can lose value when yields rise. Extra cash reaches holders as cheap government debt matures and is refinanced at higher rates. I compare maturities, domestic and foreign creditors, and how the US, China, European issuers and Japan fund the bill. A household spending its interest has a different effect from a foreign holder saving it.",
      indicators: ["The extra annual interest on debt already refinanced, relative to recurring government revenue, with the remaining maturity schedule alongside it.", "How much additional consumption domestic interest recipients show relative to comparable households. I track savings, asset purchases and payments abroad separately."],
      fact: "The BIS distinguishes bond valuation losses from interest income that changes as debt rolls over. I keep government interest payments, central bank bond purchases and changes in the money supply in separate accounts.",
      unknown: "A government interest bill does not reveal how the recipients spent it. I need evidence on taxes, spending cuts and private credit before drawing an inflation conclusion.",
      counter: "If most extra interest stays in savings, or taxes, spending cuts and tighter credit offset the extra spending, I would lower my estimate of this channel’s contribution to inflation.",
    },
    zh: {
      name: "主权债务", question: "政府多付的利息去了哪里？",
      headline: "持债人多收的利息，可能缓和加息对消费的挤压",
      homeReading: "政府以更高利率续借旧债，有些持债人就会多收利息。我关心这笔钱有多少变成了国内消费。如果收息的人把钱存起来，或者增税和削支抵消了这部分开支，这笔利息对需求的支撑就比我原先估计的小。",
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
      headline: "Costlier fuel and fertilizer can still reach farms on time",
      homeReading: "I follow crude oil into diesel and freight, and natural gas into nitrogen fertilizer. When Russian exports are rerouted or shipping through Hormuz is disrupted, I compare the days of stock left locally with the time until replacement supplies arrive.",
      view: "I take the risk to food supply more seriously when deliveries fall short and inventories run down before a replacement can arrive.",
      chain: "For Russia, I check whether sanctions have cut production or sent the same cargo to a different buyer. For Iran, I separate domestic production from the freight and insurance costs of crossing Hormuz. I follow crude through refining to diesel and freight, and natural gas through ammonia and nitrogen fertilizer to farm costs and food supply.",
      indicators: ["Physical quantities delivered on time to the affected destination, including rerouted shipments and substitutes, for the same product and period.", "Days of usable inventory at the local rate of consumption, compared with the lead time for a replacement shipment."],
      fact: "The EIA documents export routes and shipping chokepoints. The IEA describes how gas supplies feedstock and energy for ammonia, which is used to make nitrogen fertilizer.",
      unknown: "A price quoted today can include insurance against a disruption that never happens. I still need local volumes and buyers’ costs to see what a farm or food shopper absorbs.",
      counter: "If rerouted cargo, inventories and replacement supplies keep deliveries on schedule, I would narrow the shortage claim to the places that actually ran short.",
    },
    zh: {
      name: "能源与食物", question: "能源冲击何时会走到餐桌？",
      headline: "运费涨了，农户要的柴油和氮肥仍可能按时到货",
      homeReading: "我跟踪原油价格如何传到柴油和运费，也看天然气如何影响氮肥成本。俄罗斯出口改道，或霍尔木兹海峡运输受阻时，我会看当地柴油和氮肥的库存各能撑几天，替代货源能不能在用完前送到。",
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
      headline: "AI can cut costs even if a data center never pays for itself",
      homeReading: "I compare the cost and quality of the same task using an open-weight model from China on a Mac and a paid cloud service. I’d worry less about overbuilding if cash returns per dollar invested, after operating costs and hardware replacement, held up as data centers expanded.",
      view: "I believe in AI as a technology. I also think investors may be paying too much for some of the infrastructure being built today.",
      chain: "When the same task gets cheaper, I ask whether workers earn more per hour, firms keep the saving or customers pay less. I compare cloud inference with local inference on Apple silicon, including open-source projects and open-weight models from China and elsewhere. Quality, latency and privacy have to match. I then follow the money from the people financing the equipment to the firms collecting the payments.",
      indicators: ["The full cost per acceptable result on a matched task, including labor and compute. I follow the saving into wages, margins or the customer’s price.", "Cash collected from independent customers after operating costs, including power, and hardware replacement, relative to capital invested. Utilization and changes in paid volume help explain that return."],
      fact: "Apple has demonstrated local inference on a MacBook Pro. Qwen publishes model weights. These sources establish that a particular task can run locally. They leave the cost and quality of a buyer’s actual workload to be tested.",
      unknown: "A benchmark cannot tell me how much production work will move off the cloud or who will keep the savings. Cheaper digital tasks alone do not establish economy-wide deflation.",
      counter: "If paid demand and cash returns after hardware replacement consistently keep pace with new capacity, I would be less concerned about overinvestment in that infrastructure.",
    },
    zh: {
      name: "AI 与资本", question: "AI 创造的价值会留给谁？",
      headline: "AI 可以替用户省钱，数据中心却未必回得了本",
      homeReading: "我把同一个任务交给 Mac 上运行的中国开放权重模型和付费云服务，比较效果与成本。机房扩建后，如果客户实付的钱扣掉运营和设备更新开支，每一元投入资本仍能留下相当的现金回报，我就会减轻对过度投资的担忧。",
      view: "我看好 AI 技术，也担心投资者为今天建设的部分基础设施付得太多。",
      chain: "同样的任务变便宜后，我想知道劳动者每小时挣得更多了，企业留下了利润，还是消费者买得更便宜。我把中国和全球的开源项目、开放权重模型放到实际任务里，在同等质量、延迟和隐私要求下比较云端与 Apple 芯片上的本地推理。再看谁出钱买设备、谁收到了客户实付的现金。",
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
    noteDates: 'First published <time datetime="2026-11-18">18 November 2026</time> · Updated <time datetime="2026-11-27">27 November 2026</time>',
    tracking: "Latest check: among U.S. households headed by someone aged 25–34, the renter share rose from 59.57% in 2024 to 60.73% in 2025 (ACS B25007).",
    asof: "27 November 2026", archive: "Five research theses",
    horizon: "I look 5–10 years ahead. Each thesis has a test that could change my view in the next 6–18 months.",
  },
  zh: {
    series: "RQS / 全球经济展望", title: "我在检验的五个判断",
    intro: "我对住房、退休、主权债务、能源与 AI 的判断，各自有哪些一手依据，什么新证据会让我改判。",
    homeIntro: "看一笔投资，我先问谁付了钱、谁最后留下现金，再问眼前的价格已经算进了多少。",
    enter: "读完整研究展望", housing: "读美国住房札记",
    mechanism: "我怎么追", indicators: "我跟踪的两个指标", fact: "已有证据", unknown: "我还缺什么证据", counter: "什么会让我改判", sources: "一手资料",
    noteDates: '首发 <time datetime="2026-11-18">2026 年 11 月 18 日</time> · 更新 <time datetime="2026-11-27">2026 年 11 月 27 日</time>',
    tracking: "最新核查：25–34 岁户主的美国家庭中，租房比例从 2024 年的 59.57% 升至 2025 年的 60.73%（ACS B25007）。",
    asof: "2026 年 11 月 27 日", archive: "五条研究判断",
    horizon: "我看五到十年的变化，也写下未来六到十八个月，哪些证据会让我改判。",
  },
};

export const outlookCopy = lang => labels[lang];

export function outlookHome(lang, local) {
  const c = labels[lang];
  const archive = local(lang, archivePath);
  return `<section class="thesis-index-home outlook-intro wrap" id="outlook" aria-labelledby="outlook-title">
    <header class="research-heading"><div><p class="outlook-meta">${c.series}</p>
      <h2 id="outlook-title">${c.title}</h2></div><p class="thesis-home-intro">${c.homeIntro}</p>
      <a class="outlook-link" href="${archive}">${c.enter} <span aria-hidden="true">→</span></a></header>
    <ol class="thesis-home-list">${topics.map(topic => {
      const v = topic[lang];
      return `<li class="thesis-home-entry"><p class="thesis-home-topic">${v.name}</p>
        <h3 class="thesis-home-heading"><a class="thesis-home-link" href="${archive}#${topic.id}"><span class="thesis-home-claim">${v.headline}</span></a></h3>
        <p class="thesis-home-reading">${v.homeReading}</p></li>`;
    }).join("")}</ol>
  </section>`;
}

export function outlookArchive(lang, local) {
  const c = labels[lang];
  const sourceLink = key => {
    const [url, zh, en] = sources[key];
    return `<a href="${url}">${lang === "zh" ? zh : en}</a>`;
  };
  return `<header class="research-masthead wrap"><div class="research-heading">
    <p class="outlook-meta">${c.series}</p><time class="research-date" datetime="2026-11-27">${c.asof}</time>
    <h1>${c.title}</h1><p class="outlook-deck">${c.horizon}</p></div></header>
    <section class="outlook-archive wrap" aria-label="${c.archive}">${topics.map(topic => {
      const v = topic[lang];
      return `<article class="rqs-thesis" id="${topic.id}"><details class="thesis-detail">
        <summary class="thesis-summary"><h2 class="thesis-title"><span class="thesis-topic">${v.name}</span> <span class="thesis-claim">${v.headline}</span></h2></summary>
        <div class="thesis-content">
          <p class="thesis-question">${v.question}</p><p class="thesis-view">${v.view}</p>
          <p class="thesis-counter"><strong>${c.counter}</strong>${v.counter}</p>
          <p class="thesis-chain"><strong>${c.mechanism}</strong>${v.chain}</p>
          <p class="indicator-title">${c.indicators}</p><ol class="thesis-indicators">${v.indicators.map(i => `<li>${i}</li>`).join("")}</ol>
          <p class="thesis-fact"><strong>${c.fact}</strong>${v.fact}</p>
          <p class="thesis-unknown"><strong>${c.unknown}</strong>${v.unknown}</p>
          <p class="research-sources"><strong>${c.sources}</strong>${topic.sources.map(sourceLink).join(" · ")}</p>
${topic.id === "young-adults" ? `          <p class="thesis-dates">${c.noteDates}</p>
          <p class="thesis-tracking">${c.tracking}</p>
          <p class="thesis-related"><a href="${local(lang, notePath)}">${c.housing} <span aria-hidden="true">→</span></a></p>` : ""}
        </div></details></article>`;
    }).join("")}${housingSample(lang, local)}</section>`;
}

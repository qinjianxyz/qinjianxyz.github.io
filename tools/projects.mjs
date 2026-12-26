// Project text stays readable without JavaScript. Each view has an address.
const pick = (l, zh, en) => l === "zh" ? zh : en;
const arrow = '<span aria-hidden="true">↗</span>';
const esc = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

function views(label, items) {
  return `<div class="project-views">
    <div class="view-options" aria-label="${label}" hidden>
      ${items.map(({ id, name }) => `<button type="button" id="show-${id}" aria-controls="${id}">${name}</button>`).join("")}
    </div>
    ${items.map(({ id, html }) => `<div class="project-view" id="${id}">${html}</div>`).join("")}
  </div>`;
}

function picture(l, image, width, height, { group, pins = "", fallback, priority = false } = {}) {
  const label = pick(l, "查看大图", "View full image");
  return `<a class="image-button" href="${image.src}" data-image="${image.src}" data-caption="${esc(image.caption[l])}"
      ${group ? `data-gallery="${group}"` : ""} aria-label="${label} · ${esc(image.alt[l])}">
    <img src="${image.src}" alt="${esc(image.alt[l])}" width="${width}" height="${height}"
      ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} ${fallback ? `data-fallback="${fallback}"` : ""}>
    ${pins}<span class="enlarge-label">${label} ${arrow}</span></a>`;
}

function vehicle(l, car) {
  const t = (zh,en) => pick(l,zh,en);
  const markers = car.parts.map((_,i) =>
    `<span class="part-pin" aria-hidden="true"><span data-pin="0${i+1}"></span></span>`
  ).join("");
  const camera = (photo, w, h, opts) => `<figure class="vehicle-photo">
    ${picture(l,photo,w,h,{group:"car",pins:markers,...opts})}
    <figcaption>${esc(photo.caption[l])}</figcaption>
  </figure>`;
  return `<article id="autonomous-vehicle" class="vehicle-case wrap">
    <div class="vehicle-copy">
      <p class="eyebrow">${car.eyebrow[l]}</p>
      <h2>${car.title[l]}</h2>
      <p>${car.summary[l]}</p>
    </div>
    ${views(t("小车照片","Vehicle photos"),[
      { id:"car-side", name:t("车身侧面","Side view"), html:camera(car.image,1400,1050,{priority:true,fallback:"/media/education/autonomous-car-640.jpg"}) },
      { id:"car-hardware", name:t("装配细节","Hardware detail"), html:camera(car.secondImage,1000,977,{}) },
    ])}
    <ol class="car-parts">
      ${car.parts.map(({label,body},i) => `<li><span aria-hidden="true">0${i+1}</span><div>
        <h3>${label[l]}</h3><p>${body[l]}</p></div></li>`).join("")}
    </ol>
  </article>`;
}

function career(l) {
  const t=(zh,en)=>pick(l,zh,en);
  return `<section class="career" id="ziprecruiter">
    <div class="wrap">
      <header><div><p class="eyebrow">${t("高级软件工程师","Senior Software Engineer")}</p><h2>ZipRecruiter</h2></div>
        <p>${t("2023 年 4 月至 2026 年 4 月","April 2023 – April 2026")}</p>
      </header>
      <div class="career-work">
        <div><h3>${t("让求职者回来接着申请","Getting back to an application")}</h3>
          <p>${t("求职者在职位页开始申请，过几天可能从邮件回来。我们把 30 多个注册和登录入口接到同一套系统。我设计了共用的 React 和 Next.js 界面，用 Go 实现验证码和自动登录。我们随后下线了三套旧服务。","A job seeker might start on a listing and return through an email days later. I designed the shared React and Next.js screens and the Go services for one-time codes and automatic sign-in. We unified over 30 sign-up and login paths and retired three older services.")}</p>
        </div>
        <div><h3>${t("让职位和人互相找到","Finding the right match")}</h3>
          <p>${t("同样的工作，换一家公司可能就换了个名字。我把关键词、语义相似度和筛选条件结合起来，给求职者推荐职位，也帮雇主寻找相似的候选人。这套检索用在 Suggested Jobs 和 More Candidates Like This 里。","Two companies can give the same job very different titles. I combined keyword search, embedding similarity and filters to retrieve jobs for candidates and candidates for employers. That work shipped in Suggested Jobs and More Candidates Like This.")}</p>
        </div>
        <div><h3>${t("让 AI 读懂需求的来龙去脉","Giving coding agents context")}</h3>
          <p>${t("需求在工单里，例外情况可能只在讨论里提过。我把 Jira、Slack、Notion 和 GitHub 接入开发流程，让 AI 在写代码和测试前能读到这些上下文。我也写了 AI 使用指南，主持了公司第一场 Cursor 工作坊。","A ticket might describe a change while the team discussion explains the exception. I connected Jira, Slack, Notion and GitHub so agents could use both when planning and testing code. I wrote AI usage guidelines and led the company’s first Cursor workshop.")}</p>
        </div>
      </div>
    </div>
  </section>`;
}

function lensViews(l, p) {
  const t=(zh,en)=>pick(l,zh,en);
  const site=esc(p.links.site[l]);
  const flower=`<figure class="lens-flower">
    <div class="lens-pair">
      <img width="1024" height="712" loading="lazy" src="/media/projects/lens-duo-original.webp" alt="${t("两朵红色蜀葵","Two red hollyhocks")}">
      <img width="1024" height="712" loading="lazy" src="/media/projects/lens-duo-result.webp" alt="${t("近处的一朵变成蓝色，后面的花仍是红色。","Blue petals in front. The other bloom is still red.")}">
      <input type="range" aria-label="${t("拖动查看花瓣的颜色变化","Slide to inspect the petals")}" min="0" max="100" value="58" hidden>
    </div>
    <div class="compare-labels" hidden><span>${t("原片","Original")}</span><span>${t("拖动对比","Slide to compare")}</span><span>${t("本地 AI 实验","Local AI study")}</span></div>
    <figcaption><strong>${t("研发中，商店版不含此功能。","In development. AI editing isn’t included in the App Store purchase.")}</strong>
      ${t("我在 Mac 上点了近处的花，说「把它变蓝」。本地模型找到轮廓，编辑器完成改色。拖动看看后面那朵花。","I picked the front flower on my Mac and typed “Make it blue.” A local model traced the petals. The editor changed their color. Drag across the flower behind it.")}
      <a href="${site}#vision">${t("看选区","See the selection")} ${arrow}</a> · <a href="/media/projects/lens-duo-bloom-credit.txt">iurie.ph · CC0</a>
    </figcaption>
  </figure>`;
  const photos=`<figure class="lens-photos" id="lens-photo-title">
    <div class="lens-pair">
      <img width="451" height="300" loading="lazy" src="/media/projects/chelsea-a.png" alt="${t("金色眼睛的虎斑猫","Tabby cat with golden eyes")}">
      <img width="451" height="300" loading="lazy" src="/media/projects/chelsea-b.png" alt="${t("同一只猫，眼睛改成了蓝色","The same cat with blue irises")}">
      <input type="range" aria-label="${t("拖动对照原片和改图","Slide to compare the original and the edit")}" min="0" max="100" value="50" hidden>
    </div>
    <div class="compare-labels" hidden><span>${t("原片","Original")}</span><span>${t("拖动对比","Slide to compare")}</span><span>${t("实验结果","Lab edit")}</span></div>
    <figcaption>${t("我在单独的 AI 实验里改了眼睛的颜色。对照两张图，胡须也跟着变了吗？","I changed the eye color in a separate AI experiment. Look at the whiskers. Did they change too?")}
      <a href="${site}lab/">${t("查看 AI 实验","AI Lab")} ${arrow}</a> · <a href="/media/projects/lens-duo-credit.txt">Chelsea · CC0</a>
    </figcaption>
  </figure>`;
  const video=`<figure class="lens-study">
    <video controls playsinline muted preload="none" width="1280" height="800" poster="/media/projects/lens-duo-impact.webp"
      aria-label="${t("两段挥杆动画在第 4 秒同时击球，无声","Silent comparison of two swings with both impacts at four seconds")}">
      <source src="/media/projects/lens-duo-compare.mp4" type="video/mp4">
    </video>
    <figcaption>${t("我把两次挥杆对齐到击球那一帧。慢放到第 4 秒，两边球杆同时触球。","I lined up both swings at impact. Pause the slow-motion replay at four seconds to see both clubs meet the ball.")}
      <a href="${site}#try">${t("逐帧查看","Step through the replay")} ${arrow}</a></figcaption>
  </figure>`;
  return views(t("Lens Duo 示例","Lens Duo examples"),[
    { id:"lens-flower", name:t("只改一朵","One flower"), html:flower },
    { id:"lens-photo-example", name:t("检查胡须","Whiskers"), html:photos },
    { id:"lens-example", name:t("同步回放","Sync video"), html:video },
    { id:"lens-detail", name:t("放大细节","Zoom in"), html:`<figure>${picture(l,p.image,1460,1027)}<figcaption>${esc(p.image.caption[l])} <a href="${site}#photos">${t("更多示例","More examples")} ${arrow}</a></figcaption></figure>` },
  ]);
}

// The browser example uses the same simple schema as the downloadable sample.
// The device run in the next tab is separate evidence. Never infer its results here.
function salesExample(l, p) {
  const {sample, next} = p.study;
  const base = sample.reduce((n,row)=>n+row.units,0);
  return `<figure class="prism-demo">
    <div class="prism-sheet" data-sales>
      <div class="sheet-head"><span>${pick(l,"试改销量","Try your own numbers")}</span><code>sales.csv</code></div>
      ${sample.map((row,i)=>`<label class="sheet-row">
        <span class="sheet-key">${esc(row[l])}</span>
        <span aria-hidden="true" class="sheet-track"><span style="width:${row.units/Math.max(...sample.map(r=>r.units))*100}%"></span></span>
        <input type="text" inputmode="numeric" maxlength="6" autocomplete="off" spellcheck="false" required pattern="[0-9]{1,6}" readonly value="${row.units}" data-key="${row.id}" data-next="${next[i]}" aria-describedby="sales-help">
      </label>`).join('')}
      <div class="sheet-sum"><span>${pick(l,"合计件数","Units sold")}</span><output aria-label="${pick(l,"合计件数","Units sold")}" aria-live="polite">${base}</output></div>
      <div class="sheet-delta" id="sales-change" data-delta hidden></div>
      <div class="sheet-actions" hidden>
        <button type="button" data-next-table>${pick(l,"换到下周","Next Friday")}</button>
        <button type="button" data-reset>${pick(l,"重置","Reset")}</button>
        <button type="button" data-save>${pick(l,"保存 CSV","Save CSV")}</button>
      </div>
      <span id="sales-help" hidden>${pick(l,"每行输入 0 到 999999 之间的整数。","Enter a whole number from 0 to 999999 in each row.")}</span>
    </div>
    <figcaption>${pick(l,"这是浏览器里的试算。切到「真机测试」看手机怎么做。","Sample data, calculated in your browser. See Device test for the iPhone results.")} <a href="${esc(p.links.practice[l])}">${pick(l,"下载示例项目","Get the project")} ${arrow}</a></figcaption>
  </figure>`;
}
function prismViews(l, p) {
  const t=(zh,en)=>pick(l,zh,en);
  const study=p.study;
  const device=`<section class="prism-note">
    <p class="eyebrow">${esc(study.label[l])}</p>
    <h3>${esc(study.title[l])}</h3>
    <dl>${study.runs.map(r=>`<div><dt>${esc(r.label[l])}</dt><dd>${r.units}</dd></div>`).join("")}</dl>
    <p>${esc(study.body[l])}</p><small>${esc(study.scope[l])}</small>
    <a class="text-link" href="${esc(p.links.research)}">${t("查看真机记录","Device tests")} ${arrow}</a>
  </section>`;
  const voice=`<section class="prism-note">
    <p class="eyebrow">${t("录音测试 · 2026 年 12 月 13 日","Recorded audio · December 13, 2026")}</p>
    <h3>${t("三种语言，同一杯茶。","One cup of tea in three languages.")}</h3>
    <figure class="prism-stage">
      <video controls playsinline muted preload="none" width="600" height="600" src="/media/projects/crystal.mp4"
        poster="/media/projects/crystal.jpg" aria-label="${t("琥珀色的水晶在涟漪上旋转，蓝金色的火花环绕四周","An amber crystal turns above ripples of light, surrounded by blue and gold sparks")}"></video>
      <figcaption>${t("语音水晶 · 6 秒无声动画，用 App 的图形程序在 Mac 上渲染。","Voice crystal · 6 seconds · Silent Mac render using the app’s graphics.")}</figcaption>
    </figure>
    <blockquote><span lang="zh">茉莉花茶</span> <i aria-hidden="true">→</i> <span lang="en">Jasmine tea</span></blockquote>
    <p>${esc(study.conversation[l])}</p>
    <small>${t("联网的 Duo 在本机处理了三段录音。测试绕过了现场麦克风。","One connected Duo processed the clips locally. The test bypassed the microphone.")}</small>
    <a class="text-link" href="${esc(p.links.conversation)}">${t("语音测试过程","Read the voice test")} ${arrow}</a>
  </section>`;
  return views(t("Prism Duo 示例","Prism Duo examples"),[
    {id:"prism-tally",name:t("试算销量","Try it"),html:salesExample(l,p)},
    {id:"prism-weekly",name:t("真机测试","Device test"),html:device},
    {id:"prism-voice",name:t("语音","Voice"),html:voice},
    {id:"prism-screen",name:t("工作区","Workspace"),html:`<figure class="prism-example">${picture(l,p.image,2852,2006)}<figcaption>${esc(p.image.caption[l])}</figcaption></figure>`},
  ]);
}

function modelComparison(l,p) {
  const t=(zh,en)=>pick(l,zh,en);
  return `<section class="prism-model">
    <h3>${t("手机里的 AI 有多聪明？","How capable is the AI?")}</h3>
    <p>${esc(p.dispatch[l])}</p>
    <div class="product-links"><a class="text-link" href="${esc(p.links.dispatch)}">${t("找出要重印的四张标签（英文）","Find the four labels to reprint")} ${arrow}</a></div>
    <h3>${t("小模型和大模型怎么比？","How do the models compare?")}</h3>
    <p>${esc(p.study.comparison[l])}</p>
    <table>
      <caption>${t("原版模型公开成绩","Published model scores")}</caption>
      <thead><tr><th scope="col">${t("测试","Task")}</th><th scope="col">Qwen3.5-4B</th><th scope="col">GPT-OSS-20B</th></tr></thead>
      <tbody>${p.study.scores.map(row=>`<tr><th scope="row">${esc(row[l])}<span>${esc(row.suite)}</span></th><td>${row.base}</td><td>${row.reference}</td></tr>`).join("")}</tbody>
    </table>
    <div class="product-links"><a class="text-link" href="${esc(p.links.publisher)}">${t("原版模型数据","Published scores")} ${arrow}</a>
       <a class="text-link" href="${esc(p.links.ability)}">${t("手机实测","Phone results")} ${arrow}</a></div>
  </section>`;
}

function priceFilm(l, p) {
  const t=(zh,en)=>pick(l,zh,en);
  const tracks=[["en","English"],["zh-Hans","简体中文"],["es","Español"]];
  return `<details class="prism-story" id="prism-prices">
    <summary><span>${t("单价改一分，结果会变多少？","What changes when a price drops by 1¢?")}</span><span aria-hidden="true">${t("75 秒","75s")}</span></summary>
    <figure>
      <video controls playsinline preload="none" width="1920" height="1080" poster="/media/projects/prism-prices.jpg"
        aria-label="${t("Prism Duo 1.1 开发预览，调整单价后复用 Python 程序","Prism Duo 1.1 preview. Change a price and reuse a Python script.")}"
        aria-describedby="price-film-caption" src="/media/projects/prism-prices.mp4">
        ${tracks.map(([lang,label])=>`<track kind="captions" srclang="${lang}" label="${label}" src="/media/projects/prism-prices.${lang}.vtt"${lang===t("zh-Hans","en")?" default":""}>`).join("")}
      </video>
      <figcaption id="price-film-caption">${t("1.1 开发预览。iPhone 17 模拟器连续录屏，自动点击，模型在 Mac 本地运行。标题和音乐为后期添加。","1.1 development preview. Continuous iPhone 17 simulator recording with automated taps and a local model on my Mac. Titles and music added.")}</figcaption>
    </figure>
    <p>${t("两张版画，单价各减一分。总额从 15.27 变成 15.25。撤销这次调整，换一组订单，同一个程序算出 16.95。你能在 PDF 里看到多出来的 1.68 是怎么来的。","Two prints at a cent less each bring the total from 15.27 to 15.25. Undo the edit, swap in new orders and the same script returns 16.95. The PDF shows where the extra 1.68 came from.")}</p>
    <div class="product-links">
      <a class="text-link" href="/media/projects/prism-prices.mp4" download>${t("下载视频","Download MP4")} ↓</a>
      <a class="text-link" href="${esc(p.links.receiptCheck[l])}">${t("试算另一张账单","Try a different receipt")} ${arrow}</a>
    </div>
  </details>`;
}

function quoteExample(l, p) {
  const t=(zh,en)=>pick(l,zh,en);
  return `<details class="prism-story" id="prism-quote">
    <summary><span>${t("这份报价漏了 30 美元","The missing $30")}</span><span aria-hidden="true">$260 → $290</span></summary>
    <div class="quote-film">
      <div>
        <p>${esc(p.quote[l])}</p>
        <a class="text-link" href="${esc(p.links.quote[l])}">${t("试算报价，下载代码","Try it and keep the code")} ${arrow}</a>
      </div>
      <figure>
        <video controls playsinline preload="none" width="1080" height="1920" poster="/media/projects/prism-quote.jpg"
          aria-label="${t("少算了 30 美元，英文网页示例","The missing $30, a browser demonstration")}"
          aria-describedby="quote-caption" src="/media/projects/prism-quote.mp4">
          ${[["en","English"],["zh-Hans","简体中文"],["es","Español"]].map(([lang,label])=>`<track kind="captions" src="/media/projects/prism-quote.${lang}.vtt" srclang="${lang}" label="${label}"${lang===(l==="zh"?"zh-Hans":"en")?" default":""}>`).join("")}
        </video>
        <figcaption id="quote-caption">${t("20 秒网页演示，使用在 Mac 上的 iPhone 17 模拟器中导出的代码。英文画面，只有配乐。","20s · Browser demo using code exported from an iPhone 17 simulator on my Mac. Music only.")}</figcaption>
      </figure>
    </div>
    <p>${t("视频里，我只改了工时，报价变成了 355 美元。接着我在 iPhone Duo 上试了另一单包装设计。5 小时，每小时 70 美元，加 30 美元开工费。手机用保存的公式重算，生成了一份 380 美元的报价单。第二单没有再问 AI。","In the video, a fifth hour brings the quote to $355. Then I tried a packaging job on iPhone Duo. Five hours at $70 an hour plus $30 for setup came to $380. The phone checked the saved formula and made a one-page PDF without another AI request.")}</p>
    <a class="text-link" href="${esc(p.links.quoteSample)}">${t("看真机报价单 · 英文 PDF","Open the $380 quote · PDF")} ${arrow}</a>
    <small>${t("Prism Duo 1.1 开发预览。包装设计是虚构的示例。真机上的本地 AI 修好了公式，测试程序自动批准修改。网页只运行导出的代码，不调用 AI。","Prism Duo 1.1 preview. For the fictional packaging job, a local model on iPhone Duo fixed the formula and test software approved the change. The browser runs the exported code without AI.")}</small>
  </details>`;
}

function pantryExample(l, p) {
  const t=(zh,en)=>pick(l,zh,en);
  return `<details class="prism-story" id="prism-pantry">
    <summary><span>${t("少了哪 8 份？","Where did eight servings go?")}</span><span aria-hidden="true">139 → 131</span></summary>
    <p>${esc(p.pantry[l])}</p>
    <dl>${[[t("豌豆","Peas"),"+63"],[t("豆子","Beans"),"−60"],[t("大米","Rice"),"−11"]].map(([k,n])=>`<div><dt>${k}</dt><dd>${n}</dd></div>`).join("")}</dl>
    <p>${t("豆子和大米合计少了 71 份。你可以拿走这段 Python 和两份样表，自己核算。","Beans and rice were down 71 servings between them. You can check the math yourself with the Python script and both tables.")}</p>
    <a class="text-link" href="${esc(p.links.pantry[l])}">${t("查看程序、样表和 PDF","Get the code, tables and PDF")} ${arrow}</a>
    <small>${t("1.1 开发预览，数据为虚构。Mac 上的 iPhone 17 模拟器接收合成语音和键入指令。本地 AI 在模板内选择计算表达式，应用另行核算，测试自动批准修改。","1.1 development preview with fictional data. An iPhone 17 simulator on my Mac received synthetic speech and typed instructions. Local AI chose the calculation in a template. The app checked it independently. Approval was automated.")}</small>
  </details>`;
}

function application(l, p) {
  const t=(zh,en)=>pick(l,zh,en);
  const prism=p.id==="prism-duo";
  const site=esc(p.links.site[l]);
  const lead=prism
    ? esc(p.story[l])
    : esc(p.summary[l]);
  const links=prism
    ? `<a class="text-link" href="${esc(p.links.report[l])}">${t("看 47 秒模拟器演示 · 1.1 预览","Watch the 1.1 simulator preview · 47s")} ${arrow}</a>
       <a class="text-link" href="${site}">${t("了解 Prism Duo","Visit Prism Duo")} ${arrow}</a>`
    : `<a class="text-link" href="${esc(p.links.store)}">App Store ${arrow}</a>
       <a class="text-link" href="${site}">${t("产品官网","Product site")} ${arrow}</a>`;
  const demo=prism
    ? prismViews(l,p)
    : lensViews(l,p);
  const more=prism
    ? `<p>${esc(p.status[l])}${t("。你可以把项目导出到「文件」。",". You can export the source to Files.")}</p>
       <p>${esc(p.contribution[l])}</p><p>${esc(p.decision[l])}</p>
       <p>${t("我在 1.1 开发版里给它加了一个引导式报表。让 AI 选好公式，把下一周的销量放进副本，最后可以单独保存 PDF。录屏来自 iPhone 17 模拟器，自动点击，模型在 Mac 本地运行。","For the 1.1 preview I added a guided report. The AI selects a formula, the app runs it on a copy of the next week’s sales, and you can save just the PDF. I recorded the iPhone 17 simulator with automated taps and a local model on my Mac.")}</p>
       <a class="text-link" href="/media/projects/prism-sales.mp4" download>${t("下载 47 秒演示 · MP4","Download the 47s demo · MP4")} ↓</a>
       <h3>${t("一张便宜一美分，少收多少？","A penny off each poster. How much did you lose?")}</h3>
       <p>${t("卖了六张海报，退回一张，明信片还没收款。我手写了这张网页收款单。打开降价开关，实收应该从 90.00 变成 89.95 美元。你也可以换个退货数量，存下自己的 data.csv。","Six posters sold, one came back and the postcards are still unpaid. I wrote a little receipt you can try here. Take a cent off each poster. You should see $90.00 fall to $89.95. Try another return and save your own data.csv.")}</p>
       <p>${t("再用 Prism Duo 1.1 开发版导出的 Python 程序复算。程序来自 Mac 上的 iPhone 17 模拟器，本地模型在模板里选择了计算公式，应用核对了三组输入，测试自动确认了保存。网页本身不调用 AI。","Check your numbers with a Python script exported from the Prism Duo 1.1 preview. In the iPhone 17 simulator on my Mac, local AI chose a formula in a template. The app checked three inputs and the test approved the save. The web receipt runs without AI.")}</p>
       <a class="text-link" href="${esc(p.links.receipt[l])}">${t("试试带退款的收款单","Try a receipt with refunds")} ${arrow}</a>
       <a class="text-link" href="${esc(p.links.receiptCheck[l])}">${t("拿程序复算","Check it with Python")} ${arrow}</a>
       <a class="text-link" href="${esc(p.links.example)}">${t("试试调色板","Try the palette")} ${arrow}</a>
       <h3>${t("手机上实际跑得怎样？","What worked on my phone?")}</h3>
       <p>${esc(p.boundary[l])}</p>
       <p>${t("再试一个手写的网页项目。乒乓球打到 10 平，下一球该谁发？","Try another editable web project. At 10–10 in table tennis, who serves next?")}</p>
       <a class="text-link" href="${esc(p.links.rally[l])}">${t("打开手写记分牌","Play the handwritten example")} ${arrow}</a>`
    : `<p>${esc(p.contribution[l])}</p>
       <p>${t("打开「对比」→「体验照片对比」，试试放大猫眼和胡须。两张图片都已备好。","Open Compare → Try photo demo to inspect the cat’s eyes and whiskers. Both photos come with the app.")}</p>
       <h3>${t("我在研究的本地 AI","What I’m testing with local AI")}</h3>
       <p>${esc(p.decision[l])}</p>
       <p>${esc(p.boundary[l])}</p><a class="text-link" href="${site}#film">${t("观看演示","Watch the demo")} ${arrow}</a>`;
  return `<article class="app-case" id="${p.id}">
    <div><p class="eyebrow">${esc(p.eyebrow[l])}</p>
      <h2>${p.name}</h2><p class="app-lead">${lead}</p>${prism?`<p class="prism-offer">${esc(p.offer[l])}</p>`:""}
      <div class="product-links">${links}</div></div>
    ${prism?`<div class="prism-showcase">${demo}${priceFilm(l,p)}${quoteExample(l,p)}${pantryExample(l,p)}${modelComparison(l,p)}</div>`:demo}
    <details class="case-notes" id="${p.id}-tests">
      <summary>${prism?t("模型能力、使用条件与定价","Model, device requirements & pricing"):t("在售功能与研究方向","What’s available and what’s next")}</summary>
      <div class="case-content">${more}</div>
    </details></article>`;
}

function taoyuan(l) {
  const t=(zh,en)=>pick(l,zh,en);
  return `<section class="wrap taoyuan" id="taoyuan-mandarin">
    <div><p class="eyebrow">${t("iPhone 中文课 · 研发中","Mandarin course for iPhone · In development")}</p>
      <h2>Taoyuan Mandarin</h2>
      <p class="app-lead">${t("如果你从没见过汉字，只听“人”怎么读，帮助不大。这门课先讲中文怎样运作，再开始练习。","If you have never seen a Chinese character, hearing how one sounds won’t get you far. This course explains how the language works before it asks you to practise.")}</p>
      <p>${t("我想把听、说、读、写放进同一条路线，从第一个声调，一直走到成语和文言文。目前正在做第一个单元，还没有上架。","I want listening, speaking, reading and writing on one path, from the first tone to idioms and Classical Chinese. I’m building the first unit now. It isn’t on the App Store yet.")}</p></div>
    <div class="product-frame taoyuan-cover"><span lang="zh-CN">世外桃源</span><small>${t("世外桃源，出自陶渊明笔下与世隔绝的村庄。","Shìwài Táoyuán, the hidden village in Tao Yuanming’s story.")}</small></div>
  </section>`;
}

function rqs(l, local) {
  const t=(zh,en)=>pick(l,zh,en);
  const page=local(l,"outlook.html");
  return `<section class="wrap taoyuan" id="rqs">
    <div><p class="eyebrow">${t("Mac 研究系统 · 自己使用","Mac research system · For my own use")}</p>
      <h2>RQS</h2>
      <p class="app-lead">${t("我用它管理自己的投资。它把我对世界的估值和市场价格放在一起，追问差距从哪里来。","I use it to invest my own capital. It puts my estimate of value beside the market’s price and asks where the gap comes from.")}</p>
      <p>${t("数据、模型和 Mac 应用都由我和 AI 编程助手一起搭建。系统记录每条数据是什么时候知道的，不许事后补写。检验失败的规则也留着，不会悄悄删掉。","I built the data, the models and the Mac app with AI coding agents. The system records when each fact became known and won’t let me backdate it. Rules that fail a test stay on the record.")}</p>
      <div class="product-links"><a class="text-link" href="${page}#method">${t("我怎样找错误的价格","How I look for a wrong price")} ${arrow}</a>
        <a class="text-link" href="${page}#record">${t("到目前为止的检验结果","What the tests show so far")} ${arrow}</a></div></div>
    <div class="product-frame rqs-cover"><span>${t("我的估值","My value")}</span><i aria-hidden="true"></i><span>${t("市场价格","Market price")}</span></div>
  </section>`;
}

function explorations(l, {prism, lens, garden, pulse, os}, local) {
  const t=(zh,en)=>pick(l,zh,en);
  const fold=(name,line,body)=>`<details class="small-project"><summary><h3>${name}</h3><span>${line}</span></summary>${body}</details>`;
  return `<section class="further-work wrap" id="archive">
    <h2>${t("小一些的项目","Smaller projects")}</h2>
    ${fold("Prism Duo",t("让 iPhone 上的 AI 写出能反复使用的小工具","The AI on an iPhone writes small tools you can reuse"),application(l,prism))}
    ${fold("Lens Duo",t("在自己的设备上编辑照片和视频","Edit photos and videos on your own device"),application(l,lens))}
    ${fold("Life Garden",t("把日记和习惯变成一座花园","A garden that grows from a journal and habits"),`<article class="visual-story" id="life-garden">
      <div><p class="eyebrow">Life Garden</p><h3>${garden.title[l]}</h3><p>${garden.summary[l]}</p><p>${garden.decision[l]}</p></div>
      <figure>${picture(l,garden.image,1206,2622)}<figcaption>${garden.image.caption[l]}</figcaption></figure>
    </article>`)}
    ${fold("Pulse",t("一张原材料贸易地图","A map of trade in raw materials"),`<article class="visual-story" id="pulse">
      <div><p class="eyebrow">${pulse.eyebrow[l]}</p><h3>${pulse.title[l]}</h3><p>${pulse.summary[l]}</p><p>${pulse.contribution[l]}</p>
        <a class="text-link" href="${local(l,"outlook.html")}#energy">${t("读我的能源判断","Read my energy thesis")} ${arrow}</a></div>
      <figure>
        <div class="pulse-pair">${[pulse.image, pulse.secondImage].map(image => picture(l, image, 750, 1334, {group:"pulse"})).join("")}</div>
        <figcaption>${t("铁矿石贸易关系（CEPII BACI，2024）和两种炼钢工艺（美国能源部，2015）。","Iron ore trade (CEPII BACI, 2024) and two ways to make steel (US Department of Energy, 2015).")}</figcaption>
      </figure>
    </article>`)}
    ${fold("Enterprise OS",t("让 AI 助手之间顺利交接","Clean handoffs between AI agents"),`<article class="handoff" id="enterprise-os"><div><p class="eyebrow">Enterprise OS</p><h3>${os.title[l]}</h3></div>
      <div><p>${os.summary[l]} ${os.decision[l]}</p>
        <a class="text-link" href="${local(l,"about.html")}#personal-ai">${t("我想让个人 AI 助手怎样协作","How I’d like personal agents to work together")} ${arrow}</a></div>
    </article>`)}
  </section>`;
}

export function projectWork(l, projects, local) {
  const t=(zh,en)=>pick(l,zh,en);
  const get=id=>projects.find(p=>p.id===id);
  const car=get("autonomous-vehicle");
  const menu=[[car.id,t("自动驾驶小车","Track car")],["ziprecruiter","ZipRecruiter"],["rqs","RQS"],["taoyuan-mandarin","Taoyuan Mandarin"],["archive",t("小一些的项目","Smaller projects")]];
  return `<header class="work-mast wrap">
      <div><p class="eyebrow">${t("硬件与软件","Engineering projects")}</p>
        <h1>${t("我做的项目","What I <em>build</em>")}<span>${t("。",".")}</span></h1></div>
      <p>${t("做投资时，我研究什么限制了人的选择。","As an investor, I study what limits people’s choices.")} <span>${t("做工程时，我想给人多一种选择。","As an engineer, I try to give them one more.")}</span></p>
    </header>
    <nav class="project-nav wrap" aria-label="${t("跳到项目","Jump to project")}">
      ${menu.map(([id,name])=>`<a href="#${id}">${name}</a>`).join("")}
      <a href="#contact">${t("和我合作","Work with me")}</a>
    </nav>
    ${vehicle(l,car)}
    ${career(l)}
    ${rqs(l,local)}
    ${taoyuan(l)}
    ${explorations(l,{prism:get("prism-duo"),lens:get("lens-duo"),garden:get("life-garden"),pulse:get("pulse"),os:get("enterprise-os")},local)}`;
}

// Static views for the five author-supplied works. No client data loading.
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const t = (l, zh, en) => l === 'zh' ? zh : en;
const local = (l, p) => `${l === 'zh' ? '/zh/' : '/'}${p}`;
const arrow = '<span aria-hidden="true">↗</span>';
const number = i => String(i + 1).padStart(2, '0');
const path = a => `art/${a.slug}.html`;

export function artCard(l, a, i) {
  return `<article class="art-card"><a class="art-card-image" href="${local(l,path(a))}"><img src="${a.image.thumb}" alt="${esc(a.alt[l])}" width="640" height="800" loading="lazy"><span class="art-image-link">${t(l,'诗文与解读','Read the poem & notes')} ${arrow}</span></a><div class="art-card-meta"><span>${number(i)}</span><span>${a.originalWork ? t(l,'原创诗与画','ORIGINAL POEM & ART') : esc(a.author[l])}</span></div><h3><a href="${local(l,path(a))}" lang="${l==='zh'?'zh-CN':'en'}">${esc(a.title[l])}</a></h3><p class="art-secondary-title" lang="${l==='zh'?'en':'zh-CN'}">${esc(a.title[l==='zh'?'en':'zh'])}</p><p class="art-card-summary">${esc(a.summary[l])}</p></article>`;
}

export function artHome(l, artworks) {
  const work = artworks.find(artwork => artwork.slug === 'a-star-within-the-sleeve');
  const detail = local(l, path(work));
  return `<section class="art-home wrap" id="art" aria-labelledby="home-art-title">
    <div class="art-home-layout">
      <a class="art-home-image" href="${detail}" aria-label="${esc(t(l, '阅读《' + work.title.zh + '》', 'Read ' + work.title.en))}">
        <img src="${esc(work.image.thumb)}" alt="${esc(work.alt[l])}" width="640" height="800" loading="lazy">
      </a>
      <div class="art-home-caption">
        <p class="eyebrow">${t(l, '秦剑 · 诗与画', 'Jian Qin · Poetry & art')}</p>
        <h2 id="home-art-title">${esc(work.title[l])}</h2>
        <blockquote cite="${detail}">
          <p lang="zh-CN">${esc(work.poemLines[1])}</p>${l === 'en' ? `<p lang="en">${esc(work.translationLines[1])}</p>` : ''}
        </blockquote>
        <div class="art-home-links">
          <a class="text-link" href="${detail}#poem">${t(l, '读全诗', 'Read the poem')} <span aria-hidden="true">→</span></a>
          <a class="text-link" href="${local(l, 'art.html')}">${t(l, '全部诗画', 'All poetry & art')}</a>
        </div>
      </div>
    </div>
  </section>`;
}

export function artIndex(l, artworks) {
  return `<section class="art-intro wrap"><div><p class="eyebrow">${t(l,'秦剑 / 诗词与视觉艺术','JIAN QIN / POETRY & VISUAL ART')}</p><h1>${t(l,'把诗，<br>放进画里。','Poems,<br>seen anew.')}</h1></div><div class="art-intro-copy"><p class="lede">${t(l,'雪夜里的弓刀，袖中的微光，海上的黎明。<br>一些读过的诗，会在心里留下很久。','A bow in the snow. A light sheltered in a sleeve.<br>Dawn over the sea.<br>Some poems stay with me as images.')}</p><p>${t(l,'我试着用图像重读中国诗词。这里的五件作品，四件取自古诗，一件来自自己的原创诗《袖中星》。','I’m exploring Chinese poetry through images. Four of these works draw on classical poems; the fifth accompanies my own poem, A Star Within the Sleeve.')}</p><span class="art-principle">${t(l,'文学在先，艺术其次，互动量最后。','Literature first. Art second. Engagement third.')}</span></div></section><section class="art-collection wrap" aria-label="${t(l,'五件精选作品','Five selected works')}"><div class="art-collection-label"><span>${t(l,'精选作品','SELECTED WORKS')}</span><span>01 — 05</span></div><div class="art-grid">${artworks.map((a,i)=>artCard(l,a,i)).join('')}</div></section><section class="art-colophon wrap"><p>${t(l,'这些作品包含 AI 辅助视觉创作。每页均标明诗文作者与视觉作品署名，并保留中文原诗；英文译文由 AI 辅助完成，供对照阅读。','These works include AI-assisted visual art. Each page credits the poet and visual artist, with the original Chinese poem alongside an AI-assisted English translation.')}</p><a class="text-link" href="${local(l,'#contact')}">${t(l,'聊聊创作与合作','Let’s talk about art')} ${arrow}</a></section>`;
}

export function artDetail(l, a, i, artworks) {
  const prev = artworks[(i+artworks.length-1)%artworks.length];
  const next = artworks[(i+1)%artworks.length];
  const attribution = a.originalWork ? a.attribution[l] : t(l,'视觉演绎 — 秦剑 / Jian Qin','Visual interpretation — Jian Qin (秦剑)');
  const pairs = [];
  for (let first = 0; first < a.poemLines.length; first += 2) {
    const pair = a.poemLines.slice(first, first + 2).map((line, offset) =>
      `<p data-poem-line="${first + offset + 1}">${esc(line)}</p>`);
    pairs.push(`<div class="poem-pair">${pair.join('')}</div>`);
  }
  const poem = `<div class="poem-original" lang="zh-CN">${pairs.join('')}</div>`;
  const translation = `<div class="poem-translation" lang="en">${a.translationLines.map(s=>`<p>${esc(s)}</p>`).join('')}</div>`;
  return `<article class="art-detail"><header class="art-detail-header wrap"><a class="text-link back-link" href="${local(l,'art.html')}">← ${t(l,'全部作品','All artworks')}</a><div class="art-title-line"><div><p class="eyebrow">${number(i)} / 05 · ${esc(a.theme[l])}</p><h1>${esc(a.title[l])}</h1><p class="art-title-other" lang="${l==='zh'?'en':'zh-CN'}">${esc(a.title[l==='zh'?'en':'zh'])}</p></div><p class="art-detail-deck">${esc(a.summary[l])}</p></div></header><div class="art-reading wrap"><figure class="artwork-full"><button class="image-button" data-image="${a.image.src}" data-caption="${esc(a.title[l]+' — '+attribution)}" aria-label="${esc(t(l,'放大作品：','Enlarge artwork: ')+a.title[l])}"><img src="${a.image.src}" alt="${esc(a.alt[l])}" width="${a.image.width}" height="${a.image.height}" fetchpriority="high"><span class="enlarge-label">${t(l,'查看完整大图','View full image')} ${arrow}</span></button><figcaption>${esc(attribution)}${a.originalWork?`<span class="art-copyright">${esc(a.copyright)}</span>`:''}</figcaption></figure><section class="art-poem" id="poem" aria-label="${t(l,'诗文与作者','Poem and author')}"><p class="eyebrow">${a.originalWork?t(l,'原创诗词','ORIGINAL POEM'):t(l,'文学出处','LITERARY SOURCE')}</p><h2>${esc(a.sourceTitle[l])}</h2><p class="poem-author">${esc(a.author[l])}</p>${poem}<details class="poem-translation-disclosure"${l==='en'?' open':''}><summary>${t(l,'英文译文','English translation')}</summary><p class="translation-note">${t(l,'由 AI 辅助翻译，供对照阅读；以中文原诗为准。','Translated with AI assistance. Read alongside the original Chinese poem.')}</p>${translation}</details></section></div><div class="art-context wrap"><section><p class="eyebrow">${t(l,'读这首诗','READING THE POEM')}</p><h2>${t(l,'诗的背景与意境','Context & imagery')}</h2><p>${esc(a.background[l])}</p></section><section><p class="eyebrow">${t(l,'从诗到画','FROM POEM TO IMAGE')}</p><h2>${t(l,'画中的呼应','The poem in the image')}</h2><p>${esc(a.interpretation[l])}</p></section></div>${a.sourceLinks.length?`<aside class="art-sources wrap"><p class="eyebrow">${t(l,'原文与出处','TEXTS & SOURCES')}</p><div>${a.sourceLinks.map(s=>`<a href="${esc(s.url)}">${esc(s.label)} ${arrow}</a>`).join('')}</div>${a.sourceNote?`<p>${esc(a.sourceNote[l])}</p>`:''}</aside>`:''}<nav class="art-pagination wrap" aria-label="${t(l,'继续看作品','Continue through the collection')}"><a href="${local(l,path(prev))}"><span>← ${t(l,'上一件','Previous')}</span><strong>${esc(prev.title[l])}</strong></a><a href="${local(l,path(next))}"><span>${t(l,'下一件','Next')} →</span><strong>${esc(next.title[l])}</strong></a></nav></article>`;
}

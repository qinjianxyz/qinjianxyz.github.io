// Static views for the five author-supplied works. No client data loading.
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const t = (l, zh, en) => l === 'zh' ? zh : en;
const local = (l, p) => `${l === 'zh' ? '/zh/' : '/'}${p}`;
const arrow = '<span aria-hidden="true">↗</span>';
const number = i => String(i + 1).padStart(2, '0');
const path = a => `art/${a.slug}.html`;

export function artHome(l) {
  return `<div class="art-home" id="art">
    <p class="eyebrow">${t(l,'秦剑','Jian Qin · 秦剑')}</p>
    <h2><a href="${local(l,'art.html')}">${t(l,'诗与画','Poetry & art')} ${arrow}</a></h2>
    <p>${t(l,'雪夜的弓刀，海上的曙光，行人袖中的一点星火。我把四首古诗和自己写的《袖中星》画成了五幅画。','A bow in the snow, dawn over the sea, a spark sheltered in a sleeve. I made five images for four classical Chinese poems and one of my own.')}</p>
    <span lang="zh-CN" class="studio-sign">琴心剑胆　静能生慧</span>
  </div>`;
}

export function artIndex(l, artworks) {
  return `<section class="page-intro wrap">
    <div><p class="eyebrow">${t(l,'秦剑 · 作品集','Jian Qin · 秦剑')}</p><h1>${t(l,'诗与画','Poetry & art')}</h1></div>
    <p class="lede">${t(l,'有些诗读过许久，画面还在。这里有我为四首古诗作的画，还有我自己写的《袖中星》。','Some poems stay with me as images. I’ve illustrated four classical Chinese poems and one of my own, A Star Within the Sleeve.')}</p>
  </section>
  <section class="art-collection wrap" aria-label="${t(l,'五件作品','Five works')}">
    <div class="art-grid">${artworks.map((a,i)=>`<article class="art-card">
      <a href="${local(l,path(a))}"><div class="art-card-image"><img src="${a.image.thumb}" data-fallback="${a.image.src}" alt="${esc(a.alt[l])}" width="640" height="800" loading="${i < 3 ? 'eager':'lazy'}"></div>
      <div class="art-card-meta"><span>${number(i)}　${esc(a.author[l])}</span><span>${arrow}</span></div>
      <h2>${esc(a.title[l])}</h2></a>
      <p class="art-secondary-title" lang="${l==='zh'?'en':'zh-CN'}">${esc(a.title[l==='zh'?'en':'zh'])}</p>
    </article>`).join('')}</div>
  </section><section class="art-colophon wrap">
    <p>${t(l,'每件作品保留中文原诗，另附英文对照和创作手记。画面与英译有 AI 辅助，各页分别标明诗人与视觉作品署名。','Each work pairs the Chinese text with an English reading translation and my notes on the image. The artwork and translations include AI assistance. Each page credits the poet and artist.')}</p>
    <a class="text-link" href="#contact">${t(l,'聊聊创作','Talk about a poem')} ${arrow}</a>
  </section>`;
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
  return `<article class="art-detail"><header class="art-detail-header wrap"><a class="text-link back-link" href="${local(l,'art.html')}">← ${t(l,'全部作品','All artworks')}</a><div class="art-title-line"><div><p class="eyebrow">${number(i)} / 05 · ${esc(a.theme[l])}</p><h1>${esc(a.title[l])}</h1><p class="art-title-other" lang="${l==='zh'?'en':'zh-CN'}">${esc(a.title[l==='zh'?'en':'zh'])}</p></div><p class="art-detail-deck">${esc(a.summary[l])}</p></div></header><div class="art-reading wrap"><figure class="artwork-full"><a class="image-button" href="${a.image.src}" data-image="${a.image.src}" data-caption="${esc(a.title[l]+' — '+attribution)}" aria-label="${esc(t(l,'查看完整大图 · ','View full image · ')+a.title[l])}"><picture><source media="(max-width: 820px)" type="image/webp" srcset="/media/art/${a.slug}-screen.webp"><img src="${a.image.src}" data-fallback="${a.image.thumb}" alt="${esc(a.alt[l])}" width="${a.image.width}" height="${a.image.height}" fetchpriority="high"></picture><span class="enlarge-label">${t(l,'查看完整大图','View full image')} ${arrow}</span></a><figcaption>${esc(attribution)}${a.originalWork?`<span class="art-copyright">${esc(a.copyright)}</span>`:''}</figcaption></figure><section class="art-poem" id="poem" aria-label="${t(l,'诗文与作者','Poem and author')}"><p class="eyebrow">${a.originalWork?t(l,'原创诗词','ORIGINAL POEM'):t(l,'文学出处','LITERARY SOURCE')}</p><h2>${esc(a.sourceTitle[l])}</h2><p class="poem-author">${esc(a.author[l])}</p>${poem}<details class="poem-translation-disclosure"${l==='en'?' open':''}><summary>${t(l,'英文译文','English translation')}</summary><p class="translation-note">${t(l,'由 AI 辅助翻译，供对照阅读；以中文原诗为准。','Translated with AI assistance. Read alongside the original Chinese poem.')}</p>${translation}</details></section></div><div class="art-context wrap"><section><p class="eyebrow">${t(l,'读这首诗','READING THE POEM')}</p><h2>${t(l,'诗的背景与意境','Context & imagery')}</h2><p>${esc(a.background[l])}</p></section><section><p class="eyebrow">${t(l,'从诗到画','FROM POEM TO IMAGE')}</p><h2>${t(l,'画中的呼应','The poem in the image')}</h2><p>${esc(a.interpretation[l])}</p></section></div>${a.sourceLinks.length?`<section class="art-sources wrap" aria-labelledby="art-source-title"><h2 id="art-source-title" class="eyebrow">${t(l,'原文与出处','TEXTS & SOURCES')}</h2><div>${a.sourceLinks.map(s=>`<a href="${esc(s.url)}">${esc(s.label)} ${arrow}</a>`).join('')}</div>${a.sourceNote?`<p>${esc(a.sourceNote[l])}</p>`:''}</section>`:''}<nav class="art-pagination wrap" aria-label="${t(l,'继续看作品','Continue through the collection')}"><a href="${local(l,path(prev))}"><span>← ${t(l,'上一件','Previous')}</span><strong>${esc(prev.title[l])}</strong></a><a href="${local(l,path(next))}"><span>${t(l,'下一件','Next')} →</span><strong>${esc(next.title[l])}</strong></a></nav></article>`;
}

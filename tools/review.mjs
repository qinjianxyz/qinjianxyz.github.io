import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { archivePath, notePath } from './outlook.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const directory=root+'artifacts/relaunch-review/';
const art=JSON.parse(await readFile(root+'_portfolio/artworks.json','utf8'));
const articles=JSON.parse(await readFile(root+'_portfolio/articles.json','utf8'));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const pages = [
  ['', 'Home'],
  [archivePath, 'RQS research index'],
  ['outlook.html#ai','RQS · AI and capital'],
  ['search.html','Bilingual search'],
  ['work.html', 'Projects · Overview'],
  ['work.html#autonomous-vehicle','Vehicle · Hardware and software'],
  ['work.html#ziprecruiter','ZipRecruiter · Engineering'],
  ['work.html#prism-duo','Prism Duo & Lens Duo'],
  ['work.html#lens-photo-example','Lens Duo · Compare photos'],
  ['work.html#lens-example','Lens Duo · Sync video'],
  ['work.html#life-garden','Life Garden · Time and memory'],
  ['work.html#pulse','Pulse to RQS · Visual research'],
  ['work.html#enterprise-os','Enterprise OS · Working with agents'],
  ['work.html#contact','Work with Ray'],
  ['about.html#mission','About Ray · Why I do this'],
  ['about.html#consulting','About Ray · Coffee and consulting'],
  ['about.html#personal-ai','Personal AI agents'],
  [notePath, 'RQS housing note'],
  ['#art', 'Home · Poetry and art'],
  ['#selected-work', 'Home · Engineering'],
  ['#contact', 'Home · Contact'],
  ['about.html', 'About Ray'],
  ['art.html', 'Poetry and art'],
  ...art.map(work => [`art/${work.slug}.html`, work.title.en]),
  ['writing.html', 'Writing'],
  ...articles.map(article => [`writing/${article.slug}.html`, article.title]),
];
await mkdir(directory,{recursive:true});
await writeFile(directory+'index.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Ray Qin · Website review</title><style>
*{box-sizing:border-box}body{margin:0;background:#e9eae5;color:#273029;font:14px/1.6 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}header{padding:22px 30px;background:#f7f5ef;border-bottom:1px solid #cdd3c7;display:flex;gap:30px;align-items:center;justify-content:space-between}h1{font-size:21px;margin:0;font-weight:600}header p{margin:4px 0 0;font-size:12px;color:#5c655d}.state{font-size:11px;padding:5px 10px;border:1px solid #c7cdbf;border-radius:20px;white-space:nowrap}.toolbar{display:flex;align-items:center;gap:20px;padding:20px 30px;flex-wrap:wrap}label{font-size:12px}select,a{font:inherit}select{margin-left:8px;background:#fffefb;border:1px solid #bdc6b5;border-radius:4px;padding:8px 30px 8px 10px;min-height:40px;max-width:300px}a{color:#244b3e;text-underline-offset:4px}.open{margin-left:auto;padding:9px 16px;background:#244b3e;color:white;text-decoration:none;border-radius:4px;font-size:12px}.workspace{display:grid;grid-template-columns:minmax(0,1fr) 390px;gap:26px;padding:0 30px 30px;align-items:start}.panel{min-width:0}.caption{display:flex;justify-content:space-between;font-size:11px;margin:0 0 10px;color:#56604f}.stage{position:relative;background:white;overflow:clip;outline:1px solid #c7cebf;border-radius:5px}.desktop-stage iframe{width:1440px;height:1080px;transform-origin:top left;border:0;display:block}.mobile-stage{width:390px}.mobile-stage iframe{width:390px;height:844px;border:0;display:block}.review-notes{padding:10px 30px 30px;max-width:1080px}.review-notes p{font-size:12px;color:#56604f}.review-notes h2{font-size:15px;margin:20px 0 10px}:focus-visible{outline:3px solid #9a4d32;outline-offset:3px}@media(max-width:1000px){.workspace{grid-template-columns:1fr}.mobile-panel{width:min(390px,100%);margin-inline:auto}.mobile-stage,.mobile-stage iframe{width:100%}header{gap:15px}header,.toolbar{padding-inline:20px}.workspace{padding-inline:20px}.open{margin-left:0}.state{font-size:10px}.review-notes{padding-inline:20px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
</style></head><body>
<header><div><h1>Ray Qin · Website review</h1><p>Preview the same page on desktop and mobile.</p></div><span class="state">Local preview</span></header>
<div class="toolbar"><label for="page">Page<select id="page">${pages.map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join('')}</select></label>
<label for="language">Content language<select id="language"><option value="en">English</option><option value="zh" lang="zh-CN">中文</option></select></label>
<a class="open" id="open-page" href="/" target="_blank" rel="noopener">Open page in new tab ↗</a></div>
<main class="workspace"><section class="panel"><div class="caption"><span>Desktop · 1440 × 1080</span><span>Scroll to read</span></div>
<div class="stage desktop-stage"><iframe id="desktop" title="Desktop website preview"></iframe></div></section>
<section class="panel mobile-panel"><div class="caption"><span>Mobile · 390 × 844</span><span>Scroll to read</span></div>
<div class="stage mobile-stage"><iframe id="mobile" title="Mobile website preview"></iframe></div></section></main>
<section class="review-notes"><h2>Reading paths to try</h2><p>Open Projects and switch between the two car photos. Try the Lens Duo slider and replay. Follow Work with me to the contact options.</p><p>From the homepage, open the RQS research index. Choose a question and find what would change the judgment. Open the housing note, reproduce the renter share from the two Census files, then switch languages to check the same table.</p>
<p>Open a photo on the homepage and browse the album. Read <i>A Star Within the Sleeve</i>, then visit About for Ray’s background, education and work.</p></section><script>
const page = document.querySelector('#page');
const language = document.querySelector('#language');
function updatePreview() {
  const path = (language.value === 'zh' ? '/zh/' : '/') + page.value;
  document.querySelector('#desktop').src = path;
  document.querySelector('#mobile').src = path;
  document.querySelector('#open-page').href = path;
}
const params = new URLSearchParams(location.search);
for (const [control, key] of [[page, 'page'], [language, 'lang']]) {
  const requested = params.get(key);
  if ([...control.options].some(option => option.value === requested)) control.value = requested;
}
updatePreview();
function onSelectionChange() {
  const link = new URL(location.href);
  if (page.value) link.searchParams.set('page', page.value);
  else link.searchParams.delete('page');
  if (language.value === 'zh') link.searchParams.set('lang', 'zh');
  else link.searchParams.delete('lang');
  history.replaceState(null, '', link);
  updatePreview();
}
page.addEventListener('change', onSelectionChange);
language.addEventListener('change', onSelectionChange);
const stage=document.querySelector('.desktop-stage'),frame=document.querySelector('#desktop');
new ResizeObserver(()=>{const scale=stage.clientWidth/1440;frame.style.transform='scale('+scale+')';stage.style.height=(1080*scale)+'px';}).observe(stage);
</script></body></html>`);
console.log('Review ready: /artifacts/relaunch-review/ (local only, excluded from Pages and Git).');

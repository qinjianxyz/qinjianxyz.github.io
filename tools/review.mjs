import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { archivePath, notePath } from './outlook.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const directory=root+'artifacts/relaunch-review/';
const art=JSON.parse(await readFile(root+'_portfolio/artworks.json','utf8'));
const articles=JSON.parse(await readFile(root+'_portfolio/articles.json','utf8'));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const pages = [
  ['', '首页'],
  [archivePath, 'RQS · 研究档案'],
  [notePath, 'RQS · 住房札记'],
  ['#art', '首页 · 诗与画'],
  ['#selected-work', '首页 · 工程经历'],
  ['#contact', '首页 · 联系'],
  ['about.html', '关于 Ray'],
  ['work.html', '工程与项目'],
  ['art.html', '诗与画 · 总览'],
  ...art.map(work => [`art/${work.slug}.html`, work.title.zh]),
  ['writing.html', '文章目录'],
  ...articles.map(article => [`writing/${article.slug}.html`, article.translations.zh.title]),
];
await mkdir(directory,{recursive:true});
await writeFile(directory+'index.html',`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Ray Qin · 网站第一版审阅</title><style>
*{box-sizing:border-box}body{margin:0;background:#e9eae5;color:#273029;font:14px/1.6 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}header{padding:22px 30px;background:#f7f5ef;border-bottom:1px solid #cdd3c7;display:flex;gap:30px;align-items:center;justify-content:space-between}h1{font-size:21px;margin:0;font-weight:600}header p{margin:4px 0 0;font-size:12px;color:#5c655d}.state{font-size:11px;padding:5px 10px;border:1px solid #c7cdbf;border-radius:20px;white-space:nowrap}.toolbar{display:flex;align-items:center;gap:20px;padding:20px 30px;flex-wrap:wrap}label{font-size:12px}select,a{font:inherit}select{margin-left:8px;background:#fffefb;border:1px solid #bdc6b5;border-radius:4px;padding:8px 30px 8px 10px;min-height:40px;max-width:300px}a{color:#244b3e;text-underline-offset:4px}.open{margin-left:auto;padding:9px 16px;background:#244b3e;color:white;text-decoration:none;border-radius:4px;font-size:12px}.workspace{display:grid;grid-template-columns:minmax(0,1fr) 390px;gap:26px;padding:0 30px 30px;align-items:start}.panel{min-width:0}.caption{display:flex;justify-content:space-between;font-size:11px;margin:0 0 10px;color:#56604f}.stage{position:relative;background:white;overflow:hidden;border:1px solid #c7cebf;border-radius:5px}.desktop-stage iframe{width:1440px;height:1080px;transform-origin:top left;border:0;display:block}.mobile-stage{width:390px}.mobile-stage iframe{width:390px;height:844px;border:0;display:block}.review-notes{padding:10px 30px 30px;max-width:1080px}.review-notes p{font-size:12px;color:#56604f}.review-notes h2{font-size:15px;margin:20px 0 10px}:focus-visible{outline:3px solid #9a4d32;outline-offset:3px}@media(max-width:1000px){.workspace{grid-template-columns:1fr}.mobile-panel{width:min(390px,100%);margin-inline:auto}.mobile-stage,.mobile-stage iframe{width:100%}header{gap:15px}header,.toolbar{padding-inline:20px}.workspace{padding-inline:20px}.open{margin-left:0}.state{font-size:10px}.review-notes{padding-inline:20px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
</style></head><body><header><div><h1>Ray Qin · 网站第一版审阅</h1><p>同一页面的桌面与手机预览。</p></div><span class="state">本地候选版</span></header><div class="toolbar"><label for="page">页面<select id="page">${pages.map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join('')}</select></label><label for="language">语言<select id="language"><option value="zh">中文</option><option value="en">English</option></select></label><a class="open" id="open-page" href="/zh/" target="_blank" rel="noopener">打开独立页面 ↗</a></div><main class="workspace"><section class="panel"><div class="caption"><span>桌面 · 1440 × 1080</span><span>完整页面可滚动</span></div><div class="stage desktop-stage"><iframe id="desktop" title="桌面网站预览" src="/zh/"></iframe></div></section><section class="panel mobile-panel"><div class="caption"><span>手机 · 390 × 844</span><span>完整页面可滚动</span></div><div class="stage mobile-stage"><iframe id="mobile" title="手机网站预览" src="/zh/"></iframe></div></section></main><section class="review-notes"><h2>评审时可试走的路径</h2><p>从首页进入住房札记，检查能否找到数字的来源和来信入口。切换语言，核对同一篇研究的另一种表述。</p><p>点开一张生活照片，依次切换、关闭；进入《袖中星》读完整作品，再到「关于」看成长、教育与工作经历。</p></section><script>
const page=document.querySelector('#page'),language=document.querySelector('#language');
function update(){const path=(language.value==='zh'?'/zh/':'/')+page.value;document.querySelector('#desktop').src=path;document.querySelector('#mobile').src=path;document.querySelector('#open-page').href=path;}
// Direct links may select only routes and languages already in the controls.
const params = new URLSearchParams(location.search);
for (const [control, key] of [[page, 'page'], [language, 'lang']]) {
  const requested = params.get(key);
  if ([...control.options].some(option => option.value === requested)) control.value = requested;
}
if (page.value || language.value !== 'zh') update();
page.addEventListener('change',update);language.addEventListener('change',update);
const stage=document.querySelector('.desktop-stage'),frame=document.querySelector('#desktop');
new ResizeObserver(()=>{const scale=stage.clientWidth/1440;frame.style.transform='scale('+scale+')';stage.style.height=(1080*scale)+'px';}).observe(stage);
</script></body></html>`);
console.log('Review ready: /artifacts/relaunch-review/ (local only, excluded from Pages and Git).');

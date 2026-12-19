const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const output = process.env.SITE_CHECK_OUTPUT || path.join(root, 'artifacts', 'projects-check');
fs.mkdirSync(output, { recursive: true });
const origin = 'http://127.0.0.1:8127';
const types = {
  '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.json': 'application/json', '.webp': 'image/webp', '.svg': 'image/svg+xml',
};
const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    res.statusCode = 400;
    res.end('Malformed URL');
    return;
  }
  const file = path.resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
  if (file !== root && !file.startsWith(root + path.sep)) {
    res.statusCode = 403;
    res.end('Outside site root');
    return;
  }
  try {
    const actual = fs.realpathSync(file);
    if (actual !== root && !actual.startsWith(root + path.sep)) {
      res.statusCode = 403;
      res.end('Outside site root');
      return;
    }
    res.setHeader('Content-Type', types[path.extname(file)] || 'text/html');
    res.end(fs.readFileSync(file));
  } catch {
    res.statusCode = 404;
    res.end('Missing');
  }
});

async function verifyPage(page, route, width) {
  await page.goto(origin + route);
  // A full-page screenshot must load below-fold images, too. Ignore the empty
  // existing photo-dialog image until its user action assigns a source.
  await page.locator('img[src]').evaluateAll(images => images.forEach(i => i.loading = 'eager'));
  await page.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) {
    throw Error(`Horizontal overflow: ${width} ${route}`);
  }
  if (await page.locator('img[src]').evaluateAll(images => images.some(i => !i.naturalWidth))) {
    throw Error(`Missing image: ${route}`);
  }
  const lang = route.startsWith('/zh/') ? 'zh' : 'en';
  const label = route.endsWith('work.html') ? 'work' : 'home';
  assert.equal(await page.locator('html').getAttribute('lang').then(x => x.split('-')[0]), lang);
  await page.screenshot({ path: path.join(output, width + '-' + lang + '-' + label + '.png'), fullPage: true });
  if (label === 'work') {
    const project = page.locator('#prism-duo');
    const film = project.locator('#prism-prices');
    const video = film.locator('video');
    assert(await video.evaluate(el => el.paused && el.controls && !el.autoplay && el.preload === 'none' && el.readyState === 0));
    assert.equal(await video.locator('track[default]').getAttribute('srclang'), lang === 'zh' ? 'zh-Hans' : 'en');
    assert.equal(await video.locator('track').count(), 3);
    await film.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert(await video.isVisible());
    assert(await film.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await film.screenshot({path:path.join(output,width+'-'+lang+'-price.png')});
    if (width === 390 || width === 320) {
      await video.evaluate(async el=>{el.muted=true;await el.play()});
      await page.waitForFunction(()=> {
        const v=document.querySelector('#prism-prices video');
        return v.currentTime > 0 && [...v.textTracks].some(track=>track.mode==='showing' && track.cues?.length===12);
      });
      assert(await video.evaluate(el=>el.videoWidth===1920 && el.videoHeight===1080 && el.duration===75));
      // Keep captions between the wordmark and the right-hand phone recording.
      await video.evaluate(v => {
        for (const t of v.textTracks) if (t.mode === 'disabled') t.mode='hidden';
      });
      await page.waitForFunction(() => [...document.querySelector('#prism-prices video').textTracks]
        .every(track => track.cues?.length === 12));
      const clipped = await video.evaluate(v => {
        const ctx = document.createElement('canvas').getContext('2d');
        ctx.font = Math.ceil(v.clientHeight * .05) + 'px Arial';
        return [...v.textTracks].flatMap(track => [...track.cues].flatMap(cue => {
          const lines=cue.text.split('\n');
          const fits = cue.position >= 24 && cue.position + cue.size <= 62 &&
            cue.line === 2 && !cue.snapToLines && lines.length <= 3 &&
            lines.every(line => ctx.measureText(line).width <= v.clientWidth * cue.size / 100);
          return fits ? [] : [track.language + ' ' + cue.id + ' ' + cue.text];
        }));
      });
      assert.deepEqual(clipped, []);
    }
    await film.locator('summary').click();
    await page.waitForFunction(()=>document.querySelector('#prism-prices video').paused);
    const comparison = project.locator('.prism-model');
    const labels = comparison.locator('a[href$="#labels"]');
    assert.equal(await labels.getAttribute('href'),'https://prism-duo-web.pages.dev/research/#labels');
    assert(await comparison.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await labels.click({trial:true});
    if(width===390||width===1440)await comparison.screenshot({path:path.join(output,width+'-'+lang+'-comparison.png')});
    const results = project.locator('#prism-duo-tests');
    await results.locator('summary').focus();
    await page.keyboard.press('Enter');
    const receipt = results.locator('a[href*="/examples/closeout/"]');
    assert(await receipt.isVisible());
    assert.equal(await receipt.getAttribute('href'),
      'https://prism-duo-web.pages.dev/examples/closeout/?lang=' + (lang === 'en' ? 'en' : 'zh'));
    const projectFiles = results.locator('a[href$="#closeout"]');
    assert.equal(await projectFiles.getAttribute('href'),
      'https://prism-duo-web.pages.dev/' + (lang === 'en' ? 'products/' : 'zh/') + '#closeout');
    assert((await results.innerText()).includes('89.95'));
    assert(await results.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    await page.keyboard.press('Enter');
    assert(await receipt.isHidden());
    const quote = project.locator('#prism-quote');
    await quote.locator('summary').press('Enter');
    assert(await quote.locator('a[href*="?lang="]').isVisible());
    assert.equal(await quote.locator('a[href*="?lang="]').getAttribute('href'),
      'https://prism-duo-web.pages.dev/examples/quote/?lang=' + lang);
    const pdf = quote.locator('a[href$=".pdf"]');
    assert.equal(await pdf.getAttribute('href'),'https://prism-duo-web.pages.dev/examples/quote/packaging-380.pdf');
    assert(await pdf.isVisible());
    assert(await quote.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    const clip=quote.locator('video');
    assert(await clip.evaluate(v=>v.preload==='none'&&v.paused&&v.controls&&!v.autoplay&&v.readyState===0));
    assert.equal(await clip.locator('track[default]').getAttribute('srclang'),lang==='zh'?'zh-Hans':lang);
    assert.equal(await clip.locator('track').count(),3);
    await quote.screenshot({path:path.join(output,width+'-'+lang+'-quote.png')});
    if (width===390||width===1440) {
      await clip.evaluate(async v=>{v.muted=true;await v.play()});
      await page.waitForFunction(()=>{
        const v=document.querySelector('#prism-quote video');
        return v.currentTime>0 && [...v.textTracks].some(t=>t.mode==='showing'&&t.cues?.length===10);
      });
      assert(await clip.evaluate(v=>v.duration===20&&v.videoWidth===1080&&v.videoHeight===1920));
      await clip.evaluate(v=>{for (const track of v.textTracks) if(track.mode==='disabled')track.mode='hidden'});
      await page.waitForFunction(()=>[...document.querySelector('#prism-quote video').textTracks].every(t=>t.cues?.length===10));
      const spans=await clip.evaluate(v=>[...v.textTracks].flatMap(t=>[...t.cues].map(c=>[c.startTime,c.endTime])));
      assert.deepEqual(spans,Array.from({length:30},(_,n)=>[2*(n%10),2*(n%10+1)]));
      if(width===390) await clip.screenshot({path:path.join(output,lang+'-playing.png')});
    }
    await quote.locator('summary').press('Enter');
    await page.waitForFunction(()=>document.querySelector('#prism-quote video').paused);
    assert(await quote.locator('a[href*="?lang="]').isHidden());
    await page.goto(origin + route + '#prism-quote');
    await quote.locator('a[href*="?lang="]').waitFor({state:'visible', timeout:5000});
    assert.equal(await page.locator('.language-link').evaluate(a=>a.hash),'#prism-quote');
    await quote.locator('summary').press('Enter');
    const pantry = project.locator('#prism-pantry');
    const disclosure = pantry.locator('summary');
    await disclosure.focus();
    await page.keyboard.press('Enter');
    assert(await pantry.locator('dl').isVisible());
    assert.deepEqual(await pantry.locator('dd').allTextContents(), ['+63', '−60', '−11']);
    assert.equal(await pantry.locator('a').getAttribute('href'),
      'https://prism-duo-web.pages.dev/' + (lang === 'en' ? '' : 'zh/') + '#pantry');
    assert(await pantry.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    await pantry.screenshot({path:path.join(output,width+'-'+lang+'-pantry.png')});
    await page.keyboard.press('Enter');
    assert(await pantry.locator('dl').isHidden());
    const tally = project.locator('[data-sales]');
    const total = tally.locator('output');
    assert.equal(await total.textContent(), '613');
    await tally.locator('[data-next-table]').click();
    assert.equal(await total.textContent(), '703');
    const delta = tally.locator('[data-delta]');
    assert(await delta.isVisible());
    assert.match(await delta.textContent(), /[+]90 · (Tea|茶叶) [+]90/);
    await tally.locator('[data-key=rice]').fill('228');
    assert.equal(await total.textContent(), '613');
    assert.match(await delta.textContent(), / 0 · (Rice|大米) -90 · (Tea|茶叶) [+]90/);
    await tally.locator('[data-next-table]').click();
    await tally.locator('[data-key=tea]').fill('=2+2');
    assert(await tally.locator('[data-save]').isDisabled());
    assert(await delta.isHidden());
    await tally.locator('[data-key=tea]').fill('7');
    assert.equal(await total.textContent(), '450');
    const [download] = await Promise.all([
      page.waitForEvent('download'), tally.locator('[data-save]').click(),
    ]);
    assert.equal(download.suggestedFilename(), 'sales.csv');
    assert.equal(fs.readFileSync(await download.path(), 'utf8'), 'category,units\nrice,318\ntea,7\ncoffee,125\n');
    await download.delete();
    const selected = async id => {
      assert.equal(await project.locator('[role=tabpanel]:visible').count(), 1);
      assert(await project.locator('#prism-' + id).isVisible());
      assert.equal(await project.locator('#show-prism-' + id).getAttribute('aria-selected'), 'true');
      assert.equal(new URL(page.url()).hash, '#prism-' + id);
    };
    await project.locator('#show-prism-tally').focus();
    await page.keyboard.press('ArrowRight');
    await selected('weekly');
    await page.keyboard.press('End');
    await selected('screen');
    await page.keyboard.press('Tab');
    assert(await project.locator('#prism-screen').evaluate(panel => panel === document.activeElement));
    await project.locator('#show-prism-tally').click();
    await selected('tally');
    assert.equal(await total.textContent(), '450');
    await project.locator('#show-prism-voice').click();
    await selected('voice');
    await page.locator('.language-link').click();
    await page.waitForURL(origin + (lang === 'en' ? '/zh/' : '/') + 'work.html#prism-voice');
    await selected('voice');
  }
  const broken = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')]
    .filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.href));
  if (broken.length) throw Error(`Broken anchors: ${broken}`);
  console.log(width, route, 'PASS');
}

(async () => {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(8127, '127.0.0.1', resolve);
  });
  let browser;
  try {
    // Send raw paths so a client URL parser cannot normalize traversal away.
    for (const [requestPath, expected] of [['/%ZZ', 400], ['/../README.md', 403], ['/%2e%2e/README.md', 403]]) {
      const status = await new Promise((resolve, reject) => {
        http.get({ hostname: '127.0.0.1', port: 8127, path: requestPath }, response => { response.resume(); resolve(response.statusCode); })
          .on('error', reject);
      });
      if (status !== expected) {
        throw Error(`Path guard ${requestPath}: ${status} != ${expected}`);
      }
    }
    browser = await chromium.launch({
      headless: true,
      executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    });
    for (const width of [390, 1440, 320]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.setDefaultTimeout(6000);
      for (const route of ['/', '/work.html', '/zh/', '/zh/work.html']) await verifyPage(page, route, width);
      for (const suffix of ['', 'work.html#prism-weekly']) {
        await page.goto(origin + '/en/' + suffix);
        await page.waitForURL(origin + '/' + suffix);
        if (suffix) assert(await page.locator('#prism-weekly').isVisible());
      }
      if (errors.length) throw Error(errors.join('\n'));
      await page.close();
    }
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

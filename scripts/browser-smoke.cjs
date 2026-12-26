// Real-browser regressions against a built static site. Uses Node 22's WebSocket
// and an isolated headless Chrome profile; no model download or paid API calls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const projects = require('../src/content/projectSummaries.json');

const root = path.resolve(process.env.BUILD_PATH || 'build');
const prefix = new URL(process.env.PUBLIC_URL || '/', 'https://portfolio.invalid').pathname.replace(/\/$/, '');
const chrome = [process.env.CHROME_BIN, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(file => file && fs.existsSync(file));
assert(chrome, 'Install Chrome/Chromium or set CHROME_BIN to run browser smoke tests.');
assert(fs.existsSync(path.join(root, 'index.html')), 'Build the portfolio first.');
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-browser-'));
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  if (prefix && pathname !== prefix && !pathname.startsWith(prefix + '/')) { response.writeHead(404).end(); return; }
  let file = path.resolve(root, '.' + (pathname.slice(prefix.length) || '/'));
  if (!file.startsWith(root + path.sep) && file !== root) { response.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  const missing = !fs.existsSync(file);
  if (missing) file = path.join(root, '404.html');
  response.writeHead(missing ? 404 : 200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});

async function waitFor(check, label, timeout = 12000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    const value = await check();
    if (value) return value;
    await delay(50);
  }
  throw new Error(`Timed out: ${label}`);
}

async function connect(url) {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  let sequence = 0;
  const pending = new Map();
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    clearTimeout(request.timer);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  });
  return {
    close: () => socket.close(),
    send(method, params = {}, sessionId) {
      return new Promise((resolve, reject) => {
        const id = ++sequence;
        const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 15000);
        pending.set(id, { resolve, reject, timer });
        socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
      });
    },
  };
}

(async () => {
  let browser, client;
  try {
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
    const origin = `http://127.0.0.1:${server.address().port}`;
    browser = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-dev-shm-usage', ...(process.env.CI && process.platform === 'linux' ? ['--no-sandbox'] : []), 'about:blank'], { stdio: 'ignore' });
    browser.on('error', error => { console.error(error.message); });
    const portFile = path.join(profile, 'DevToolsActivePort');
    await waitFor(() => fs.existsSync(portFile), 'Chrome startup');
    const [port, endpoint] = fs.readFileSync(portFile, 'utf8').trim().split('\n');
    client = await connect(`ws://127.0.0.1:${port}${endpoint}`);
    const { targetId } = await client.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await client.send('Target.attachToTarget', { targetId, flatten: true });
    const send = (method, params) => client.send(method, params, sessionId);
    await send('Page.enable');
    await send('Runtime.enable');
    const evaluate = async expression => {
      const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
      return result.result.value;
    };
    const ready = heading => waitFor(() => evaluate(`document.querySelector('h1')?.textContent === ${JSON.stringify(heading)}`), heading);
    const navigate = async (route, heading) => {
      await send('Page.navigate', { url: origin + prefix + route });
      if (heading) await ready(heading);
      else await waitFor(() => evaluate("Boolean(document.querySelector('#portfolio-main'))"), 'homepage');
    };
    const click = async selector => {
      const rect = await evaluate(`(() => { const e=document.querySelector(${JSON.stringify(selector)}); if(!e) throw new Error('Missing click target'); e.scrollIntoView({block:'center',behavior:'instant'}); const r=e.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', ...rect, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...rect, button: 'left', clickCount: 1 });
    };

    // Physical pointer clicks catch overlay/z-index bugs that DOM .click() misses.
    await navigate('/v1/');
    const cards = await evaluate("[...document.querySelectorAll('.project-card-link')].map(a=>({href:a.getAttribute('href'),additional:Boolean(a.closest('details'))}))");
    assert.equal(cards.length, Object.keys(projects).length);
    for (const card of cards) {
      await navigate('/v1/');
      if (card.additional) await click('.additional-projects > summary');
      await click(`a[href="${card.href}"] .v1-card-cta`);
      const id = card.href.split('/').pop();
      await ready(projects[id].projectName);
      assert.equal(await evaluate('location.pathname'), `${prefix}/v1/projects/${id}`);
      await waitFor(() => evaluate(`document.title.startsWith(${JSON.stringify(projects[id].projectName)})`), 'case-study metadata');
      await click('.engineering-case-back a');
      await waitFor(() => evaluate("Boolean(document.querySelector('#portfolio-main')) && Math.abs(document.querySelector('#v1-work').getBoundingClientRect().top - 160) < 8"), 'lazy homepage anchor navigation');
    }
    console.log(`PASS: physical CTA clicks for all ${cards.length} project cards and return anchors`);

    await navigate('/v1/');
    await evaluate("document.querySelector('.project-card-link').focus()");
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await ready(projects.ctxsplice.projectName);
    await navigate('/v1/');
    await click('.project-card-link .project-card-image');
    await ready(projects.ctxsplice.projectName);
    console.log('PASS: project image click and keyboard Enter navigation');

    for (const id of ['ctxsplice', 'homeai', 'beyondsnack', 'portfolio-ai']) await navigate(`/v1/projects/${id}/`, projects[id].projectName);
    assert.equal(await evaluate("[...document.querySelectorAll('.v1-project-links a')].find(a=>a.textContent.includes('Try the portfolio agent')).getAttribute('href')"), `${prefix}/v1/assistant`);
    await click('.v1-project-links a');
    await ready('Ask Himanshu AI');
    await waitFor(() => evaluate("Boolean(document.querySelector('textarea'))"), 'assistant editor');
    assert(await evaluate("Boolean(document.querySelector('.assistant-enable-ai')) && !document.querySelector('.assistant-enable-ai').closest('details')"));
    assert(await evaluate("Boolean(document.querySelector('.assistant-enable-ai').compareDocumentPosition(document.querySelector('textarea')) & Node.DOCUMENT_POSITION_FOLLOWING)"));
    await evaluate("(() => {const input=document.querySelector('textarea'); Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(input,'What impact did CtxSplice have?'); input.dispatchEvent(new Event('input',{bubbles:true}));})()");
    await click('button[type="submit"]');
    await waitFor(() => evaluate("document.querySelector('.assistant-answer')?.textContent.includes('252 selected conversations')"), 'evidence fallback');
    assert(await evaluate("document.querySelector('.assistant-answer').textContent.includes('one lossy conversation')"));
    assert.equal(await evaluate("performance.getEntriesByType('resource').filter(r=>/huggingface|mlc\.ai/.test(r.name)).length"), 0);
    await click('form .assistant-actions button[type="button"]');
    assert.equal(await evaluate("document.querySelectorAll('.assistant-reply').length"), 0);
    await navigate('/v1/resume/', 'Himanshu Kumar');
    assert(await evaluate("[...document.querySelectorAll('button')].some(b=>b.textContent==='Print or save as PDF')"));
    await send('Emulation.setEmulatedMedia', { media: 'print' });
    const printedQualifications = await evaluate("[...document.querySelectorAll('.resume-page .qualification-group')].map(group => ({title:group.querySelector('h2').textContent,top:group.getBoundingClientRect().top}))");
    assert.deepEqual(printedQualifications.map(group => group.title), ['Professional training', 'Education', 'Certifications']);
    assert(printedQualifications.every((group, index) => index === 0 || group.top > printedQualifications[index - 1].top), 'Printed qualifications must flow in the requested order');
    await send('Emulation.setEmulatedMedia', { media: '' });
    await navigate('/v0/projects/ctxsplice/', projects.ctxsplice.projectName);
    console.log('PASS: direct URLs, prefixed internal project link, résumé, legacy project and no-download assistant');

    // Test player geometry without fetching third-party video or running autoplay.
    await send('Network.enable');
    await send('Network.setBlockedURLs', { urls: ['*://www.youtube-nocookie.com/*'] });
    const videoProjects = ['beyondsnack', 'remplr', 'pathos', 'Job-Findr', 'currency-converter', 'jeopardy', 'elitekitchenfinds', 'remplr-veg'];
    for (const version of ['v1', 'v0']) {
      for (const id of videoProjects) {
        await navigate(`/${version}/projects/${id}/`, projects[id].projectName);
        assert.equal(await evaluate("document.querySelectorAll('.demo-video iframe').length"), 0);
        await click('.demo-video-frame button');
        await waitFor(() => evaluate("Boolean(document.querySelector('.demo-video iframe'))"), 'activated demo iframe');
        const videoSrc = await evaluate("document.querySelector('.demo-video iframe').src");
        // Resize the same active player; do not hide sizing bugs by remounting it.
        for (const width of [390, 768, 1440, 320]) {
          await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
          const size = await evaluate(`(() => {
            const frame = document.querySelector('.demo-video-frame');
            const iframe = frame.querySelector('iframe');
            const outer = frame.getBoundingClientRect(), inner = iframe.getBoundingClientRect();
            return { frameWidth: outer.width, frameHeight: outer.height,
              widthGap: Math.abs(frame.clientWidth - inner.width), heightGap: Math.abs(frame.clientHeight - inner.height),
              leftGap: Math.abs(inner.left - outer.left - frame.clientLeft), topGap: Math.abs(inner.top - outer.top - frame.clientTop),
              src: iframe.src, overflow: document.documentElement.scrollWidth > innerWidth };
          })()`);
          assert(size.frameWidth > 0 && Math.abs(size.frameWidth / size.frameHeight - 16 / 9) < .02, `Video aspect ratio: ${version}/${id} at ${width}`);
          assert(size.widthGap < 1 && size.heightGap < 1 && size.leftGap < 1 && size.topGap < 1, `Video must fill frame: ${version}/${id} at ${width}: ${JSON.stringify(size)}`);
          assert.equal(size.src, videoSrc, 'Resizing must retain the active player');
          if (version === 'v1') assert.equal(size.overflow, false, `Project overflow: ${id} at ${width}`);
        }
      }
    }
    await send('Network.setBlockedURLs', { urls: [] });
    console.log('PASS: all eight demo players fill their 16:9 frames through four viewport sizes in v1 and v0');

    await navigate('/v1/');
    assert(await evaluate("document.querySelector('#v1-earlier-experience').textContent.includes('final six months')"));
    assert(await evaluate("document.querySelector('#v1-story').textContent.includes('AWS Certified AI Practitioner') && document.querySelector('#v1-story').textContent.includes('ITIL 4 Foundation')"));
    assert(await evaluate("document.querySelector('#v1-story').textContent.includes('University Canada West') && document.querySelector('#v1-story').textContent.includes('Maharshi Dayanand University')"));
    for (const width of [390, 1440]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
      for (const reduced of [false, true]) {
        await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
        await evaluate("window.scrollTo({top:document.querySelector('#v1-contact').offsetTop,behavior:'instant'})");
        await waitFor(() => evaluate("Boolean(document.querySelector('.back-to-top'))"), 'back-to-top visibility');
        await click('.back-to-top');
        await waitFor(() => evaluate("scrollY < 2 && document.activeElement.id === 'page-top'"), 'back-to-top scroll and keyboard focus');
      }
    }
    await send('Emulation.setEmulatedMedia', { features: [] });
    // Repeated logo clicks must still work when the URL already ends in #page-top.
    for (let attempt = 0; attempt < 2; attempt++) {
      await evaluate("window.scrollTo({top:document.querySelector('#v1-contact').offsetTop,behavior:'instant'})");
      await click('.v1-nav-left a');
      await waitFor(() => evaluate("scrollY < 2 && location.hash === '#page-top'"), 'repeated logo return to top');
    }
    await navigate('/v1/projects/beyondsnack/', projects.beyondsnack.projectName);
    await click('.v1-nav-left a');
    await waitFor(() => evaluate("Boolean(document.querySelector('#portfolio-main')) && scrollY < 2"), 'project logo return to homepage top');
    console.log('PASS: earlier experience, qualifications, back-to-top, reduced motion and repeated logo navigation');

    for (const width of [320, 390, 768, 1024, 1440]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
      await navigate('/v1/');
      for (const theme of ['light', 'dark']) {
        await evaluate(`(() => { if (document.documentElement.dataset.theme !== ${JSON.stringify(theme)}) document.querySelector('.v1-theme-toggle').click(); })()`);
        await waitFor(() => evaluate(`document.documentElement.dataset.theme === ${JSON.stringify(theme)}`), 'theme toggle');
        assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'), `Overflow at ${width}px in ${theme}`);
        if (width <= 390) assert(await evaluate("document.querySelector('.v1-ai-hero').getBoundingClientRect().bottom < innerHeight"), `AI invitation below first screen at ${width}px`);
        if (process.env.BROWSER_ARTIFACTS && [390, 1440].includes(width)) {
          fs.mkdirSync(process.env.BROWSER_ARTIFACTS, { recursive: true });
          const { data } = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(process.env.BROWSER_ARTIFACTS, `home-${width}-${theme}.png`), Buffer.from(data, 'base64'));
        }
      }
    }
    console.log('PASS: five viewport widths, both themes, mobile AI invitation visible');
    await navigate('/v1/projects/not-a-project', 'Page not found.');
    console.log(`Browser smoke checks passed (base path: ${prefix || '/'}).`);
  } finally {
    client?.close();
    if (browser && browser.exitCode === null && browser.signalCode === null) {
      browser.kill('SIGTERM');
      await Promise.race([new Promise(resolve => browser.once('exit', resolve)), delay(3000)]);
      if (browser.exitCode === null && browser.signalCode === null) browser.kill('SIGKILL');
    }
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
    // Linux Chrome children can finish profile writes after the parent exits.
    // Retry transient ENOTEMPTY/EBUSY failures without masking a persistent error.
    await fs.promises.rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

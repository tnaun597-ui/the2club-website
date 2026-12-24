import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = 'http://127.0.0.1:4173';
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
let browser;
try {
  for (let attempt = 0; attempt < 40; attempt++) {
    try { const response = await fetch(base); if (response.ok) break; } catch {}
    if (attempt === 39) throw new Error('Vite preview never became available');
    await delay(500);
  }
  await mkdir('screenshots', { recursive: true });
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 375, 812]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'screenshots/' + name + '-home.png', fullPage: true });
    const headline = await page.getByRole('heading', { name: 'Earn Cashback While You Shop.' }).count();
    if (!headline) throw new Error(name + ': hero headline missing');
    const overflow = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth);
    if (overflow > 2) {
      const offenders = await page.evaluate(() => [...document.querySelectorAll('*')].map(el => ({ tag:el.tagName.toLowerCase(), className:typeof el.className==='string'?el.className:'', right:Math.round(el.getBoundingClientRect().right), left:Math.round(el.getBoundingClientRect().left) })).filter(x=>x.right>window.innerWidth+2||x.left< -2).slice(0,25));
      throw new Error(name + ': horizontal overflow ' + overflow + 'px; offending elements ' + JSON.stringify(offenders));
    }
    const consent = page.getByRole('checkbox', { name: /I agree to the Terms/ });
    if (await consent.isChecked() || await page.locator('a[href*="chromewebstore"]').count()) throw new Error('Consent must precede the listing link');
    await consent.check();
    const extension = page.getByRole('link', { name: /View Chrome Extension/ });
    const href = await extension.getAttribute('href');
    if (!href || !href.includes('chromewebstore.google.com/detail/')) throw new Error(name + ': missing direct Chrome listing link');
    const storeButton = page.getByRole('button', { name: 'Explore Stores' });
    await storeButton.click();
    await page.waitForFunction(() => {
      const el = document.querySelector('#stores');
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    }, null, { timeout: 5000 });
    for (const [route, heading] of [['/#/privacy','Privacy Policy'],['/#/terms','Terms of Service'],['/#/contact','Contact Us']]) {
      await page.goto(base + route.substring(1), { waitUntil: 'networkidle' });
      if (!(await page.getByRole('heading', { name: heading, exact: true }).count())) throw new Error(name + ': missing ' + heading);
    }
    await page.screenshot({ path: 'screenshots/' + name + '-contact.png', fullPage: true });
    if (errors.length) throw new Error(name + ': runtime exceptions: ' + errors.join('; '));
    console.log(name + ': browser checks passed; no overflow; navigation and legal pages present');
    await page.close();
  }
} finally { await browser?.close(); }

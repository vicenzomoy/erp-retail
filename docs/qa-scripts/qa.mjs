// Harness QA: node qa.mjs <step-file.mjs>
// step file: export default async (ctx) => { ... }
import { chromium } from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const BASE = 'http://127.0.0.1:8010';
const EVID = 'C:/laragon/www/erp-retail/docs/evidence';
fs.mkdirSync(EVID, { recursive: true });

const browser = await chromium.launch({
    executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    headless: true,
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'id-ID' });
const page = await context.newPage();
page.setDefaultTimeout(8000);
const consoleErrors = [];
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const ctx = {
    page,
    BASE,
    async login(role) {
        await context.clearCookies();
        await page.goto(`${BASE}/login`);
        await page.fill('input[name=email]', `${role}.demo@barawear.com`);
        await page.fill('input[name=password]', 'password');
        await Promise.all([page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 15000 }), page.click('button[type=submit]')]);
    },
    async go(p) {
        await page.goto(BASE + p);
        await page.waitForLoadState('networkidle');
    },
    async shot(name, opts = {}) {
        if (process.env.NOSHOT) return;
        const f = path.join(EVID, `${name}.png`);
        await page.screenshot({ path: f, fullPage: opts.fullPage ?? true });
        console.log('SHOT', f);
    },
    async text(sel = 'main') {
        const el = await page.$(sel);
        return (el ? await el.innerText() : await page.innerText('body')).replace(/\n{2,}/g, '\n');
    },
    // request langsung (API) memakai cookie & XSRF dari sesi browser
    async api(method, url, data = {}, headers = {}) {
        const cookies = await context.cookies();
        const xsrf = decodeURIComponent(cookies.find((c) => c.name === 'XSRF-TOKEN')?.value ?? '');
        const res = await context.request.fetch(BASE + url, {
            method,
            data,
            headers: { 'X-XSRF-TOKEN': xsrf, Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest', ...headers },
            maxRedirects: 0,
        });
        let body = await res.text();
        return { status: res.status(), location: res.headers()['location'], body: body.slice(0, 1500) };
    },
};

try {
    const mod = await import(pathToFileURL(path.resolve(process.argv[2])).href);
    await mod.default(ctx);
} catch (e) {
    console.error('ERROR', e.message);
    try { await ctx.shot('_last_error'); } catch {}
} finally {
    if (consoleErrors.length) console.log('PAGE_ERRORS', consoleErrors.slice(0, 5));
    await browser.close();
}

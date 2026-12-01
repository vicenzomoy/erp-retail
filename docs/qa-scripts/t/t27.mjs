export default async ({ login, go, shot, text, page, api }) => {
  await login('finance');
  await go('/accounting/journal-entries');
  const t = await text('main');
  console.log('JE LIST', t.slice(0, 1200));
  await shot('T-27a_daftar_jurnal');
  // cari link ke JE/COGS/0806
  const href = await page.$$eval('a', els => els.map(e => e.getAttribute('href')).filter(h => h && /COGS/.test(h)));
  console.log('HREFS', JSON.stringify(href.slice(0, 5)));
  const rows = await page.$$('tr');
  for (const r of rows) {
    const tx = await r.innerText();
    if (tx.includes('JE/COGS/0806')) { await r.click(); break; }
  }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  console.log('URL', page.url());
  console.log('JE', (await text('main')).slice(0, 1500));
  await shot('T-27b_jurnal_COGS_0806');
  await go('/accounting/general-ledger');
  await shot('T-27c_general_ledger');
};

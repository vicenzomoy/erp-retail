export default async ({ login, go, shot, text, page, api }) => {
  await login('cashier');
  await go('/pos/sessions/POS/0366');
  const posts = [];
  page.on('request', r => { if (r.method() === 'POST') posts.push(r.url()); });
  await page.locator('button', { hasText: 'Tutup Sesi' }).first().click();
  await page.waitForTimeout(500);
  const inp = page.locator('input[type=number]').first();
  const res = {};
  for (const v of ['719780', '719800']) {
    await inp.fill(v);
    await page.waitForTimeout(200);
    res[v] = await inp.evaluate(e => ({ valid: e.checkValidity(), msg: e.validationMessage }));
    await page.locator('button', { hasText: /^Tutup Sesi$/ }).last().click();
    await page.waitForTimeout(800);
  }
  console.log('UI VALIDITY', JSON.stringify(res), 'POSTS', JSON.stringify(posts));
  await shot('T-30b_tutup_sesi_ui_diblokir_step1000');
  // Tutup lewat request langsung (counted = expected cash 719.800), lalu ulangi Close
  const r1 = await api('POST', '/pos/sessions/POS/0366/close', { counted_cash: 719800 });
  const r2 = await api('POST', '/pos/sessions/POS/0366/close', { counted_cash: 719800 });
  console.log('CLOSE1', r1.status, r1.location, r1.body.slice(0, 200));
  console.log('CLOSE2', r2.status, r2.location, r2.body.slice(0, 200));
  await go('/pos/sessions/POS/0366');
  console.log('SES', (await text('main')).slice(0, 900));
  await shot('T-30c_laporan_penutupan_sesi');
  await page.setContent(`<pre style="font:13px monospace;padding:20px;white-space:pre-wrap">T-30 Tutup sesi POS/0366\n\nUI input counted cash (type=number step=1000):\n719780 -> ${JSON.stringify(res['719780'])}\n719800 -> ${JSON.stringify(res['719800'])}\nPOST terkirim dari UI: ${posts.length}\n\nPOST /pos/sessions/POS/0366/close {counted_cash: 719800} #1 => HTTP ${r1.status} -> ${r1.location}\nPOST /pos/sessions/POS/0366/close {counted_cash: 719800} #2 => HTTP ${r2.status} -> ${r2.location}</pre>`);
  await shot('T-30d_close_ganda');
};

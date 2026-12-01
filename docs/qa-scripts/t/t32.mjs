export default async ({ login, go, shot, text, page, api }) => {
  await login('cashier');
  await go('/pos/orders/create');
  const tile = page.locator('button', { hasText: 'CAP-OS-BLK' }).first();
  for (let i = 0; i < 13; i++) { await tile.click(); await page.waitForTimeout(120); }
  await page.waitForTimeout(500);
  const t = await text('main');
  const k = t.indexOf('Keranjang');
  console.log('CART', t.slice(k, k + 900));
  await shot('T-32a_keranjang_maks_12_topi');
  const inputs = await page.$$eval('input', els => els.map((e, i) => `${i}|${e.type}|${e.value}|${e.max||''}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const r = await api('POST', '/pos/orders', { pos_session_id: 'POS/0366', customer_id: null, payment_method: 'cash', cash_tendered: 2000000, lines: [{ variant_sku: 'CAP-OS-BLK', qty: 13 }] });
  console.log('API', r.status, r.location, r.body.slice(0, 500));
  await page.setContent(`<pre style="font:13px monospace;padding:20px;white-space:pre-wrap">T-32 Jual 13 CAP-OS-BLK dari TOKO-PKU (stok 12) — cashier.demo (customer_id null), sesi POS/0366\n\nPOST /pos/orders {lines:[{CAP-OS-BLK, qty 13}], cash, tendered 2.000.000}\n=> HTTP ${r.status} ${r.location ?? ''}\n${r.body.slice(0, 500)}</pre>`);
  await shot('T-32b_api_jual_13_ditolak');
};

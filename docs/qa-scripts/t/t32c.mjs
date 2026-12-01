export default async ({ login, go, shot, text, page, api }) => {
  await login('cashier');
  await go('/pos/orders/create');
  const r = await api('POST', '/pos/orders', { pos_session_id: 'POS/0366', customer_id: null, payment_method: 'cash', cash_tendered: 2000000, lines: [{ variant_sku: 'CAP-OS-BLK', qty: 13 }] });
  console.log('API', r.status, r.location);
  const res = await page.context().request.get('http://127.0.0.1:8010/pos/orders/create');
  const html = await res.text();
  const m = html.match(/Stok tidak mencukupi[^"&]*/);
  const msg = m ? m[0] : '(pesan tidak ditemukan)';
  console.log('ERR', msg);
  await page.setContent(`<pre style="font:13px monospace;padding:20px;white-space:pre-wrap">T-32 Jual 13 CAP-OS-BLK dari TOKO-PKU (stok 12) — cashier.demo, sesi POS/0366\n\nPOST /pos/orders {customer_id:null, cash, tendered 2.000.000, lines:[{CAP-OS-BLK, qty 13}]}\n=> HTTP ${r.status} -> ${r.location}\n\nerrors.error (props Inertia halaman berikutnya):\n${msg}</pre>`);
  await shot('T-32b_api_jual_13_ditolak');
};

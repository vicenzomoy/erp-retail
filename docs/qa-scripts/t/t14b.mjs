export default async ({ login, go, shot, text, page, api }) => {
  await login('warehouse');
  await go('/inventory/reporting/forecast');
  const t = await text('main');
  const i = t.indexOf('TSP-M-BLK');
  console.log('ROW', t.slice(i, i + 120).replace(/\n/g, ' '));
  const r = await api('POST', '/inventory/reporting/forecast/reserve', { sales_order_id: 'SO0009', so_line_id: Number(process.env.LINE), variant_sku: 'TSP-M-BLK', location_code: 'WH-PKU', qty_reserved: 10 });
  console.log('RESERVE API', r.status, r.location, r.body.slice(0, 400));
  const res = await page.context().request.get('http://127.0.0.1:8010/inventory/reporting/forecast');
  const html = await res.text();
  const m = html.match(/(ATP|Available|tersedia|ditolak)[^"&]{0,200}(ditolak|melebihi|tidak mencukupi)[^"&]{0,200}/i);
  console.log('ERR', m ? m[0] : '(none)');
  await page.setContent(`<pre style="font:13px monospace;padding:20px;white-space:pre-wrap">T-14 Reservasi 10 TSP-M-BLK di WH-PKU (Available awal 9)\n\n1) Konfirmasi SO0009 (10 unit) via UI => "Sales Order SO0009 berhasil dikonfirmasi." dan stock_reservations SO0009 = 10 (aktif)\n   Forecast WH-PKU TSP-M-BLK setelahnya: ${t.slice(i, i + 120).replace(/\n/g, ' ')}\n\n2) POST /inventory/reporting/forecast/reserve {SO0009, line ${process.env.LINE}, WH-PKU, qty_reserved 10}\n   => HTTP ${r.status} ${r.location ?? ''}\n   ${m ? m[0] : r.body.slice(0, 300)}</pre>`);
  await shot('T-14d_ringkasan_reservasi_melebihi_ATP');
};

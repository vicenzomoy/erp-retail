export default async ({ login, go, shot, text, page, api }) => {
  await login('finance');
  await go('/accounting/bills/create?purchase_order_id=PO0008');
  const q = page.locator('input[type=number]').first();
  await q.fill('10');
  await page.waitForTimeout(300);
  console.log('QTY after fill', await q.inputValue());
  console.log('TOT', (await text('main')).split('\n').filter(l => /Total Tagihan|Subtotal|PPN \(/.test(l) || /^Rp/.test(l)).slice(-6).join(' | '));
  await shot('T-24a_bill_10_unit_ui');
  await page.locator('button', { hasText: 'Simpan & Posting Tagihan' }).click();
  await page.waitForTimeout(1500);
  console.log('URL', page.url());
  console.log('AFTER', (await text('main')).slice(0, 600));
  await shot('T-24b_bill_10_unit_ui_hasil');
  const r = await api('POST', '/accounting/bills', { purchase_order_id: 'PO0008', auto_post: true, lines: [{ variant_sku: 'JNS-30-BLU', qty_billed: 10, unit_price: 168000 }] });
  console.log('API', r.status, r.location, r.body.slice(0, 600));
  await page.setContent(`<pre style="font:13px monospace;padding:20px;white-space:pre-wrap">T-24 Vendor Bill 10 unit, accepted hanya 8 (PO0008 / WH-PKU/IN/0002)\n\nPOST /accounting/bills {PO0008, auto_post, JNS-30-BLU qty_billed 10 @168.000}\n=> HTTP ${r.status} ${r.location ?? ''}\n${r.body.slice(0, 600)}</pre>`);
  await shot('T-24c_bill_10_unit_api_ditolak');
};

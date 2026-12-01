export default async ({ login, go, shot, text, page }) => {
  await login('warehouse');
  await go('/inventory/products/TSP-M-BLK');
  await page.getByText('Atribut & Pengaturan Harga (T-08)').click();
  await page.waitForTimeout(300);
  console.log('M BEFORE', (await text('main')).slice(0, 1200));
  await shot('T-08a_TSP-M-BLK_sebelum');
  await go('/inventory/products/TSP-L-BLK');
  await page.getByText('Edit Atribut Varian (T-08)').click();
  await page.waitForTimeout(500);
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.name||e.id}|${e.type}|${e.value}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const labels = await page.$$eval('label', els => els.map(e => e.innerText.trim()));
  console.log('LABELS', JSON.stringify(labels));
  await shot('T-08b_form_edit_TSP-L-BLK');
};

export default async ({ login, go, shot, text, page }) => {
  await login('warehouse');
  await go('/inventory/returns/RET-0001');
  console.log('INSP', (await text('main')).slice(0, 1000));
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.name||e.id}|${e.type}|${e.value}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  await shot('T-33c_inspeksi_retur_gudang');
};

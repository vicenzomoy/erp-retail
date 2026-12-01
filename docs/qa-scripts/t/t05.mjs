export default async ({ login, go, shot, text, page }) => {
  await login('sales');
  await go('/sales/customers/C001');
  console.log('T05', (await text('body')).slice(0, 1800));
  await shot('T-05_form_pelanggan_C001');
  const btns = await page.$$eval('button, a', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  const inputs = await page.$$eval('input,select', els => els.map(e => `${e.name||e.id}|${e.type}|${e.value}`));
  console.log('INPUTS', JSON.stringify(inputs));
};

export default async ({ login, go, shot, text, page }) => {
  await login('sales');
  await go('/crm/leads/L0007');
  await page.getByText('Buat Penawaran (Quotation)').click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  console.log('URL', page.url());
  console.log('FORM', (await text('main')).slice(0, 2000));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.name||e.id}|${e.type}|${e.value}`));
  console.log('INPUTS', JSON.stringify(inputs));
  await shot('T-09c_form_quotation_dari_lead');
};

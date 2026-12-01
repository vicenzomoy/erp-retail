export default async ({ login, go, shot, text, page }) => {
  await login('sales');
  await go('/crm/pipeline');
  await shot('T-09a_pipeline_sebelum_konversi');
  await go('/crm/leads/L0007');
  console.log('LEAD', (await text('main')).slice(0, 1500));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  await shot('T-09b_lead_L0007_sebelum');
};

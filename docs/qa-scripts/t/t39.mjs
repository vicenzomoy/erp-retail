export default async ({ login, go, shot, text, page }) => {
  await login('owner');
  await go('/sales/orders/SO0009');
  await shot('T-39a_SO0009_smart_buttons');
  await go('/inventory/deliveries/' + encodeURIComponent('WH-PKU/OUT/0002'));
  await shot('T-39b_DO_OUT0002_relasi');
  await go('/accounting/invoices/INV/2026/12/0001');
  await shot('T-39c_invoice_relasi');
  await go('/auditor');
  console.log('AUD', (await text('main')).slice(0, 1500));
  await shot('T-39d_audit_trail');
};

// Public URLs only. Never put Brevo API keys or private credentials here.
export const leadConfig = {
  newsletterFormUrl:'https://061213bc.sibforms.com/serve/MUIFAHgiarKES19s5cJvdoHWd9K3o0KB50jkM2cMHVUZ3WwNZHSXEivchzgpAnhFqMAgvhNyPmUQtTFr5jf8URMgGHvSHcmPrZm-wb5k_fSDYmFjLNqjugj7mIizBdkoatm7h_E4nRQxjYcW6fyR4EMEzP7ynO9UPI-S_TdTm0iXRh38ccV1TH1XNE7u_OATW4v9CbhP9oa5NYktTg==',
  calendarFormUrl:'',
  strategyFormUrl:'',
  blueprintPaymentUrl:'',
};
export function publicHttps(value) {
  if (!value) return '';
  const u = new URL(value);
  if (u.protocol !== 'https:' || u.username || u.password) throw new Error('Public links must use HTTPS without credentials.');
  return u.href;
}

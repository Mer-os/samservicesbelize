import { site } from "./site";

// Tiny vanilla script, independent of React, so the quote form and menu work
// even in the static preview. In production it also saves the request via
// /api/quote (Neon) before handing off to WhatsApp.
export const siteScript = `(() => {
  const WA = ${JSON.stringify(site.whatsapp.number)};
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('.menu a');
    if (a) { const d = a.closest('details'); if (d) d.open = false; }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('details.menu[open]').forEach(d => d.open = false);
  });
  const form = document.querySelector('form[data-quote]');
  if (!form) return;
  const status = form.querySelector('[data-status]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    const services = new FormData(form).getAll('service').join(', ');
    const lines = [
      'Quote request from samservicesbelize.com',
      '',
      'Name: ' + data.name,
      'Phone: ' + data.phone,
      services ? 'Work: ' + services : '',
      data.location ? 'Location: ' + data.location : '',
      data.timing ? 'When: ' + data.timing : '',
      '',
      data.details || ''
    ].filter((l, i, arr) => l !== '' || (arr[i-1] && arr[i-1] !== ''));
    const text = lines.join('\\n');
    const href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
    const link = form.querySelector('[data-wa-link]');
    if (link) link.href = href;
    if (status) status.hidden = false;
    // Open WhatsApp synchronously (inside the click) so popup blockers allow it.
    window.open(href, '_blank', 'noopener');
    if (form.dataset.api === '1') {
      fetch('/api/quote', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...data, service: services }) }).catch(() => {});
    }
  });
})();`;

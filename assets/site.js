// Small helpers: topic filters, forms, the announcement bar and sale end dates. The site works without them.
{
  const today = new Date(), pad = n => String(n).padStart(2, '0');
  const now = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  document.querySelectorAll('[data-ends]').forEach(e => { if (e.dataset.ends < now) e.remove(); });

  const bar = document.querySelector('.announce');
  if (bar) {
    const key = 'closed:' + bar.textContent.trim();
    try { if (localStorage.getItem(key)) bar.remove(); } catch {}
    bar.querySelector('button').addEventListener('click', () => { bar.remove(); try { localStorage.setItem(key, 1); } catch {} });
  }

  // Videos load from YouTube only after someone presses play.
  document.querySelectorAll('a[data-yt]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const box = document.createElement('div'), f = document.createElement('iframe');
    box.className = 'player';
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(a.dataset.yt)}?autoplay=1`;
    f.title = a.dataset.title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    box.append(f); a.replaceWith(box); f.focus();
  }));

  document.querySelectorAll('.chips').forEach(box => {
    const items = box.parentElement.querySelectorAll('[data-filter] > *');
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      items.forEach(i => { i.hidden = b.dataset.f && i.dataset.topic !== b.dataset.f; });
    });
  });

  // Until a form service is connected in Site settings, forms open a ready-to-send email instead.
  document.querySelectorAll('form[data-mail]').forEach(f => f.addEventListener('submit', e => {
    if (f.getAttribute('action')) return;
    e.preventDefault();
    const to = document.querySelector('footer a[href^="mailto:"]').textContent;
    const body = [...new FormData(f)].map(([k, v]) => `${k}: ${v}`).join('\n');
    f.querySelector('.done').textContent = `Your email app should open with a message to ${to}. Press send to finish.`;
    location.href = `mailto:${to}?subject=${encodeURIComponent(f.dataset.mail)}&body=${encodeURIComponent(body)}`;
  }));
}

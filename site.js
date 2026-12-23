{
  /* e-mail: put together at runtime, as on the live site, so the served files never hold the address */
  const addr = ['ko', 'vacs', '.marc', 'ell', '99'].join('') + String.fromCharCode(64) + ['gm', 'ail', '.', 'com'].join('');
  /* a mail link does nothing on a computer without a mail program, so every click also shows the address, a copy button and Gmail */
  const letter = document.getElementById('letter'), gmail = letter.querySelector('[data-gmail]');
  document.getElementById('letter-a').textContent = addr;
  const help = (subject, from) => {
    gmail.href = 'https://mail.google.com/mail/?' + new URLSearchParams({ to: addr, su: subject, tf: 'cm' });
    if (!letter.showPopover) return;
    if (!letter.matches(':popover-open')) letter.showPopover({ source: from }); // Tab goes on from the button that opened it
    letter.focus({ preventScroll: true });
  };
  for (const a of document.querySelectorAll('[data-mail]')) {
    if ('show' in a.dataset) a.textContent = addr;
    const arm = () => {
      const s = a.dataset.mail;
      a.href = String.fromCharCode(109, 97, 105, 108, 116, 111, 58) + addr + (s ? '?subject=' + encodeURIComponent(s) : '');
    };
    for (const e of ['mouseenter', 'focus', 'touchstart', 'click']) a.addEventListener(e, arm, { once: true, passive: true });
    a.addEventListener('click', () => help(a.dataset.mail, a));
  }
  for (const b of document.querySelectorAll('[data-copy]')) {
    const was = b.textContent, said = document.createElement('span'); // read out, and the button keeps its width
    said.className = 'vh'; said.setAttribute('role', 'status'); b.after(said);
    b.addEventListener('click', async () => {
      b.style.minWidth = b.offsetWidth + 'px';
      const t = document.getElementById(b.dataset.copy).textContent.trim();
      try { await navigator.clipboard.writeText(t); b.textContent = b.dataset.done; }
      catch { b.textContent = b.dataset.fail; }
      said.textContent = b.textContent;
      setTimeout(() => { b.textContent = was; said.textContent = ''; }, 2400);
    });
  }
  /* the footer's year: the first one stays, the current one follows by itself, 2026-2027 and so on */
  for (const y of document.querySelectorAll('[data-since]')) {
    const now = new Date().getFullYear();
    if (now > +y.dataset.since) y.textContent = y.dataset.since + '-' + now;
  }
  /* without a mouse the portrait's frame effect plays once, when the picture comes into view */
  if (matchMedia('(hover: none)').matches) {
    const near = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) { near.unobserve(e.target); e.target.classList.add('on'); }
    }, { threshold: .7 });
    for (const f of document.querySelectorAll('.frame')) near.observe(f);
  }
  /* the phone menu closes when a link in it is followed to a place on the same page */
  document.getElementById('menu').addEventListener('click', e => {
    if (e.currentTarget.hidePopover && e.target.closest('a') && e.currentTarget.matches(':popover-open')) e.currentTarget.hidePopover();
  });
  /* the map's arcs draw themselves once, when they come into view; without script they are simply there */
  const way = document.querySelector('.way');
  if (way && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    way.classList.add('wait');
    const seen = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { seen.disconnect(); way.classList.remove('wait'); }
    }, { rootMargin: '0px 0px -25% 0px' });
    seen.observe(way);
  }
  /* universities and pins light each other up */
  const towns = document.querySelectorAll('[data-city]');
  for (const a of towns) for (const [ev, on] of [['mouseenter', true], ['mouseleave', false]])
    a.addEventListener(ev, () => { for (const b of towns) if (b.dataset.city === a.dataset.city) b.classList.toggle('lit', on); });
}

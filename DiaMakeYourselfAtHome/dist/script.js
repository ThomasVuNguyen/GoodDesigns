// Interactions from the original page: mobile menu, trailer button, Past Issues carousel, scroll reveals.
(() => {
  const toggle = document.querySelector('[aria-controls="mobile-navigation-menu"]');
  const menu = document.getElementById('mobile-navigation-menu');
  const pill = toggle && toggle.closest('.site-nav-pill');
  const icon = toggle && toggle.querySelector('svg');
  const items = menu ? [...menu.querySelectorAll('li, .pb-24 > *')] : [];

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    pill.style.height = open ? 'calc(100svh - 20px)' : '52px';
    icon.style.transform = open ? 'rotate(-45deg)' : 'none';
    menu.classList.toggle('pointer-events-none', !open);
    menu.style.opacity = open ? '1' : '0';
    menu.style.height = open ? '50px' : '0px';
    items.forEach((el, i) => {
      el.style.transitionDelay = open ? `${0.15 + i * 0.05}s` : '0s';
      el.style.opacity = open ? '1' : '0';
      el.style.filter = open ? 'blur(0px)' : 'blur(5px)';
    });
  }
  if (toggle && menu && pill) {
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); } });
  }

  const trailer = document.querySelector('button[title="Watch the trailer video"]');
  if (trailer) trailer.addEventListener('click', () => window.open('https://www.youtube.com/watch?v=4xgx4k83zzc', '_blank', 'noopener'));

  // Past Issues: arrow buttons page the snap list by one card and disable at either end.
  const prev = document.querySelector('button[aria-label="Earlier issues"]');
  const next = document.querySelector('button[aria-label="More issues"]');
  const list = prev && prev.closest('section').querySelector('ul');
  if (list) {
    const step = () => { const li = list.querySelector('li'); return li ? li.getBoundingClientRect().width + parseFloat(getComputedStyle(list).columnGap || 0) : list.clientWidth; };
    const sync = () => {
      prev.disabled = list.scrollLeft <= 1;
      next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
    };
    prev.addEventListener('click', () => list.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => list.scrollBy({ left: step(), behavior: 'smooth' }));
    list.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  // Elements the original faded in when they entered the viewport.
  const reveals = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('is-hidden'); io.unobserve(e.target); } }), { threshold: 0 });
    reveals.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('is-hidden'); io.observe(el); } });
  }

  // Autoplay can be refused before the first interaction; retry quietly.
  document.querySelectorAll('video[autoplay]').forEach((v) => { v.muted = true; const p = v.play(); if (p) p.catch(() => {}); });
})();

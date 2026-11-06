// Interactions from the original page: the collapsing "Dia Weekly" masthead, ticking clock, metadata marquee,
// rolling issue/version digits, Lottie globe, scroll reveals and the "View All Release Notes" expansion.
(() => {
  const $ = (sel) => document.querySelector(sel);
  const cls = (...tokens) => tokens.map((t) => `[class~="${t}"]`).join('');
  const clamp = (v) => Math.max(0, Math.min(1, v));

  // Masthead. Mobile pieces finish collapsing after 75px of scroll, desktop pieces after 300px.
  const parts = {
    mCard: $(cls('1100:hidden', 'fixed', 'left-7')),
    dCard: $(cls('hidden', '1100:block', 'fixed', 'right-10')),
    mBg: $(cls('1100:hidden', 'fixed', 'h-150')),
    mRule: $(cls('1100:hidden', 'fixed', 'border-b', 'pointer-events-none')),
    dBg: $(cls('hidden', '1100:block', 'fixed', 'h-100')),
    mLogoWrap: $(cls('fixed', 'top-10', 'z-10', 'will-change-transform')),
    mLogo: $(cls('mt-24', 'text-center', 'origin-top')),
    mTagline: $(cls('gap-15', '1100:mt-110')),
    dMeta: $('aside' + cls('fixed', 'top-0', 'left-10')),
    dLogo: $(cls('fixed', 'z-10', 'top-0', 'left-1/2')),
    dTagline: $(cls('gap-15', 'fixed', 'top-110')),
  };
  function masthead() {
    const y = Math.max(0, scrollY), p1 = clamp(y / 75), p2 = clamp(y / 300);
    const s = (el, css) => el && Object.assign(el.style, css);
    s(parts.mCard, { top: `${185 - 121 * p1}px` });
    s(parts.dCard, { top: `${100 - 37 * p2}px` });
    s(parts.mBg, { transform: `scaleY(${1 - 0.58 * p1})` });
    s(parts.mRule, { opacity: String(clamp(y / 50)), transform: `translateY(${150 - 87 * p1}px)` });
    s(parts.dBg, { transform: `scaleY(${1 - 0.37 * p2})` });
    s(parts.mLogoWrap, { transform: `translateY(${10 - 40 * p1}px)` });
    s(parts.mLogo, { transform: `scale(${1 - 0.43 * p1})` });
    s(parts.mTagline, { opacity: String(1 - p1), transform: `translateY(${-30 * p1}px)` });
    s(parts.dMeta, { transform: `translateY(${60 - 37 * p2}px)` });
    s(parts.dLogo, { transform: `translateX(-50%) scale(${1 - 0.43 * p2})` });
    s(parts.dTagline, { opacity: String(clamp(1 - y / 135)), transform: `translateY(${-37 * p2}px)` });
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; masthead(); }); } }, { passive: true });
  addEventListener('resize', masthead);
  masthead();

  // Clock hand and marquee loop with CSS animations.
  document.querySelectorAll('div[style*="rotate("]').forEach((el) => { el.style.transform = ''; el.classList.add('dw-clock'); });
  document.querySelectorAll('aside div.shrink-0.flex[style*="translateX"]').forEach((el) => { el.style.transform = ''; el.classList.add('dw-marquee'); });

  // Digit rollers: every copy of "Issue No." / "App Version" uses the digits shown in the desktop copy, rolling up from 0.
  const rollers = [...document.querySelectorAll('span.flex.flex-col.absolute.h-18')];
  const perCopy = 7;
  const targets = rollers.slice(-perCopy).map((r) => r.style.transform || 'none');
  rollers.forEach((r, i) => { r.classList.add('dw-roller'); r.style.transform = 'none'; r.dataset.target = targets[i % perCopy]; });
  requestAnimationFrame(() => requestAnimationFrame(() => rollers.forEach((r) => { r.style.transform = r.dataset.target; })));

  // Globe icon (Lottie, plays frames 20–50 on a loop).
  if (window.lottie) {
    document.querySelectorAll('svg[viewBox="0 0 200 200"]').forEach((svg) => {
      if (!svg.querySelector('clipPath[id^="__lottie_element"]')) return;
      const box = svg.parentElement; svg.remove();
      lottie.loadAnimation({ container: box, renderer: 'svg', loop: true, autoplay: true, path: 'assets/lottie/globe.json' });
    });
  }

  // Elements the original faded in when they entered the viewport.
  const io = 'IntersectionObserver' in window && new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.remove('is-hidden'); io.unobserve(e.target); }
  }), { threshold: 0 });
  const watchReveals = (root) => root.querySelectorAll('[data-reveal]').forEach((el) => {
    if (io && el.getBoundingClientRect().top > innerHeight) { el.classList.add('is-hidden'); io.observe(el); }
  });
  watchReveals(document);

  // "View All Release Notes +" swaps in the full issue list captured from the live page.
  const all = document.getElementById('all-issues');
  const viewAll = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('View All Release Notes'));
  if (all && viewAll) viewAll.addEventListener('click', () => {
    const section = viewAll.parentElement.parentElement;
    const current = section.querySelectorAll('a').length;
    const next = all.content.firstElementChild.cloneNode(true);
    section.replaceWith(next);
    [...next.querySelectorAll('a')].slice(current).forEach((a, i) => {
      const card = a.parentElement;
      card.style.opacity = '0'; card.style.transition = `opacity 0.6s ease ${Math.min(i, 8) * 0.06}s`;
      requestAnimationFrame(() => requestAnimationFrame(() => { card.style.opacity = '1'; }));
    });
  });

  document.querySelectorAll('video[autoplay]').forEach((v) => { v.muted = true; const p = v.play(); if (p) p.catch(() => {}); });
})();

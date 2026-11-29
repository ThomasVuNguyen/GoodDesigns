/*
  The Browser Company careers page: local runtime.
  Replaces the source's Next.js + framer-motion bundle with the behaviour observed on
  https://www.thebrowser.company/careers (captured 2026-11-28):

    - Lottie marks: the ambient seal (loops at 0.5x, 2x on hover) and five footer marks
    - Theme toggle: body.dark, the bcny-dark-mode cookie, prefers-color-scheme fallback
    - Pixel trail: 10px cells that fade over 500ms under a fine pointer
    - Mobile menu (below 1000px): blue clip-path sheet with staggered groups
    - FAQ accordion: one answer open at a time, animated height
    - Reveal: elements fade in once as they enter the viewport
*/
(() => {
  const body = document.body;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  /* ---------- Theme ---------- */
  const COOKIE = 'bcny-dark-mode';
  const readCookie = () => {
    const c = document.cookie.split(';').find((x) => x.trim().startsWith(COOKIE + '='));
    return c ? c.split('=')[1] === 'true' : null;
  };
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  let isDark = readCookie() ?? matchMedia('(prefers-color-scheme: dark)').matches;
  const applyTheme = () => {
    body.classList.toggle('dark', isDark);
    if (themeMeta) themeMeta.content = isDark ? '#1B1B1B' : '#EEEEE7';
    mountAllLotties();
  };
  const setDark = (value) => {
    isDark = value;
    document.cookie = `${COOKIE}=${value}; path=/; max-age=${31 * 86400}`;
    applyTheme();
  };
  const themeButton = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Theme');
  themeButton?.addEventListener('click', () => setDark(!isDark));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (readCookie() === null) { isDark = e.matches; applyTheme(); }
  });

  /* ---------- Lottie ---------- */
  // Each mark has a black (light theme) and white (dark theme) file; the menu seal is always white.
  const lottieFile = (name) => {
    if (name === 'ambient-white') return 'ambient-dark';
    return `${name}-${isDark ? 'dark' : 'light'}`;
  };
  const cache = new Map();
  const loadData = (file) => {
    if (!cache.has(file)) cache.set(file, fetch(`assets/lottie/${file}.json`).then((r) => r.json()));
    return cache.get(file);
  };
  const players = new Map();
  function mountLottie(el) {
    if (!window.lottie) return;
    const file = lottieFile(el.dataset.lottie);
    if (el.dataset.file === file) return;
    el.dataset.file = file;
    loadData(file).then((data) => {
      if (el.dataset.file !== file) return;
      players.get(el)?.destroy();
      el.innerHTML = '';
      const hover = el.hasAttribute('data-lottie-hover');
      const anim = lottie.loadAnimation({
        container: el, renderer: 'svg', loop: true, autoplay: !reduceMotion,
        animationData: structuredClone(data),
      });
      if (reduceMotion) anim.goToAndStop(0, true);
      anim.setSpeed(hover ? (el.matches(':hover') ? 2 : 0.5) : 1);
      players.set(el, anim);
    });
  }
  function mountAllLotties() { document.querySelectorAll('[data-lottie]').forEach(mountLottie); }
  document.querySelectorAll('[data-lottie-hover]').forEach((el) => {
    el.addEventListener('mouseenter', () => players.get(el)?.setSpeed(2));
    el.addEventListener('mouseleave', () => players.get(el)?.setSpeed(0.5));
  });

  /* ---------- Pixel trail ---------- */
  const canvas = document.querySelector('canvas');
  const trailHost = canvas?.parentElement;
  const cells = new Map();
  const PIXEL = 10, FADE = 500;
  let raf = 0;
  const sizeCanvas = () => {
    if (!canvas) return;
    const w = trailHost.offsetWidth, h = trailHost.offsetHeight;
    canvas.width = w; canvas.height = h;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  };
  const draw = () => {
    const ctx = canvas.getContext('2d');
    const now = Date.now();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = menuOpen ? '#EEEEE7' : '#0C50FF';
    cells.forEach((c, key) => {
      const t = now - c.start;
      if (t >= FADE) { cells.delete(key); return; }
      ctx.globalAlpha = 1 - t / FADE;
      ctx.fillRect(c.x * PIXEL, c.y * PIXEL, PIXEL, PIXEL);
    });
    raf = cells.size ? requestAnimationFrame(draw) : 0;
  };
  if (canvas) {
    sizeCanvas();
    new ResizeObserver(sizeCanvas).observe(trailHost);
    if (finePointer) {
      addEventListener('mousemove', (e) => {
        const x = Math.floor(e.clientX / PIXEL), y = Math.floor(e.clientY / PIXEL);
        if (x < 0 || y < 0 || x >= Math.ceil(canvas.width / PIXEL) || y >= Math.ceil(canvas.height / PIXEL)) return;
        cells.set(`${x}-${y}`, { x, y, start: Date.now() });
        if (!raf) raf = requestAnimationFrame(draw);
      });
    }
  }

  /* ---------- Mobile menu ---------- */
  const menu = document.getElementById('mobile-navigation-menu');
  const menuButton = document.querySelector('[aria-controls="mobile-navigation-menu"]');
  const menuButtonWrap = menuButton?.parentElement;
  const menuLabel = menuButton?.querySelector('.block');
  const menuItems = menu ? [...menu.querySelectorAll('[data-menu-item]')] : [];
  const menuHome = menu?.querySelector('a');
  let menuOpen = false, labelTimer = 0;

  function setMenu(open, { returnFocus = false } = {}) {
    if (!menu || open === menuOpen) return;
    menuOpen = open;
    menu.style.clipPath = open ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)';
    menu.classList.toggle('pointer-events-none', !open);
    menu.classList.toggle('menu-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menu.toggleAttribute('inert', !open);
    menuItems.forEach((el, i) => { el.style.transitionDelay = open ? `${0.4 + i * 0.05}s` : '0s'; });
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    menuButtonWrap.classList.toggle('text-white', open);
    menuButtonWrap.classList.toggle('text-color-text', !open);
    body.style.overflow = open ? 'hidden' : '';
    // Label: fade out, swap, fade in; the button width follows the new label.
    clearTimeout(labelTimer);
    menuLabel.style.opacity = '0';
    labelTimer = setTimeout(() => {
      menuLabel.textContent = open ? 'Close' : 'Menu';
      menuButton.style.width = menuLabel.parentElement.getBoundingClientRect().width + 'px';
      menuLabel.style.opacity = '1';
    }, reduceMotion ? 0 : 200);
    if (open) setTimeout(() => menuHome?.focus(), 100);
    else if (returnFocus) menuButton.focus();
  }
  menuButton?.addEventListener('click', () => setMenu(!menuOpen));
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false, { returnFocus: true })));
  addEventListener('keydown', (e) => { if (menuOpen && e.key === 'Escape') setMenu(false, { returnFocus: true }); });
  addEventListener('resize', () => { if (menuOpen && innerWidth >= 800) setMenu(false); });

  /* ---------- FAQ accordion ---------- */
  const faqButtons = [...document.querySelectorAll('button[aria-controls^="faq-content-"]')];
  const panel = (btn) => document.getElementById(btn.getAttribute('aria-controls'));
  const label = (btn) => btn.lastElementChild;
  let openFaq = null;
  function renderFaq() {
    faqButtons.forEach((btn) => {
      const open = btn === openFaq;
      const p = panel(btn);
      btn.setAttribute('aria-expanded', String(open));
      p.setAttribute('aria-hidden', String(!open));
      p.toggleAttribute('inert', !open);
      p.style.height = open ? p.firstElementChild.getBoundingClientRect().height + 'px' : '0px';
      const l = label(btn);
      l.classList.toggle('opacity-0', open);
      l.classList.toggle('supports-mouse:opacity-0', !open);
      l.classList.toggle('supports-mouse:group-hover:opacity-100', !open);
    });
  }
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => { openFaq = openFaq === btn ? null : btn; renderFaq(); });
    panel(btn).querySelector('button.mono-link')?.addEventListener('click', () => { openFaq = null; renderFaq(); });
  });
  addEventListener('resize', () => { if (openFaq) renderFaq(); });

  /* ---------- Reveal ---------- */
  const motions = [...document.querySelectorAll('[data-motion]')];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    motions.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting)
        .sort((a, b) => motions.indexOf(a.target) - motions.indexOf(b.target))
        .forEach((e, i) => {
          io.unobserve(e.target);
          setTimeout(() => e.target.classList.add('is-in'), i * 50);
        });
    }, { threshold: 0 });
    motions.forEach((el) => io.observe(el));
    // Elements that never lay out (display:none at this width) reveal immediately,
    // so they are visible if the viewport later changes.
    motions.forEach((el) => { if (!el.getClientRects().length) el.classList.add('is-in'); });
  }

  applyTheme();
})();

/* Keep native selection/copy behavior; paint heading selection backgrounds below all lines. */
(function () {
  'use strict';
  if (window.FalHeadingSelection || document.documentElement.classList.contains('wf-design-mode')) return;
  window.FalHeadingSelection = true;
  const style = document.createElement('style');
  style.textContent = `
    .fal-selection-sage::selection { background-color:#E5ECE7; color:#000; }
    .fal-selection-host { isolation:isolate; }
    .fal-selection-static { position:relative; }
    .fal-selection-host::selection,.fal-selection-host *::selection { background:transparent; color:#000; }
    .fal-selection-paint { position:absolute; z-index:-1; display:block; margin:0; padding:0; border:0; border-radius:0; background:#99EDFF; pointer-events:none; user-select:none; }
  `;
  document.head.append(style);
  const active = new Map();
  const sage = new Set();
  let frame = 0;
  // Resolve transparent ancestors too: text often sits inside a cyan section.
  function selectionColor(element) {
    let rgb = [0, 0, 0], alpha = 0;
    for (let el = element; el && alpha < .999; el = el.parentElement) {
      const css = getComputedStyle(el);
      // A background image has no single background color to compare reliably.
      if (css.backgroundImage !== 'none') return '#99EDFF';
      const match = css.backgroundColor.match(/^rgba?\(([^)]+)\)$/);
      if (!match) continue;
      const values = match[1].split(/[,\s/]+/).map(Number);
      const opacity = values.length > 3 ? values[3] : 1;
      rgb = rgb.map((channel, i) => channel + values[i] * opacity * (1 - alpha));
      alpha += opacity * (1 - alpha);
    }
    rgb = rgb.map(channel => Math.round(channel + 255 * (1 - alpha)));
    return rgb.every((channel, i) => Math.abs(channel - [153, 237, 255][i]) <= 1) ? '#E5ECE7' : '#99EDFF';
  }
  function updateNativeSelection(ranges, colors) {
    const next = new Set();
    const visit = node => {
      const parent = node.parentElement;
      if (!node.textContent || !parent || parent.closest('.fal-selection-paint,[hidden],script,style')) return;
      if (!ranges.some(range => range.intersectsNode(node))) return;
      if (!colors.has(parent)) colors.set(parent, selectionColor(parent));
      if (colors.get(parent) === '#E5ECE7') next.add(parent);
    };
    for (const range of ranges) {
      const root = range.commonAncestorContainer;
      if (root.nodeType === Node.TEXT_NODE) visit(root);
      else {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let node; (node = walker.nextNode());) visit(node);
      }
    }
    sage.forEach(element => { if (!next.has(element)) element.classList.remove('fal-selection-sage'); });
    next.forEach(element => { if (!sage.has(element)) element.classList.add('fal-selection-sage'); });
    sage.clear();
    next.forEach(element => sage.add(element));
  }
  function clear(host, state) {
    state.observer.disconnect();
    state.boxes.forEach(box => box.remove());
    host.classList.remove('fal-selection-host');
    if (state.positioned) host.classList.remove('fal-selection-static');
    active.delete(host);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function paint() {
    frame = 0;
    const selection = getSelection();
    const ranges = selection && !selection.isCollapsed
      ? Array.from({length:selection.rangeCount}, (_, i) => selection.getRangeAt(i)) : [];
    const colors = new Map();
    updateNativeSelection(matchMedia('(forced-colors: active)').matches ? [] : ranges, colors);
    const hosts = new Set();
    if (!matchMedia('(forced-colors: active)').matches) {
      document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]').forEach(host => {
        if (ranges.some(range => range.intersectsNode(host))) hosts.add(host);
      });
    }
    active.forEach((state, host) => { if (!hosts.has(host)) clear(host, state); });
    hosts.forEach(host => {
      let state = active.get(host);
      if (!state) {
        state = { boxes:[], positioned:getComputedStyle(host).position === 'static', observer:new MutationObserver(schedule) };
        active.set(host, state);
        host.classList.add('fal-selection-host');
        if (state.positioned) host.classList.add('fal-selection-static');
      }
      state.observer.disconnect();
      const rects = [];
      const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
      for (let node; (node = walker.nextNode());) {
        const parent = node.parentElement;
        if (!node.textContent || parent.closest('.fal-selection-paint,.hero-typewriter-size,.hero-typewriter-sr,[hidden],script,style')) continue;
        const css = getComputedStyle(parent);
        if (css.visibility !== 'visible' || css.display === 'none' || css.userSelect === 'none') continue;
        for (const range of ranges) {
          if (!range.intersectsNode(node)) continue;
          const part = document.createRange();
          part.selectNodeContents(node);
          if (range.startContainer === node) part.setStart(node, range.startOffset);
          if (range.endContainer === node) part.setEnd(node, range.endOffset);
          if (!part.collapsed) {
            if (!colors.has(parent)) colors.set(parent, selectionColor(parent));
            rects.push(...Array.from(part.getClientRects(), rect => ({ rect, color:colors.get(parent) })));
          }
        }
      }
      const bounds = host.getBoundingClientRect();
      const sx = bounds.width / host.offsetWidth || 1;
      const sy = bounds.height / host.offsetHeight || 1;
      const visible = rects.filter(({rect}) => rect.width > 0 && rect.height > 0);
      visible.forEach(({rect, color}, i) => {
        let box = state.boxes[i];
        if (!box) {
          box = document.createElement('span');
          box.className = 'fal-selection-paint';
          box.setAttribute('aria-hidden', 'true');
          host.append(box);
          state.boxes.push(box);
        }
        Object.assign(box.style, {
          backgroundColor:color,
          left:((rect.left - bounds.left) / sx - host.clientLeft + host.scrollLeft) + 'px',
          top:((rect.top - bounds.top) / sy - host.clientTop + host.scrollTop) + 'px',
          width:(rect.width / sx) + 'px', height:(rect.height / sy) + 'px'
        });
      });
      state.boxes.splice(visible.length).forEach(box => box.remove());
      state.observer.observe(host, {subtree:true, childList:true, characterData:true});
    });
  }
  document.addEventListener('selectionchange', schedule);
  window.addEventListener('resize', schedule, {passive:true});
  document.addEventListener('scroll', schedule, {passive:true, capture:true});
  document.fonts?.addEventListener('loadingdone', schedule);
  schedule();
})();

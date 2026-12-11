function p(r,i,o){return!i||r<=8?"expanded":r>32?"collapsed":o}function h(){if(document.documentElement.classList.contains("wf-design-mode"))return;const r=matchMedia("(min-width: 920px)"),i="http://www.w3.org/2000/svg",o=[];if(document.querySelectorAll(".nav-main .nav-logo-holder").forEach(t=>{if(t.hasAttribute("data-logo-scroll"))return;const a=t.querySelector("svg.logo"),s=a?.querySelector("[data-nav-logo-spin]"),n=a&&[...a.children].filter(d=>d.tagName==="path"&&d!==s);if(!s||n.length!==3||a.getAttribute("viewBox")!=="0 0 120 48")return;const e=document.createElementNS(i,"svg");e.setAttribute("data-logo-wordmark-mask",""),e.setAttribute("x","56"),e.setAttribute("y","0"),e.setAttribute("width","64"),e.setAttribute("height","48"),e.setAttribute("viewBox","56 0 64 48"),e.style.overflow="hidden";const m=document.createElementNS(i,"g");m.setAttribute("data-logo-wordmark",""),a.insertBefore(e,n[0]),n.forEach(d=>m.appendChild(d)),e.appendChild(m),t.setAttribute("data-logo-scroll","expanded"),t.hasAttribute("aria-label")||t.setAttribute("aria-label","fal home"),o.push({logo:t,svg:a})}),!o.length)return;const u=document.createElement("style");u.textContent=`
    @media (min-width: 920px) {
      .nav-main [data-logo-scroll] {
        width: var(--logo-scroll-expanded-width);
        overflow: hidden;
        transition: width .3s cubic-bezier(.25,.46,.45,.94), background-color .2s cubic-bezier(.25,.46,.45,.94);
      }
      .nav-main [data-logo-scroll] > svg.logo { max-width: none; flex-shrink: 0; }
      .nav-main [data-logo-scroll] [data-nav-logo-spin] {
        /* Hover/load spins use the independent rotate property, so they compose. */
        transform: rotate(0deg);
        transition: transform .3s cubic-bezier(0.333333, 0.666667, 0.666667, 1);
      }
      .nav-main [data-logo-scroll="collapsed"] [data-nav-logo-spin] {
        transform: rotate(90deg);
      }
      .nav-main [data-logo-wordmark] {
        transform: translateX(0);
        will-change: transform;
        transition: transform .3s cubic-bezier(.25,.46,.45,.94);
      }
      .nav-main [data-logo-scroll="collapsed"] {
        width: var(--logo-scroll-collapsed-width);
        transition-duration: .2s, .2s;
      }
      .nav-main [data-logo-scroll]:focus-visible { outline-offset: -3px; }
      .nav-main [data-logo-scroll="collapsed"] [data-logo-wordmark] {
        transform: translateX(-64px);
        transition-duration: .2s;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .nav-main [data-logo-scroll], .nav-main [data-logo-wordmark],
      .nav-main [data-logo-scroll] [data-nav-logo-spin] { transition: none; }
    }`,document.head.appendChild(u);function l(){o.forEach(({logo:t,svg:a})=>{const s=a.getBoundingClientRect().width/120,n=getComputedStyle(t),e=parseFloat(n.paddingLeft)+parseFloat(n.paddingRight);t.style.setProperty("--logo-scroll-expanded-width",`${120*s+e}px`),t.style.setProperty("--logo-scroll-collapsed-width",`${46.77*s+e}px`)}),g()}function g(){o.forEach(({logo:t})=>{const a=p(window.scrollY,r.matches,t.dataset.logoScroll);t.dataset.logoScroll!==a&&(t.dataset.logoScroll=a)})}let c;window.addEventListener("scroll",()=>{c||(c=requestAnimationFrame(()=>{c=0,g()}))},{passive:!0}),window.addEventListener("resize",l,{passive:!0}),window.addEventListener("pageshow",l),r.addEventListener("change",l),l()}export{h as init,p as nextLogoState};

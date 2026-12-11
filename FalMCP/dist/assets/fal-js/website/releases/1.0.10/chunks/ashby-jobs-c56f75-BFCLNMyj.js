import{o as q}from"../main.js";function T(){(()=>{const A="https://api.ashbyhq.com/posting-api/job-board/fal-ai?includeCompensation=true",S="https://jobs.ashbyhq.com/fal-ai",d=e=>typeof e=="string"?e.trim():"",m=e=>d(e).toLowerCase().replace(/\s+/g," "),b=["all open roles","engineering","legal","marketing","operations","sales","design"],g=document.createElement("template");g.innerHTML=`
    <a href="#" class="events-item w-inline-block">
      <div class="events-item-layout">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="1"
          fill="none"
          class="events-divider"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="0.5"
            x2="100%"
            y2="0.5"
            stroke="black"
            stroke-linecap="round"
            stroke-dasharray="1 7"
            stroke-width="1"
            vector-effect="non-scaling-stroke"
          ></line>
        </svg>

        <div class="text-size-medium"></div>

        <div class="flex-vertical-left gap-1">
          <div class="text-xl"></div>
          <div class="flex-layout gap-0-5"></div>
        </div>

        <div class="flex-vertical-left gap-1">
          <div class="text-size-medium"></div>
          <div class="text-size-medium text-weight-medium text-color-darkbronze">
            View role ↗
          </div>
        </div>
      </div>
    </a>
  `;function E(e,n){return n==="all open roles"||[m(e.department),m(e.team)].includes(n)?!0:n==="design"&&/\b(design|designer)\b/i.test(d(e.title))}function w(e){try{const n=new URL(e.jobUrl);return n.protocol==="https:"&&n.hostname==="jobs.ashbyhq.com"?n.href:null}catch{return null}}function k(e){const n=g.content.firstElementChild.cloneNode(!0);n.href=w(e),n.target="_blank",n.rel="noopener";const s=n.querySelector(".events-item-layout");s.children[1].textContent=d(e.department)||d(e.team)||"Other",s.querySelector(".text-xl").textContent=d(e.title);const a=s.querySelector(".flex-layout"),o=d(e.compensation?.compensationTierSummary)||d(e.compensation?.scrapeableCompensationSalarySummary);a.replaceChildren(),o?o.split("•").map(d).filter(Boolean).forEach((r,u)=>{if(u){const c=document.createElement("div");c.className="text-size-medium",c.textContent="•",c.setAttribute("aria-hidden","true"),a.append(c)}const l=document.createElement("div");l.className="text-size-medium",l.textContent=r,a.append(l)}):a.remove();const p=Array.isArray(e.secondaryLocations)?e.secondaryLocations.map(r=>r.location):[],h=[e.location,...p].map(d).filter(Boolean);let t=[...new Set(h)].join(" · ");const i=e.workplaceType==="Hybrid"?"Hybrid":e.workplaceType==="Remote"||e.isRemote?"Remote":"";return i&&!m(t).includes(m(i))&&(t=[t,i].filter(Boolean).join(" · ")),s.lastElementChild.firstElementChild.textContent=t||"See role for location",n}function f(e,n,s=!1){const a=document.createElement("div");if(a.className="text-size-medium",a.setAttribute("role","status"),a.textContent=n,s){const o=document.createElement("a");o.href=S,o.className="text-size-medium text-weight-medium text-color-darkbronze",o.textContent="View open roles on Ashby ↗",a.append(document.createTextNode(" "),o)}e.replaceChildren(a)}async function x(){const e=document.getElementById("ashby-jobs"),n=e?[e.matches(".w-tabs")?e:e.querySelector(".w-tabs")]:[...document.querySelectorAll(".w-tabs")].filter(t=>{const i=[...t.querySelectorAll(".w-tab-menu .w-tab-link")].map(r=>m(r.querySelector(".tabs-nav-text")?.textContent||r.textContent));return b.every(r=>i.includes(r))});if(n.length!==1||!n[0]){console.warn("Ashby jobs: assign ID ashby-jobs to the intended Tabs element.");return}const s=n[0];if(s.dataset.ashbyInitialized)return;const a=[...s.querySelectorAll(".w-tab-pane")],o=[...s.querySelectorAll(".w-tab-menu .w-tab-link")].map(t=>{const i=m(t.querySelector(".tabs-nav-text")?.textContent||t.textContent),r=a.find(u=>u.dataset.wTab===t.dataset.wTab);return{category:i,list:r?.querySelector(".events-list")}}).filter(t=>b.includes(t.category)&&t.list);if(!o.some(t=>t.category==="all open roles"))return;s.dataset.ashbyInitialized="true",o.forEach(({list:t})=>{t.setAttribute("aria-busy","true"),f(t,"Loading open roles…")});const p=new AbortController,h=setTimeout(()=>p.abort(),15e3);try{const t=await fetch(A,{signal:p.signal,credentials:"omit"});if(!t.ok)throw new Error(`Ashby returned ${t.status}`);const i=await t.json();if(!Array.isArray(i.jobs))throw new Error("Invalid Ashby jobs response");const r=new Set,u=i.jobs.filter(l=>{const c=l&&w(l);return!c||l.isListed!==!0||!d(l.title)||r.has(c)?!1:(r.add(c),!0)});o.forEach(({category:l,list:c})=>{const v=u.filter(y=>E(y,l));if(!v.length){f(c,l==="all open roles"?"No open roles right now.":"No open roles in this category right now.");return}const C=document.createDocumentFragment();v.forEach(y=>C.append(k(y))),c.replaceChildren(C)})}catch(t){console.error("Ashby jobs:",t),o.forEach(({list:i})=>{f(i,"Unable to load open roles right now.",!0)})}finally{clearTimeout(h),o.forEach(({list:t})=>{t.setAttribute("aria-busy","false")})}}document.readyState==="loading"?q(x,{once:!0}):x()})()}export{T as init};

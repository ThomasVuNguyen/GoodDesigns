(function(){
 const selector='[data-selects-duration]';
 function render(el){
  const video=/^Screening Room$/i.test((el.getAttribute('data-duration-section')||'').trim());
  const runtime=(el.getAttribute('data-duration-runtime')||'').trim();
  const minutes=(el.getAttribute('data-duration-minutes')||'').trim();
  const value=video?runtime:minutes;
  const number=el.children[0],suffix=el.children[1];
  if(!number)return;
  if(number.textContent!==value)number.textContent=value;
  number.hidden=!value;
  number.classList.toggle('w-dyn-bind-empty',!value);
  if(suffix){
   const text=el.getAttribute('data-selects-duration')==='short'?' min':' min read';
   if(suffix.textContent!==text)suffix.textContent=text;
   suffix.hidden=video||!value;
   suffix.style.display=video||!value?'none':'';
  }
 }
 function sync(root){
  if(root.nodeType!==1&&root.nodeType!==9)return;
  if(root.matches?.(selector))render(root);
  root.querySelectorAll(selector).forEach(render);
 }
 function init(){
  sync(document);
  new MutationObserver(records=>records.forEach(r=>{
   if(r.type==='attributes')render(r.target);
   else r.addedNodes.forEach(sync);
  })).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-duration-section','data-duration-runtime','data-duration-minutes']});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
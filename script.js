const v=document.getElementById('hero'),b=document.getElementById('toggle');
const sync=()=>{b.textContent=v.paused?b.dataset.play:b.dataset.pause};
v.addEventListener('play',sync);v.addEventListener('pause',sync);
b.addEventListener('click',()=>v.paused?v.play():v.pause());
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});

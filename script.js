const v=document.getElementById('hero'),b=document.getElementById('toggle');
const sync=()=>{b.textContent=v.paused?b.dataset.play:b.dataset.pause};
v.addEventListener('play',sync);v.addEventListener('pause',sync);
b.addEventListener('click',()=>v.paused?v.play():v.pause());
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});

// Offer the other language when the browser prefers it. Never redirect, and ask only once.
const note=document.getElementById('note'),langs=(navigator.languages||[navigator.language||'']).map(l=>l.toLowerCase());
const seen=()=>{try{return localStorage.getItem('language-note')}catch{return null}};
const remember=()=>{try{localStorage.setItem('language-note','seen')}catch{}};
const offer=note.dataset.lang==='it'?langs[0].startsWith('it'):!langs.some(l=>l.startsWith('it'));
note.hidden=!offer||!!seen();
note.querySelector('a').addEventListener('click',remember);
note.querySelector('button').addEventListener('click',()=>{remember();note.hidden=true});
document.querySelector('.contact a[hreflang]').addEventListener('click',remember);

// Links such as /#pedal: line the section up again once fonts have loaded, unless the visitor has already moved.
if(location.hash){
  let moved=false;
  ['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>{moved=true},{once:true,passive:true}));
  addEventListener('load',()=>document.fonts.ready.then(()=>{
    const target=document.getElementById(location.hash.slice(1));
    if(target&&!moved)target.scrollIntoView({behavior:'instant'});
  }));
}

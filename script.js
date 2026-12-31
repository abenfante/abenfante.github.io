const v=document.getElementById('hero'),b=document.getElementById('toggle');
const sync=()=>{b.textContent=v.paused?b.dataset.play:b.dataset.pause};
v.addEventListener('play',sync);v.addEventListener('pause',sync);
b.addEventListener('click',()=>v.paused?v.play():v.pause());
// Phones get a cropped opening video, which shows the same part of the picture and weighs less than half.
v.src=v.dataset.src+(matchMedia('(max-width:600px)').matches?'-small.mp4':'.mp4');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData;
const start=()=>{if(!calm)v.play().catch(()=>{})};
document.readyState==='complete'?start():addEventListener('load',start,{once:true});

// Load the still picture of each video only when it is about to come into view, in a size that fits.
const stills=new IntersectionObserver(es=>es.forEach(({isIntersecting,target:t})=>{
  if(!isIntersecting)return;
  stills.unobserve(t);
  const small=!t.classList.contains('pano')&&t.clientWidth*Math.min(devicePixelRatio,2)<=800;
  t.poster=t.dataset.poster+(small?'-small.webp':'.webp');
}),{rootMargin:'800px'});
document.querySelectorAll('video[data-poster]').forEach(t=>stills.observe(t));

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

// A link icon beside each heading copies the address of that part of the page.
const words=document.documentElement.lang==='it'?{copy:'Copia il link a questa parte',done:'Link copiato'}:{copy:'Copy the link to this part',done:'Link copied'};
const status=document.createElement('p');
status.className='copied';status.setAttribute('role','status');document.body.append(status);
let clear;
document.querySelectorAll('main h2, main h3').forEach(h=>{
  const id=h.id||h.closest('section').id,link=document.createElement('a');
  link.className='anchor';link.href='#'+id;link.title=words.copy;link.setAttribute('aria-label',words.copy);
  link.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4L12 18.4"/></svg>';
  link.addEventListener('click',async e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||!navigator.clipboard)return;
    e.preventDefault();
    try{await navigator.clipboard.writeText(location.origin+location.pathname+'#'+id)}catch{location.hash=id;return}
    status.textContent=words.done;status.classList.add('on');
    clearTimeout(clear);clear=setTimeout(()=>{status.classList.remove('on');status.textContent=''},2000);
  });
  h.append(link);
});

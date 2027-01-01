// Dorit slides: page defines window.SLIDES=[{title,html}] and window.DECK_TITLE
(function(){
 const S=window.SLIDES||[];const deck=document.getElementById('deck');
 deck.innerHTML=S.map((s,i)=>`<section class="slide" data-i="${i}"><h2>${s.title}</h2>${s.html||''}</section>`).join('');
 const els=[...deck.querySelectorAll('.slide')];let i=0;
 const cnt=document.getElementById('count'),bar=document.getElementById('bar');
 function show(n){i=Math.max(0,Math.min(els.length-1,n));els.forEach((e,k)=>e.classList.toggle('on',k===i));
  cnt.textContent=(i+1)+' / '+els.length;bar.style.width=((i+1)/els.length*100)+'%';location.hash=i+1;}
 document.getElementById('prev').onclick=()=>show(i-1);document.getElementById('next').onclick=()=>show(i+1);
 document.getElementById('fs').onclick=()=>{document.body.classList.toggle('fs');if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{});};
 document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key===' '||e.key==='PageDown'){e.preventDefault();show(i+1)}if(e.key==='ArrowRight'||e.key==='PageUp')show(i-1)});
 let x0=null;deck.addEventListener('touchstart',e=>x0=e.touches[0].clientX);deck.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(i+(dx>0?1:-1));x0=null});
 deck.addEventListener('click',e=>{if(e.target.classList.contains('reveal'))e.target.classList.toggle('shown')});
 show((parseInt(location.hash.slice(1))||1)-1);
})();

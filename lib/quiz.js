// Dorit quiz: window.QUIZ=[{q,opts:[...],a:index,why}]
(function(){
 const Q=(window.QUIZ||[]).map(x=>{const o=x.opts.map((t,k)=>({t,ok:k===x.a}));for(let k=o.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[o[k],o[j]]=[o[j],o[k]]}return {...x,o}});
 for(let k=Q.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[Q[k],Q[j]]=[Q[j],Q[k]]}
 const box=document.getElementById('quiz');let i=0,score=0;
 function draw(){
  if(i>=Q.length){const p=Math.round(score/Q.length*100);box.innerHTML=`<div class="score">${score} / ${Q.length}</div><p style="text-align:center;margin:10px 0 18px">${p>=85?'מצוין! 🌟':p>=60?'יפה מאוד, אפשר לחזור על הטעויות':'כדאי לחזור על החומר ולנסות שוב'}</p><div style="text-align:center"><button class="btn" onclick="location.reload()">שוב</button></div>`;return}
  const x=Q[i];box.innerHTML=`<div class="muted">שאלה ${i+1} מתוך ${Q.length} · נכונות: ${score}</div><h2 style="margin:8px 0 10px">${x.q}</h2>`+x.o.map((o,k)=>`<button class="opt" data-k="${k}">${o.t}</button>`).join('')+`<div id="after"></div>`;
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=x.o[+b.dataset.k];box.querySelectorAll('.opt').forEach((bb,k)=>{bb.disabled=true;if(x.o[k].ok)bb.classList.add('right')});if(o.ok)score++;else b.classList.add('wrong');
   document.getElementById('after').innerHTML=`<div class="why">${o.ok?'✅ נכון! ':'❌ לא בדיוק. '}${x.why||''}</div><div style="margin-top:12px"><button class="btn" id="nx">${i+1<Q.length?'לשאלה הבאה ←':'לתוצאה ←'}</button></div>`;document.getElementById('nx').onclick=()=>{i++;draw()}});
 }
 draw();
})();

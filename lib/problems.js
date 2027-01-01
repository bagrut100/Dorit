// Dorit problems: window.PROBLEMS=[{q,data:[...],ask,ans:number|null,unit,tol(0.02),hint,steps:[...]}]
(function(){
 const P=window.PROBLEMS||[];const box=document.getElementById('problems');
 box.innerHTML=P.map((p,i)=>`<div class="box prob"><div class="qtext"><span class="num">${i+1}</span>${p.q}</div>`+
  (p.data&&p.data.length?`<div class="data"><b>נתונים:</b><br>${p.data.join('<br>')}</div>`:'')+
  (p.ask?`<div><b>מה מחפשים?</b> ${p.ask}</div>`:'')+
  `<div class="row">`+(typeof p.ans==='number'?`<input id="in${i}" inputmode="decimal" placeholder="תשובה"><span>${p.unit||''}</span><button class="btn" data-c="${i}">בדיקה</button><span class="fb" id="fb${i}"></span>`:'')+
  (p.hint?`<button class="btn soft" data-h="${i}">רמז</button>`:'')+`<button class="btn soft" data-s="${i}">פתרון מלא</button></div>`+
  (p.hint?`<div class="sol" id="h${i}">💡 ${p.hint}</div>`:'')+`<div class="sol" id="s${i}">${(p.steps||[]).map((s,k)=>`<div>${k+1}. ${s}</div>`).join('')}</div></div>`).join('');
 box.addEventListener('click',e=>{const d=e.target.dataset;
  if(d.s!==undefined)document.getElementById('s'+d.s).classList.toggle('on');
  if(d.h!==undefined)document.getElementById('h'+d.h).classList.toggle('on');
  if(d.c!==undefined){const p=P[+d.c],v=parseFloat((document.getElementById('in'+d.c).value||'').replace(',','.')),fb=document.getElementById('fb'+d.c);
   if(isNaN(v)){fb.textContent='כתבו מספר';fb.style.color='#b45309';return}
   const ok=Math.abs(v-p.ans)<=Math.abs(p.ans)*(p.tol??0.02)+1e-9;fb.textContent=ok?'✅ נכון!':'❌ נסו שוב';fb.style.color=ok?'#16A34A':'#DC2626'}});
})();

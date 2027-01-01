// Dorit lesson plans. window.LESSONS={title, plans:[{title,duration,grade,goals:[...],materials,prep,phases:[{min,name,what,teacher,students}],questions:[...],differentiation,assessment,homework,link}]}
(function(){
 const D=window.LESSONS||{plans:[]};const box=document.getElementById('lessons');
 box.innerHTML=`<div class="box"><h2>📋 מערכי שיעור</h2><p class="muted">${D.plans.length} מערכי שיעור מוכנים, כל אחד בנוי סביב משימה יצירתית מהבנק. <button class="btn soft" onclick="print()">🖨 הדפסה</button></p>
  <div class="controls">${D.plans.map((p,i)=>`<a class="btn soft" href="#L${i}" style="text-decoration:none">${i+1}. ${p.title}</a>`).join('')}</div></div>`+
 D.plans.map((p,i)=>`<div class="box" id="L${i}"><div class="muted">${p.duration||''} · ${p.grade||''}</div><h2>מערך ${i+1}: ${p.title}</h2>
  <p><b>מטרות:</b></p><ul style="padding-right:22px;line-height:1.7">${(p.goals||[]).map(g=>`<li>${g}</li>`).join('')}</ul>
  ${p.materials?`<p><b>ציוד:</b> ${p.materials}</p>`:''}${p.prep?`<p><b>הכנה מראש:</b> ${p.prep}</p>`:''}
  <table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:.95rem"><tr style="background:var(--t)"><th style="border:1px solid #cbd5e1;padding:6px">דקות</th><th style="border:1px solid #cbd5e1;padding:6px">שלב</th><th style="border:1px solid #cbd5e1;padding:6px">המורה</th><th style="border:1px solid #cbd5e1;padding:6px">התלמידים</th></tr>
  ${(p.phases||[]).map(ph=>`<tr><td style="border:1px solid #e2e8f0;padding:6px;text-align:center;white-space:nowrap">${ph.min}</td><td style="border:1px solid #e2e8f0;padding:6px"><b>${ph.name}</b>${ph.what?'<br>'+ph.what:''}</td><td style="border:1px solid #e2e8f0;padding:6px">${ph.teacher||''}</td><td style="border:1px solid #e2e8f0;padding:6px">${ph.students||''}</td></tr>`).join('')}</table>
  ${p.questions&&p.questions.length?`<p><b>שאלות לדיון:</b></p><ul style="padding-right:22px;line-height:1.7">${p.questions.map(q=>`<li>${q}</li>`).join('')}</ul>`:''}
  ${p.differentiation?`<p><b>התאמה לתלמידים שונים:</b> ${p.differentiation}</p>`:''}${p.assessment?`<p><b>הערכה:</b> ${p.assessment}</p>`:''}${p.homework?`<p><b>משימת המשך:</b> ${p.homework}</p>`:''}
  ${p.link?`<p class="muted">🔗 ${p.link}</p>`:''}</div>`).join('');
})();

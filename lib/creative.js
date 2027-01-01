// Dorit creative-task bank. Page defines window.CREATIVE={title, tasks:[{id,type,title,time,group,level,goal,task,steps:[...],product,antiAI:[...],rubric:[[criterion,points],...],materials,tip}]}
(function(){
 const D=window.CREATIVE||{tasks:[]};const box=document.getElementById('creative');
 const types=[...new Set(D.tasks.map(t=>t.type))];let f='הכל';
 const ic={'מצגת':'🖥️','דגם':'🛠️','הצגה':'🎭','דיון':'🗣️','ניסוי':'🔬','משחק':'🎲','סרטון':'🎬','עיתון':'📰','פוסטר':'🖼️','חקר':'🔎','המצאה':'💡','כתיבה':'✍️','שיר':'🎵'};
 const esc=x=>x;
 // rubric item: [criterion,points] (old) or {c:criterion,pts:points,levels:[[points,descriptor],...]} (analytic)
 function rtable(t){const R=t.rubric||[];if(!R.length)return '';const tot=R.reduce((a,r)=>a+(r.pts??r[1]),0);
  return `<table class="rub"><tr><th>קריטריון</th><th>רמות ביצוע (נקודות)</th><th style="width:64px">ניקוד</th></tr>`+
   R.map(r=>r.c?`<tr><td><b>${r.c}</b><div class="muted">עד ${r.pts} נק׳</div></td><td>${(r.levels||[]).map(l=>`<div class="lv"><span class="pt">${l[0]}</span> ${l[1]}</div>`).join('')}</td><td></td></tr>`
     :`<tr><td><b>${r[0]}</b></td><td class="muted">עד ${r[1]} נק׳</td><td></td></tr>`).join('')+
   `<tr><td colspan="2" style="text-align:left"><b>סה״כ</b></td><td style="text-align:center"><b>/ ${tot}</b></td></tr></table>`}
 function rub(t){return t.rubric&&t.rubric.length?`<details class="rd" style="margin-top:10px"><summary><b>📏 מחוון מפורט</b></summary>${rtable(t)}<button class="btn soft" style="margin-top:8px" onclick="printOne(this)">🖨 הדפסת המשימה והמחוון</button></details>`:''}
 window.printOne=b=>{const card=b.closest('.ctask');document.querySelectorAll('.ctask').forEach(c=>c.classList.toggle('noprint',c!==card));card.querySelectorAll('details').forEach(d=>d.open=true);print();document.querySelectorAll('.ctask').forEach(c=>c.classList.remove('noprint'))};
 window.teacherSheet=()=>{box.innerHTML=`<div class="box"><h2>📏 דף מחוונים למורה: ${D.title||''}</h2><p class="muted">כל המחוונים של היחידה. בכל שורה מסמנים את הרמה ורושמים ניקוד.</p><div class="controls"><button class="btn" onclick="print()">🖨 הדפסה</button><button class="btn soft" onclick="location.reload()">חזרה לבנק</button></div><p style="margin-top:8px">שם התלמיד/ה: ____________ &nbsp; כיתה: ______ &nbsp; תאריך: ________</p></div>`+
  D.tasks.map((t,i)=>`<div class="box ctask"><h2>${i+1}. ${t.title}</h2><div class="muted">${t.type} · ${t.group||''}</div>${rtable(t)}</div>`).join('');scrollTo(0,0)};
 function draw(){
  const list=D.tasks.filter(t=>f==='הכל'||t.type===f);
  box.innerHTML=`<div class="box"><h2>🧠 בנק משימות יצירתיות</h2><p class="muted">${list.length} משימות. כל משימה דורשת חשיבה אישית, עבודה בכיתה או בבית עם חפצים אמיתיים, ותוצר שקשה להעתיק מבינה מלאכותית.</p>
   <div class="controls" id="flt">${['הכל',...types].map(x=>`<button class="btn ${x===f?'':'soft'}" data-f="${x}">${ic[x]||''} ${x}</button>`).join('')}<button class="btn soft" onclick="print()">🖨 הדפסה</button><button class="btn soft" onclick="teacherSheet()">📏 דף מחוונים למורה</button></div></div>`+
  list.map((t,i)=>`<div class="box ctask"><div class="muted">${ic[t.type]||'⭐'} ${t.type} · ${t.time||''} · ${t.group||''} · רמה ${t.level||''}</div><h2>${i+1}. ${t.title}</h2>
   ${t.goal?`<p><b>מה לומדים:</b> ${t.goal}</p>`:''}<p style="margin:8px 0">${t.task}</p>
   ${t.steps&&t.steps.length?`<b>שלבים:</b><ol style="padding-right:22px;line-height:1.7">${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`:''}
   ${t.materials?`<p><b>חומרים:</b> ${t.materials}</p>`:''}${t.product?`<p><b>התוצר:</b> ${t.product}</p>`:''}
   ${t.antiAI&&t.antiAI.length?`<div class="why"><b>🤖 למה אי אפשר סתם להעתיק מ-AI:</b><ul style="padding-right:22px">${t.antiAI.map(s=>`<li>${s}</li>`).join('')}</ul></div>`:''}
   ${rub(t)}
   ${t.tip?`<p class="muted" style="margin-top:8px">💬 למורה: ${t.tip}</p>`:''}</div>`).join('');
  box.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{f=b.dataset.f;draw()});
 }
 draw();
})();

// Dorit creative-task bank. Page defines window.CREATIVE={title, tasks:[{id,type,title,time,group,level,goal,task,steps:[...],product,antiAI:[...],rubric:[[criterion,points],...],materials,tip}]}
(function(){
 const D=window.CREATIVE||{tasks:[]};const box=document.getElementById('creative');
 const types=[...new Set(D.tasks.map(t=>t.type))];let f='הכל';
 const ic={'מצגת':'🖥️','דגם':'🛠️','הצגה':'🎭','דיון':'🗣️','ניסוי':'🔬','משחק':'🎲','סרטון':'🎬','עיתון':'📰','פוסטר':'🖼️','חקר':'🔎','המצאה':'💡','כתיבה':'✍️','שיר':'🎵'};
 function draw(){
  const list=D.tasks.filter(t=>f==='הכל'||t.type===f);
  box.innerHTML=`<div class="box"><h2>🧠 בנק משימות יצירתיות</h2><p class="muted">${list.length} משימות. כל משימה דורשת חשיבה אישית, עבודה בכיתה או בבית עם חפצים אמיתיים, ותוצר שקשה להעתיק מבינה מלאכותית.</p>
   <div class="controls" id="flt">${['הכל',...types].map(x=>`<button class="btn ${x===f?'':'soft'}" data-f="${x}">${ic[x]||''} ${x}</button>`).join('')}<button class="btn soft" onclick="print()">🖨 הדפסה</button></div></div>`+
  list.map((t,i)=>`<div class="box ctask"><div class="muted">${ic[t.type]||'⭐'} ${t.type} · ${t.time||''} · ${t.group||''} · רמה ${t.level||''}</div><h2>${i+1}. ${t.title}</h2>
   ${t.goal?`<p><b>מה לומדים:</b> ${t.goal}</p>`:''}<p style="margin:8px 0">${t.task}</p>
   ${t.steps&&t.steps.length?`<b>שלבים:</b><ol style="padding-right:22px;line-height:1.7">${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`:''}
   ${t.materials?`<p><b>חומרים:</b> ${t.materials}</p>`:''}${t.product?`<p><b>התוצר:</b> ${t.product}</p>`:''}
   ${t.antiAI&&t.antiAI.length?`<div class="why"><b>🤖 למה אי אפשר סתם להעתיק מ-AI:</b><ul style="padding-right:22px">${t.antiAI.map(s=>`<li>${s}</li>`).join('')}</ul></div>`:''}
   ${t.rubric&&t.rubric.length?`<details style="margin-top:10px"><summary><b>מחוון (${t.rubric.reduce((a,r)=>a+r[1],0)} נקודות)</b></summary><table style="width:100%;border-collapse:collapse;margin-top:6px">${t.rubric.map(r=>`<tr><td style="border:1px solid #e2e8f0;padding:6px">${r[0]}</td><td style="border:1px solid #e2e8f0;padding:6px;width:70px;text-align:center">${r[1]}</td></tr>`).join('')}</table></details>`:''}
   ${t.tip?`<p class="muted" style="margin-top:8px">💬 למורה: ${t.tip}</p>`:''}</div>`).join('');
  box.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{f=b.dataset.f;draw()});
 }
 draw();
})();

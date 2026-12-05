{
const app=document.getElementById('app'),root=document.documentElement;
const A=window.Android||null; // native bridge inside the APK
const KEY='cyberpath-v2';
const DEF={fc:{},comic:{},done:{},quiz:{},sk:{},act:{},labs:{},bm:{},notes:{},place:null,unlock:0,final:0,cert:null,seen:{},set:{theme:'system',size:'m',goal:2,timer:false,rem:'',name:''}};
let S=JSON.parse(JSON.stringify(DEF));
try{const o=JSON.parse(localStorage.getItem(KEY));if(o){S=Object.assign(S,o);S.set=Object.assign({},DEF.set,o.set||{})}else{const v1=JSON.parse(localStorage.getItem('cyberpath-v1'));if(v1&&v1.quiz)S.quiz=v1.quiz}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>s.replace(/<[^>]+>/g,'');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const dkey=d=>{const x=d||new Date();return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- derived state ---------- */
const totalL=LV.reduce((a,l)=>a+l.lessons.length,0);
const lvDone=i=>LV[i].lessons.filter((_,j)=>S.done[i+'-'+j]).length;
const passed=i=>(S.quiz[i]||0)>=70;
const maxPassed=()=>{let m=-1;LV.forEach((_,i)=>{if(passed(i))m=i});return m};
const unlocked=i=>i<=Math.max(maxPassed()+1,S.unlock||0);
const lvPct=i=>Math.min(100,Math.round(lvDone(i)/LV[i].lessons.length*60+(passed(i)?40:(S.quiz[i]||0)*.4)));
const overall=()=>Math.round(LV.reduce((a,_,i)=>a+lvPct(i),0)/LV.length);
const labCount=()=>Object.keys(S.labs).length;
const xp=()=>Object.keys(S.done).length*10+LV.reduce((a,_,i)=>a+Math.round((S.quiz[i]||0)/2),0)+labCount()*30+(S.place!=null?20:0)+((S.final||0)>=80?100:0);
const rank=()=>{const m=maxPassed();return m<0?{e:'🥚',n:'Rookie',next:LV[0]}:{e:LV[m].emoji,n:LV[m].name,next:LV[m+1]}};
const todayN=()=>S.act[dkey()]||0;
const streak=()=>{let n=0,d=new Date();if(!S.act[dkey(d)])d.setDate(d.getDate()-1);while(S.act[dkey(d)]){n++;d.setDate(d.getDate()-1)}return n};
const activity=()=>{S.act[dkey()]=(S.act[dkey()]||0)+1;save()};
const ring=(p,c,r=33,w=4,v=72)=>`<svg viewBox="0 0 ${v} ${v}" width="100%" height="100%"><circle cx="${v/2}" cy="${v/2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${w}"/><circle cx="${v/2}" cy="${v/2}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${2*Math.PI*r}" stroke-dashoffset="${2*Math.PI*r*(1-Math.min(p,100)/100)}" style="transition:stroke-dashoffset 1s"/></svg>`;
const LABS=[{id:'phish',e:'🎣',t:'Phishing spotter',d:'Find all six red flags in a suspicious email.'},{id:'term',e:'💻',t:'Terminal: catch the attacker',d:'Use real Linux commands to investigate a brute-force attack.'},{id:'pass',e:'🔑',t:'Password strength lab',d:'See how long passwords take to crack, and why length wins.'},{id:'crypto',e:'🗝️',t:'Crypto playground',d:'Break a Caesar cipher and watch SHA-256 hashing in action.'}];
const BADGES=[
{e:'👣',n:'First step',ok:()=>Object.keys(S.done).length>0},
...LV.map((l,i)=>({e:l.emoji,n:l.name+' certified',ok:()=>passed(i)})),
{e:'🧭',n:'Placement taken',ok:()=>S.place!=null},
{e:'💯',n:'Perfect quiz',ok:()=>Object.values(S.quiz).some(v=>v===100)},
{e:'🔥',n:'3-day streak',ok:()=>streak()>=3},
{e:'🌋',n:'7-day streak',ok:()=>streak()>=7},
{e:'🧪',n:'Lab rat (all labs)',ok:()=>labCount()>=LABS.length},
{e:'📝',n:'Note taker',ok:()=>Object.values(S.notes).some(n=>n&&n.trim())},
{e:'📚',n:'All lessons read',ok:()=>Object.keys(S.done).length>=totalL},
{e:'🏆',n:'CyberPath graduate',ok:()=>(S.final||0)>=80},
{e:'💬',n:'Comic fan (all 5)',ok:()=>Object.keys(S.comic||{}).length>=5},
{e:'🃏',n:'Flashcard master (50)',ok:()=>Object.values(S.fc||{}).filter(b=>b>=3).length>=50}];

/* ---------- ui helpers ---------- */
function applyPrefs(){
 let t=S.set.theme;if(t==='system'&&A&&A.isNight)t=A.isNight()?'dark':'light';
 if(t==='system')root.removeAttribute('data-theme');else root.setAttribute('data-theme',t);
 root.setAttribute('data-size',S.set.size);
}
function head(){const r=rank();$('#xp').textContent='⚡ '+xp()+' XP';$('#rk').textContent=r.e+' '+r.n;$('#stk').textContent='🔥 '+streak()}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove('on'),2300)}
function confetti(n=44){if(reduced())return;const em=['🎉','⭐','🛡️','🔐','✨','🏆','💥'];for(let i=0;i<n;i++){const s=document.createElement('span');s.className='conf';s.textContent=em[i%em.length];s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.7+'s';s.style.fontSize=(16+Math.random()*16)+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),3500)}}
function modal(html,onClose){const m=document.createElement('div');m.className='modal';m.innerHTML='<div>'+html+'</div>';document.body.appendChild(m);m.addEventListener('click',e=>{const b=e.target.closest('[data-close]');if(b||e.target===m){m.remove();onClose&&onClose(b&&b.dataset.close)}});return m}
function celebrate(emoji,title,msg){confetti(60);modal(`<span class="em">${emoji}</span><h2>${title}</h2><p class="mute">${msg}</p><button class="btn" data-close="ok">Awesome! 🚀</button>`)}
function copyText(t){try{if(A&&A.copy){A.copy(t);toast('📋 Copied');return}}catch(e){}if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('📋 Copied'),()=>toast('Select the text and copy it'));else toast('Select the text and copy it')}
function shareText(t){if(A&&A.share){A.share(t)}else copyText(t)}
function checkBadges(){S.seen=S.seen||{};BADGES.forEach(b=>{if(b.ok()&&!S.seen[b.n]){S.seen[b.n]=1;setTimeout(()=>toast('🏅 Badge unlocked: '+b.n),900)}});save()}
const setTab=t=>document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
const backBtn=(h,t)=>`<button class="back" data-go="${h}">← ${t}</button>`;

/* ---------- home ---------- */
function nextStep(){
 if(S.place==null&&!Object.keys(S.done).length)return['#placement','🧭 Take the 5-minute placement test'];
 const ni=LV.findIndex((_,i)=>!passed(i));
 if(ni<0)return (S.final||0)>=80?['#cert','🏆 View your certificate']:['#final','🏆 Take the final exam'];
 if(!unlocked(ni))return['#level-'+(ni-1),'Continue'];
 const nl=LV[ni].lessons.findIndex((_,j)=>!S.done[ni+'-'+j]);
 return nl<0?['#quiz-'+ni,'📝 Take the '+LV[ni].name+' quiz']:['#lesson-'+ni+'-'+nl,'▶ '+LV[ni].lessons[nl].t];
}
function home(){
 const r=rank(),p=overall(),C=2*Math.PI*150,cta=nextStep(),g=S.set.goal,tn=todayN(),tip=GLOSSARY[(Math.floor(Date.now()/864e5))%GLOSSARY.length];
 app.innerHTML=`<section class="band hero"><div class="wrap hgrid"><div>
 <h1>Cyber security, from zero to architect</h1>
 <p>Five levels, ${totalL} lessons, 4 hands-on labs, quizzes and a final exam. Pass each level quiz with 70% to unlock the next.</p>
 <div class="rank"><span class="em">${r.e}</span><div style="flex:1"><small style="opacity:.8">Your current level</small><b>${r.n}</b>
 <div class="bar" style="margin-top:8px"><i id="obar"></i></div><small style="opacity:.85">${p}% of the full path${r.next?' · next: '+r.next.emoji+' '+r.next.name:' · all levels certified 🏆'}</small></div></div>
 <div class="stats"><div class="stat"><b>${p}%</b><span>Progress</span></div><div class="stat"><b>${Object.keys(S.done).length}/${totalL}</b><span>Lessons</span></div><div class="stat"><b>🔥${streak()}</b><span>Day streak</span></div><div class="stat"><b>${xp()}</b><span>XP</span></div></div>
 <button class="btn" data-go="${cta[0]}">${cta[1]}</button></div>
 <svg class="shield" viewBox="0 0 400 400" aria-label="Progress shield ${p}%">
 <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd1bf"/><stop offset="1" stop-color="#0a5a53"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <circle cx="200" cy="200" r="190" fill="url(#gl)"/><circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="14"/>
 <circle cx="200" cy="200" r="150" fill="none" stroke="#ff5a4e" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p/100)}" transform="rotate(-90 200 200)"/>
 <g class="scan"><path d="M200 50 A150 150 0 0 1 330 125" fill="none" stroke="#f5b62a" stroke-width="4" stroke-linecap="round" opacity=".8"/><circle cx="330" cy="125" r="7" fill="#f5b62a"/></g>
 <g class="pulse"><path d="M200 95 L285 128 V205 C285 258 248 292 200 310 C152 292 115 258 115 205 V128 Z" fill="rgba(0,0,0,.25)" transform="translate(6 8)"/><path d="M200 95 L285 128 V205 C285 258 248 292 200 310 C152 292 115 258 115 205 V128 Z" fill="url(#sg)" stroke="#fff" stroke-width="4"/><path d="M200 110 L270 138 V170 C240 165 210 150 200 110Z" fill="#fff" opacity=".18"/><rect x="172" y="188" width="56" height="46" rx="8" fill="#fff"/><path d="M182 188 V172 a18 18 0 0 1 36 0 V188" fill="none" stroke="#fff" stroke-width="8"/><circle cx="200" cy="207" r="6" fill="#0a5a53"/><rect x="197" y="207" width="6" height="14" rx="3" fill="#0a5a53"/></g>
 <text x="200" y="368" text-anchor="middle" fill="#fff" font-weight="800" font-size="30">${p}%</text></svg></div></section>
 <section class="band"><div class="wrap">
 <div class="row card hl" style="flex-direction:row"><div class="ring">${ring(tn/g*100,'var(--acc)',36,8,84)}<b>${Math.min(tn,g)}/${g}</b></div><div style="flex:1"><h3>🎯 Today's goal</h3><p class="mute" style="margin:2px 0">${tn>=g?'Goal reached! Keep the 🔥 streak alive tomorrow.':'Complete '+(g-tn)+' more activit'+(g-tn>1?'ies':'y')+' (lessons, quizzes or labs) today.'}</p></div></div>
 <div class="grid">
 <button class="card" data-go="#labs"><span class="e">🧪</span><h3>Hands-on labs</h3><small class="mute">${labCount()}/${LABS.length} completed · phishing, terminal, passwords, crypto</small></button>
 <button class="card" data-go="#placement"><span class="e">🧭</span><h3>Placement test</h3><small class="mute">${S.place!=null?'Last score '+S.place+'% · retake anytime':'Find your level in 15 questions'}</small></button>
 <button class="card" data-go="#me"><span class="e">📊</span><h3>Skill profile</h3><small class="mute">See your strengths across 8 security domains</small></button>
 <button class="card" data-go="#glossary"><span class="e">💡</span><h3>Term of the day: ${esc(tip[0])}</h3><small class="mute">${esc(tip[1])}</small></button></div>
 <div class="sec"><h2>Your learning path 🧭</h2><button class="back" data-go="#learn">See all →</button></div>
 ${pathHtml()}</div></section>`;
 requestAnimationFrame(()=>{const b=$('#obar');if(b)b.style.width=p+'%'});
}
function pathHtml(){return `<div class="path">${LV.map((l,i)=>{const u=unlocked(i),pc=lvPct(i);return `<button class="node${u?'':' lock'}" data-go="#level-${i}" style="animation-delay:${i*.07}s"><span class="badge">${ring(pc,passed(i)?'var(--ok)':'var(--acc)')}<span>${u?l.emoji:'🔒'}</span></span><span><small>Level ${i+1} · ${l.tag}</small><h3>${l.name}</h3><small>${passed(i)?'✅ Certified · best '+S.quiz[i]+'%':u?lvDone(i)+' of '+l.lessons.length+' lessons done':'🔒 Pass '+LV[i-1].name+' or test out'}</small></span><span class="pct">${pc}%</span></button>`}).join('')}</div>`}

/* ---------- learn ---------- */
function learn(){
 const all=LV.every((_,i)=>passed(i));
 app.innerHTML=`<section class="band"><div class="wrap">
 <h1>📚 Learn</h1><p class="mute">${totalL} lessons across 5 levels. Each level ends with a 10-question quiz drawn from a bank, so it changes every time.</p>
 <button class="card hl" data-go="#placement" style="margin-top:14px"><span class="e">🧭</span><h3>Placement test</h3><small class="mute">${S.place!=null?'Last score '+S.place+'%. Retake to unlock levels you already know.':'Already know some security? 15 questions find your starting level and unlock it.'}</small></button>
 ${pathHtml()}
 <div class="grid">
 <button class="card${all?' hl':''}" data-go="#final"><span class="e">${all?'🏆':'🔒'}</span><h3>Final exam</h3><small class="mute">${(S.final||0)>=80?'Passed with '+S.final+'% 🎉':all?'25 mixed questions, pass at 80% to earn your certificate':'Unlocks when all 5 levels are certified'}</small></button>
 <button class="card" data-go="#career"><span class="e">🚀</span><h3>Career hub</h3><small class="mute">Roles, certification roadmap, interview prep, portfolio</small></button>
 <button class="card" data-go="#glossary"><span class="e">📖</span><h3>Glossary</h3><small class="mute">${GLOSSARY.length} key terms explained simply</small></button>
 <button class="card" data-go="#comics"><span class="e">💬</span><h3>Comic library</h3><small class="mute">${Object.keys(S.comic||{}).length}/5 stories read</small></button>
 <button class="card" data-go="#cards-g"><span class="e">🃏</span><h3>Glossary flashcards</h3><small class="mute">${GLOSSARY.length} terms to master</small></button></div>
 <p class="mute" style="margin-top:14px">🧠 Mind maps, ✏️ sketch notes, 🃏 flashcards and 💬 comics are inside every level.</p>
 </div></section>`;
}
function level(i){
 const l=LV[i],u=unlocked(i);
 app.innerHTML=`<section class="band"><div class="wrap">${backBtn('#learn','All levels')}
 <div class="lhead"><span class="big">${l.emoji}</span><div><small class="mute">Level ${i+1} of 5 · ${l.tag}</small><h1>${l.name}</h1><p class="mute" style="margin:4px 0 0">${l.desc}</p></div></div>
 <div class="bar l" style="margin-top:16px"><i style="width:${lvPct(i)}%"></i></div>
 ${u?'':`<div class="qbox"><div><h3>🔒 This level is locked</h3><p style="margin:4px 0 0">Pass the ${LV[i-1].name} quiz, take the placement test, or test out now.</p></div></div>`}
 ${toolsHtml(i)}<div class="sec"><h2>📖 Lessons</h2></div>
 <div class="grid">${l.lessons.map((s,j)=>{const d=S.done[i+'-'+j];return `<button class="card${d?' done':''}" data-go="#lesson-${i}-${j}" ${u?'':'disabled'} style="animation-delay:${j*.04}s"><span class="e">${s.e}${S.bm[i+'-'+j]?' ⭐':''}</span><h3>${s.t}</h3><small class="mute">⏱️ ${s.m} min · <span class="st">${d?'✅ Completed':'Not started'}</span></small></button>`}).join('')}</div>
 <div class="qbox"><div><h3>📝 ${l.name} quiz · 10 questions</h3><p style="margin:4px 0 0">${S.quiz[i]!=null?'Best score: '+S.quiz[i]+'% '+(passed(i)?'✅':'· need 70%'):'Score 70% to get certified and unlock the next level.'}${S.set.timer?' ⏱️ Timer on.':''}</p></div>
 <button class="btn" data-go="#quiz-${i}">${u?'Start quiz':'Test out 🚀'}</button></div></div></section>`;
}
function lesson(i,j){
 const l=LV[i],s=l.lessons[j],id=i+'-'+j;if(!s||!unlocked(i))return go('#level-'+i);
 const last=j===l.lessons.length-1;
 app.innerHTML=`<section class="band"><div class="narrow read">${backBtn('#level-'+i,l.emoji+' '+l.name)}
 <div class="row" style="justify-content:space-between"><small class="mute">Lesson ${j+1} of ${l.lessons.length} · ⏱️ ${s.m} min</small><button class="star" id="bm" aria-label="Bookmark">${S.bm[id]?'⭐':'☆'}</button></div>
 <span class="em">${s.e}</span><h1 style="font-size:clamp(26px,5vw,38px)">${s.t}</h1>
 <p>${s.b}</p>${s.d&&DIAG[s.d]?`<div class="diag">${DIAG[s.d]}</div>`:''}
 <div class="box"><h3>🧠 Key points</h3><ul>${s.k.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="box try"><h3>🧪 Try it yourself</h3><p style="margin:0">${s.tr}</p></div>
 <div class="field"><label for="note">📝 My notes</label><textarea id="note" placeholder="Write what you learned in your own words…">${esc(S.notes[id]||'')}</textarea></div>
 <div class="nav2">${j>0?`<button class="btn ghost" data-go="#lesson-${i}-${j-1}">◀ Previous</button>`:'<span></span>'}
 <button class="btn" id="done">${S.done[id]?'✅ Done · ':'Mark complete · '}${last?'Go to quiz 📝':'Next ▶'}</button></div></div></section>`;
 $('#bm').onclick=()=>{S.bm[id]=S.bm[id]?0:1;if(!S.bm[id])delete S.bm[id];save();$('#bm').textContent=S.bm[id]?'⭐':'☆';toast(S.bm[id]?'⭐ Bookmarked':'Bookmark removed')};
 let t;$('#note').oninput=e=>{clearTimeout(t);t=setTimeout(()=>{S.notes[id]=e.target.value;save();checkBadges()},400)};
 $('#done').onclick=()=>{if(!S.done[id]){S.done[id]=1;activity();toast('🎯 Lesson complete! +10 XP');if(todayN()===S.set.goal)setTimeout(()=>celebrate('🎯','Daily goal reached!','Streak: 🔥 '+streak()+' day'+(streak()>1?'s':'')+'. See you tomorrow!'),400);head();checkBadges()}go(last?'#quiz-'+i:'#lesson-'+i+'-'+(j+1))};
}

/* ---------- quiz engine ---------- */
function prep(q,lv){const idx=shuffle(q.o.map((_,k)=>k));return {q:q.q,o:idx.map(k=>q.o[k]),a:idx.indexOf(q.a),x:q.x,d:q.d,lv}}
function runQuiz(cfg){
 const qs=cfg.qs;let n=0,score=0,tm;const res=[];
 const show=()=>{const Q=qs[n];
  app.innerHTML=`<section class="band"><div class="narrow">${backBtn(cfg.back,'Exit')}
  <div class="qprog"><span>${cfg.emoji} ${cfg.title}</span><span>Question ${n+1} of ${qs.length} · ✅ ${score}</span></div>
  <div class="qbar"><i style="width:${n/qs.length*100}%"></i></div>${S.set.timer?'<div class="tbar"><i id="tb"></i></div>':''}
  <h2>${Q.q}</h2><div class="opts" id="opts">${Q.o.map((o,k)=>`<button class="opt" data-k="${k}" style="animation-delay:${k*.05}s"><span class="k">${'ABCD'[k]}</span>${o}</button>`).join('')}</div>
  <div id="fb"></div></div></section>`;
  const answer=k=>{clearInterval(tm);const box=$('#opts');if(!box||box.classList.contains('ans'))return;box.classList.add('ans');
   box.children[Q.a].classList.add('right');const ok=k===Q.a;if(ok)score++;else if(k>=0)box.children[k].classList.add('wrong');
   res.push({Q,ok,k});const sk=S.sk[Q.d]||[0,0];sk[1]++;if(ok)sk[0]++;S.sk[Q.d]=sk;save();
   $('#fb').innerHTML=`<div class="fb"><b>${ok?'✅ Correct!':k<0?'⏰ Time up!':'❌ Not quite.'}</b> ${Q.x}</div><button class="btn" id="nx">${n<qs.length-1?'Next question ▶':'See results 🏁'}</button>`;
   const nx=$('#nx');nx.focus();nx.onclick=()=>{n++;n<qs.length?show():end()}};
  $('#opts').onclick=e=>{const b=e.target.closest('.opt');if(b)answer(+b.dataset.k)};
  if(S.set.timer){let left=30;const tb=$('#tb');tm=setInterval(()=>{left-=.25;if(tb)tb.style.width=(left/30*100)+'%';if(left<=0)answer(-1);if(!document.body.contains(tb))clearInterval(tm)},250)}
 };
 const end=()=>{const pct=Math.round(score/qs.length*100);activity();const r=cfg.finish(pct,res);head();
  const wrong=res.filter(x=>!x.ok);
  app.innerHTML=`<section class="band"><div class="narrow result">
  <span class="em">${r.ok?'🏆':'💪'}</span><div class="score">${pct}%</div><h2>${r.title}</h2><p class="mute">${score} of ${qs.length} correct. ${r.msg}</p>
  <div class="nav2" style="justify-content:center"><button class="btn ghost" id="retry">🔁 Try again</button>${r.action||''}</div>
  ${wrong.length?`<div class="review"><h3>🔍 Review your mistakes (${wrong.length})</h3>${wrong.map(w=>`<div class="box"><b>${w.Q.q}</b><p style="margin:6px 0 0">✅ ${w.Q.o[w.Q.a]}${w.k>=0?'<br><span class="mute">❌ You chose: '+w.Q.o[w.k]+'</span>':''}</p><p class="mute" style="margin:6px 0 0">${w.Q.x}</p></div>`).join('')}</div>`:'<p>🌟 Flawless, no mistakes to review!</p>'}
  <p><button class="back" data-go="#home">🏠 Home</button></p></div></section>`;
  $('#retry').onclick=()=>cfg.restart();if(r.after)r.after();checkBadges()};
 show();
}
function levelQuiz(i){
 const l=LV[i];
 runQuiz({title:l.name+' quiz',emoji:l.emoji,back:'#level-'+i,qs:shuffle(l.bank).slice(0,10).map(q=>prep(q,i)),restart:()=>levelQuiz(i),
  finish:(pct)=>{const was=passed(i);S.quiz[i]=Math.max(S.quiz[i]||0,pct);save();const ok=pct>=70;const nx=LV[i+1];
   return {ok,title:ok?(was?'Great revision!':'Level up! You are now a certified '+l.name):'Almost there, keep going',
    msg:ok?(nx?nx.emoji+' '+nx.name+' is unlocked.':'All levels done. The 🏆 final exam is open!'):'You need 70% (7 of 10). Review the mistakes below and try again.',
    action:ok?(nx?`<button class="btn" data-go="#level-${i+1}">Go to ${nx.name} ▶</button>`:`<button class="btn" data-go="#final">🏆 Final exam</button>`):`<button class="btn" data-go="#level-${i}">📚 Back to lessons</button>`,
    after:()=>{if(ok&&!was)celebrate(l.emoji,'Level up! 🎉','You are now a certified '+l.name+'. '+(nx?'Next stop: '+nx.emoji+' '+nx.name:'Time for the final exam!'));else if(ok)confetti(30)}}}});
}
function placement(){
 runQuiz({title:'Placement test',emoji:'🧭',back:'#learn',qs:LV.flatMap((l,i)=>shuffle(l.bank).slice(0,3).map(q=>prep(q,i))),restart:placement,
  finish:(pct,res)=>{let start=0;for(let i=0;i<LV.length;i++){const c=res.filter(r=>r.Q.lv===i&&r.ok).length;if(c>=2)start=i+1;else break}
   const lv=Math.min(start,LV.length-1);S.place=pct;S.unlock=Math.max(S.unlock||0,lv);save();
   return {ok:start>0,title:start>=LV.length?'Expert! All levels unlocked':'Start at '+LV[lv].emoji+' '+LV[lv].name,
    msg:start>0?'Levels up to '+LV[lv].name+' are unlocked. Take their quizzes to get certified.':'Perfect place to begin: the Student level builds every foundation.',
    action:`<button class="btn" data-go="#level-${lv}">Go to ${LV[lv].name} ▶</button>`}}});
}
function finalExam(){
 if(!LV.every((_,i)=>passed(i))){app.innerHTML=`<section class="band"><div class="narrow result">${backBtn('#learn','Learn')}<span class="em">🔒</span><h2>Final exam locked</h2><p class="mute">Get certified in all 5 levels first. You have ${LV.filter((_,i)=>passed(i)).length} of 5.</p><button class="btn" data-go="#learn">📚 Continue learning</button></div></section>`;return}
 runQuiz({title:'Final exam',emoji:'🏆',back:'#learn',qs:shuffle(LV.flatMap((l,i)=>shuffle(l.bank).slice(0,5).map(q=>prep(q,i)))),restart:finalExam,
  finish:(pct)=>{S.final=Math.max(S.final||0,pct);const ok=pct>=80;if(ok&&!S.cert)S.cert={date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}),score:pct};if(ok&&S.cert)S.cert.score=Math.max(S.cert.score,pct);save();
   return {ok,title:ok?'You are a CyberPath graduate! 🎓':'So close!',msg:ok?'Your certificate is ready.':'You need 80% (20 of 25).',action:ok?'<button class="btn" data-go="#cert">📜 View certificate</button>':'',after:()=>{if(ok)celebrate('🏆','Graduated!','You completed the full path from Student to Solution Architect.')}}}});
}
function cert(){
 if(!S.cert)return go('#final');
 const nm=S.set.name||'CyberPath Learner';
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#me','Me')}
 <div class="cert"><span class="em">🛡️</span><p class="mute">Certificate of completion</p><div class="nm">${esc(nm)}</div><p>has completed all five levels of <b>CyberPath Academy</b><br>🎓 Student · 🔎 Analyst · 🛠️ Specialist · 💼 Consultant · 🏛️ Solution Architect</p><h2>Final exam score: ${S.cert.score}%</h2><p class="mute">${S.cert.date}</p></div>
 <div class="field"><label for="cn">Name on certificate</label><input type="text" id="cn" value="${esc(S.set.name)}" placeholder="Your full name"></div>
 <div class="nav2"><button class="btn teal" id="cs">📤 Share achievement</button><span class="mute" style="align-self:center">Tip: take a screenshot to save it 📸</span></div></div></section>`;
 $('#cn').onchange=e=>{S.set.name=e.target.value.trim();save();cert()};
 $('#cs').onclick=()=>shareText('🛡️ I just graduated from CyberPath Academy with '+S.cert.score+'% in the final exam, completing all 5 levels from Student to Solution Architect! 🎓🏆');
}

/* ---------- labs ---------- */
function labs(){
 app.innerHTML=`<section class="band"><div class="wrap"><h1>🧪 Hands-on labs</h1><p class="mute">Safe simulations that run entirely inside the app. +30 XP each.</p>
 <div class="grid">${LABS.map((l,k)=>`<button class="card${S.labs[l.id]?' done':''}" data-go="#lab-${l.id}" style="animation-delay:${k*.06}s"><span class="e">${l.e}</span><h3>${l.t}</h3><small class="mute">${l.d}</small><small class="st">${S.labs[l.id]?'✅ Completed':'▶ Start'}</small></button>`).join('')}</div>
 <div class="box try" style="margin-top:24px"><h3>🏗️ Go further: build a real lab</h3><p style="margin:0">Install VirtualBox, Kali Linux and a vulnerable VM such as Metasploitable or OWASP Juice Shop. Practise only on machines you own.</p></div></div></section>`;
}
function labDone(id,t){if(!S.labs[id]){S.labs[id]=1;activity();save();head();celebrate('🧪','Lab complete!',t+' +30 XP');checkBadges()}}
const PH=[
{id:'from',x:'The sender domain <b>securebank-verify-login.co</b> is not the bank\'s real domain. Attackers register look-alike domains.'},
{id:'subj',x:'Extreme <b>urgency</b> ("blocked in 2 hours") pushes you to act before thinking.'},
{id:'greet',x:'A <b>generic greeting</b>. Your real bank knows your name.'},
{id:'link',x:'The button text shows one address but the real link goes to <b>sb-secure-check.xyz</b>. Always check where a link really points.'},
{id:'otp',x:'<b>No real bank ever asks for your OTP</b>. Sharing it hands over your account.'},
{id:'att',x:'<b>Statement.pdf.exe</b> is a program pretending to be a PDF. Double extensions are a classic malware trick.'}];
function labPhish(){
 const found=new Set();
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#labs','Labs')}<h1>🎣 Phishing spotter</h1><p class="mute">Tap every suspicious part of this email. Found: <b id="pc">0</b>/6</p>
 <div class="mail"><div><small class="mute">From</small><br><span class="flag" data-f="from">SecureBank Support &lt;alerts@securebank-verify-login.co&gt;</span></div>
 <div><small class="mute">Subject</small><br><span class="flag" data-f="subj">⚠️ URGENT: Your account will be BLOCKED in 2 hours!</span></div>
 <div><p><span class="flag" data-f="greet">Dear Valued Customer,</span></p><p><span class="flag" data-n="1">We detected unusual activity on your account.</span> To keep your account active, verify your details now.</p>
 <p><span class="flag" data-f="link"><span class="fake">Verify my account</span><br><small class="mute">🔗 Link goes to: http://sb-secure-check.xyz/login</small></span></p>
 <p><span class="flag" data-f="otp">Please also reply with the OTP you receive to confirm your identity.</span></p>
 <p>📎 <span class="flag" data-f="att">Account_Statement.pdf.exe</span></p><p><span class="flag" data-n="1">Thank you,<br>SecureBank Team</span></p></div></div>
 <div id="pf"></div></div></section>`;
 app.querySelector('.mail').onclick=e=>{const f=e.target.closest('.flag');if(!f)return;
  if(f.dataset.n){$('#pf').innerHTML='<div class="fb">👍 This part looks normal on its own. Keep looking!</div>';return}
  const p=PH.find(x=>x.id===f.dataset.f);f.classList.add('found');
  if(!found.has(p.id)){found.add(p.id);$('#pc').textContent=found.size}
  $('#pf').innerHTML=`<div class="fb">🚩 <b>Red flag ${found.size}/6:</b> ${p.x}</div>`+(found.size===6?'<div class="fb">🏆 <b>All six found!</b> When in doubt: don\'t click, verify through the official app or number, and report it.</div>':'');
  if(found.size===6)labDone('phish','Sharp eyes! You spotted every red flag.')};
}
const FS={'notes.txt':'Ticket #4821: Users say the web server is slow since 02:00.\nCheck auth.log for suspicious login attempts.','auth.log':(()=>{const L=[];for(let k=0;k<14;k++)L.push(`Nov 28 02:${String(10+k).padStart(2,'0')}:0${k%10} web01 sshd[${4100+k}]: Failed password for ${k%3?'root':'admin'} from 203.0.113.45 port ${51000+k*7} ssh2`);L.splice(5,0,'Nov 28 02:14:51 web01 sshd[4122]: Accepted password for pankaj from 192.168.1.20 port 50122 ssh2');L.splice(11,0,'Nov 28 02:19:33 web01 sshd[4140]: Failed password for pankaj from 192.168.1.20 port 50199 ssh2');return L.join('\n')})()};
const TASKS=[{t:'Find out who you are logged in as',r:/^whoami$/},{t:'List the files here',r:/^ls( -la?)?$/},{t:'Read the ticket in notes.txt',r:/^cat notes\.txt$/},{t:'Search auth.log for failed logins',r:/^grep .*failed.* auth\.log/i},{t:'Block the attacking IP with block <ip>',r:/^block 203\.0\.113\.45$/}];
function labTerm(){
 const done=new Set();
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#labs','Labs')}<h1>💻 Terminal: catch the attacker</h1><p class="mute">You are a SOC analyst on server <b>web01</b>. Complete the tasks. Type <code>help</code> for commands.</p>
 <ul class="tasks" id="tk"></ul><div class="term" id="out"><div>Welcome to web01 (Ubuntu 24.04 LTS) 🐧</div><div class="mute">Type help to begin.</div></div>
 <form class="tin" id="tf"><input type="text" id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type a command…" aria-label="Command"><button class="btn">⏎</button></form></div></section>`;
 const out=$('#out'),tk=$('#tk');
 const drawT=()=>tk.innerHTML=TASKS.map((t,k)=>`<li>${done.has(k)?'✅':'⬜'} ${t.t}</li>`).join('');drawT();
 const print=(t,c)=>{const d=document.createElement('div');if(c)d.className=c;d.textContent=t;out.appendChild(d);out.scrollTop=out.scrollHeight};
 const run=raw=>{const cmd=raw.trim().replace(/\s+/g,' ');print('analyst@web01:~$ '+cmd,'ps');if(!cmd)return;
  const [c,...a]=cmd.split(' ');let o='';
  if(c==='help')o='Commands: whoami, pwd, ls, cat <file>, grep <word> <file>, grep … | wc -l, ss -tulpn, ps, clear, block <ip>';
  else if(c==='whoami')o='analyst';else if(c==='pwd')o='/home/analyst';
  else if(c==='ls')o=a.includes('-la')||a.includes('-l')?'-rw-r----- 1 root adm   2.1K auth.log\n-rw-r--r-- 1 analyst analyst 112 notes.txt':'auth.log  notes.txt';
  else if(c==='cat')o=FS[a[0]]||('cat: '+(a[0]||'')+': No such file or directory');
  else if(c==='grep'){const m=cmd.match(/^grep (?:-i )?["']?([^"'|]+?)["']? (\S+)( \| wc -l)?$/);if(!m||!FS[m[2]])o='usage: grep <word> <file>';else{const re=new RegExp(m[1].replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i');const hits=FS[m[2]].split('\n').filter(x=>re.test(x));o=m[3]?String(hits.length):(hits.join('\n')||'(no matches)');if(m[3]||hits.length)setTimeout(()=>print('💡 Hint: one IP keeps failing again and again. That is a brute-force attack.','mute'),300)}}
  else if(c==='ss')o='Netid State  Local Address:Port  Process\ntcp   LISTEN 0.0.0.0:22          sshd\ntcp   LISTEN 0.0.0.0:443         nginx';
  else if(c==='ps')o='PID  CMD\n1    systemd\n812  sshd\n930  nginx\n4188 bash';
  else if(c==='clear'){out.innerHTML='';}
  else if(c==='block'){if(a[0]==='203.0.113.45')o='🛡️ Firewall rule added: DROP all traffic from 203.0.113.45';else if(a[0]==='192.168.1.20')o='⚠️ That is pankaj, an internal user who mistyped once. Look for the IP with many failures.';else o='usage: block <ip>'}
  else o=c+': command not found (try help)';
  if(o)print(o,o.includes('not found')||o.startsWith('usage')?'er':'');
  TASKS.forEach((t,k)=>{if(!done.has(k)&&t.r.test(cmd)){done.add(k);drawT();toast('✅ Task '+(k+1)+' done')}});
  if(done.size===TASKS.length)labDone('term','Attacker blocked. Great investigation!')};
 $('#tf').onsubmit=e=>{e.preventDefault();run($('#ti').value);$('#ti').value=''};
}
const COMMON=['123456','password','123456789','12345678','qwerty','111111','abc123','password1','iloveyou','admin','welcome','india123','letmein','monkey','dragon','sunshine','qwerty123','000000'];
function fmtTime(s){if(s<1)return 'instantly ⚡';const u=[['years',31536e3],['days',86400],['hours',3600],['minutes',60],['seconds',1]];for(const [n,v] of u)if(s>=v){const x=s/v;return x>1e9?'longer than the age of the universe 🌌':(x>=1e6?x.toExponential(1):Math.round(x).toLocaleString('en-IN'))+' '+n}return 'instantly'}
function labPass(){
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#labs','Labs')}<h1>🔑 Password strength lab</h1><p class="mute">Type a <b>made-up</b> password (never a real one). Nothing is saved or sent anywhere.</p>
 <div class="field"><input type="text" id="pw" autocomplete="off" spellcheck="false" placeholder="e.g. Tiger@123 or purple-mango-river-cloud"></div>
 <div class="meter"><i id="pm" style="width:0"></i></div><div id="pr" class="box"><p style="margin:0">Start typing to see the analysis…</p></div>
 <div class="box try"><h3>🎯 Challenge</h3><p style="margin:0">Create a password with at least <b>70 bits</b> of strength that is not a common password. Tip: 4–5 random words beat short complex ones.</p></div></div></section>`;
 $('#pw').oninput=e=>{const p=e.target.value;if(!p){$('#pr').innerHTML='<p style="margin:0">Start typing…</p>';$('#pm').style.width=0;return}
  let pool=0;if(/[a-z]/.test(p))pool+=26;if(/[A-Z]/.test(p))pool+=26;if(/\d/.test(p))pool+=10;if(/[^a-zA-Z0-9]/.test(p))pool+=33;
  const common=COMMON.includes(p.toLowerCase())||/^(.)\1+$/.test(p);let bits=common?4:Math.round(p.length*Math.log2(pool||1));
  const secs=Math.pow(2,bits)/2/1e10,lvl=bits<36?['😱 Very weak','var(--bad)']:bits<50?['😟 Weak','#f08c00']:bits<70?['🙂 Okay','var(--gold)']:['💪 Strong','var(--ok)'];
  $('#pm').style.width=Math.min(100,bits/100*100)+'%';$('#pm').style.background=lvl[1];
  $('#pr').innerHTML=`<h3>${lvl[0]} · ${bits} bits</h3><ul><li>Length: <b>${p.length}</b> characters</li><li>Character pool: <b>${pool}</b> (${[/[a-z]/.test(p)&&'lowercase',/[A-Z]/.test(p)&&'UPPERCASE',/\d/.test(p)&&'digits',/[^a-zA-Z0-9]/.test(p)&&'symbols'].filter(Boolean).join(', ')})</li><li>⏱️ Offline crack time at 10 billion guesses/sec: <b>${fmtTime(secs)}</b></li>${common?'<li>🚨 This is one of the most common passwords. Attackers try these first.</li>':''}</ul><p class="mute" style="margin:0">Real attackers also use dictionaries and patterns, so true strength can be lower. Use a password manager + MFA.</p>`;
  if(bits>=70&&!common)labDone('pass','Strong password built. Remember: length + uniqueness + MFA.')};
}
/* compact SHA-256 */
function sha256(str){const b=new TextEncoder().encode(str),K=[],H=[];let n=2,c=0;while(c<64){let p=true;for(let i=2;i*i<=n;i++)if(n%i===0){p=false;break}if(p){if(c<8)H[c]=(Math.pow(n,.5)%1)*4294967296|0;K[c++]=(Math.pow(n,1/3)%1)*4294967296|0}n++}
 const l=b.length,len=((l+9+63)>>6)<<6,m=new Uint8Array(len);m.set(b);m[l]=0x80;const dv=new DataView(m.buffer);dv.setUint32(len-4,l*8);dv.setUint32(len-8,Math.floor(l*8/4294967296));
 const W=new Array(64),r=(x,y)=>(x>>>y)|(x<<(32-y));
 for(let o=0;o<len;o+=64){for(let i=0;i<16;i++)W[i]=dv.getUint32(o+i*4);for(let i=16;i<64;i++){const s0=r(W[i-15],7)^r(W[i-15],18)^(W[i-15]>>>3),s1=r(W[i-2],17)^r(W[i-2],19)^(W[i-2]>>>10);W[i]=(W[i-16]+s0+W[i-7]+s1)|0}
  let [a,bb,cc,d,e,f,g,h]=H;for(let i=0;i<64;i++){const S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+W[i])|0,S0=r(a,2)^r(a,13)^r(a,22),mj=(a&bb)^(a&cc)^(bb&cc),t2=(S0+mj)|0;h=g;g=f;f=e;e=(d+t1)|0;d=cc;cc=bb;bb=a;a=(t1+t2)|0}
  H[0]=(H[0]+a)|0;H[1]=(H[1]+bb)|0;H[2]=(H[2]+cc)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0}
 return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
const caesar=(t,s)=>t.replace(/[a-z]/gi,ch=>{const base=ch<='Z'?65:97;return String.fromCharCode((ch.charCodeAt(0)-base+s+26)%26+base)});
function labCrypto(){
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#labs','Labs')}<h1>🗝️ Crypto playground</h1>
 <h2 style="margin-top:18px">1. Caesar cipher 🏛️</h2><p class="mute">Julius Caesar shifted each letter by a fixed number. Move the slider and watch.</p>
 <div class="field"><input type="text" id="cp" value="Attack at dawn"></div><div class="field"><label for="cs">Shift: <span id="cv">3</span></label><input type="range" id="cs" min="1" max="25" value="3"></div>
 <div class="hash" id="co"></div>
 <div class="box try"><h3>🎯 Challenge: decode this intercepted message</h3><p class="hash" style="font-size:16px;font-weight:700">WKLQN EHIRUH BRX FOLFN</p><form id="cf" class="tin"><input type="text" id="ca" placeholder="Your answer" autocomplete="off"><button class="btn">Check</button></form><p id="cr" class="mute" style="margin:8px 0 0">Hint: try shifting back by the same amount Caesar used. Weak ciphers fall to brute force: there are only 25 keys!</p></div>
 <h2 style="margin-top:24px">2. SHA-256 hashing #️⃣</h2><p class="mute">Change one letter and the whole hash changes (the avalanche effect). You cannot reverse a hash back to the text.</p>
 <div class="field"><input type="text" id="h1" value="hello"></div><div class="hash" id="ho1"></div>
 <div class="field"><input type="text" id="h2" value="hellO"></div><div class="hash" id="ho2"></div><p id="hd" class="mute"></p></div></section>`;
 const upd=()=>{const s=+$('#cs').value;$('#cv').textContent=s;$('#co').textContent='🔒 '+caesar($('#cp').value,s)};
 $('#cp').oninput=upd;$('#cs').oninput=upd;upd();
 $('#cf').onsubmit=e=>{e.preventDefault();const ok=$('#ca').value.toUpperCase().replace(/\s+/g,'')==='THINKBEFOREYOUCLICK';$('#cr').innerHTML=ok?'✅ <b>THINK BEFORE YOU CLICK</b>: shift 3, exactly like Caesar. Modern ciphers like AES have 2<sup>256</sup> keys, so brute force is impossible.':'❌ Not yet. Try the slider: decode means shifting the other way.';if(ok)labDone('crypto','Cipher cracked like a codebreaker!')};
 const hu=()=>{const a=sha256($('#h1').value),b=sha256($('#h2').value);$('#ho1').textContent=a;$('#ho2').textContent=b;let d=0;for(let i=0;i<64;i++)if(a[i]!==b[i])d++;$('#hd').textContent=a===b?'Identical input → identical hash.':'🔀 '+d+' of 64 hex characters differ.'};
 $('#h1').oninput=hu;$('#h2').oninput=hu;hu();
}

/* ---------- search, glossary, career ---------- */
function search(){
 app.innerHTML=`<section class="band"><div class="narrow"><h1>🔍 Search</h1><div class="field"><input type="search" id="sq" placeholder="Search lessons and terms, e.g. TLS, phishing, Kerberos" aria-label="Search"></div><div id="sr"></div></div></section>`;
 const draw=q=>{q=q.trim().toLowerCase();
  if(!q){const b=Object.keys(S.bm);$('#sr').innerHTML=`<h3>⭐ Bookmarks</h3>${b.length?b.map(id=>{const [i,j]=id.split('-').map(Number);const s=LV[i].lessons[j];return `<button class="card" data-go="#lesson-${id}" style="margin:8px 0"><span>${s.e} <b>${s.t}</b></span><small class="mute">${LV[i].emoji} ${LV[i].name}</small></button>`}).join(''):'<p class="mute">Tap ☆ on any lesson to bookmark it.</p>'}<p class="mute">Or browse the full <a href="#glossary">📖 glossary</a>.</p>`;return}
  const L=[];LV.forEach((l,i)=>l.lessons.forEach((s,j)=>{const txt=(s.t+' '+strip(s.b)+' '+s.k.map(strip).join(' ')).toLowerCase();if(txt.includes(q))L.push(`<button class="card" data-go="#lesson-${i}-${j}" style="margin:8px 0"${unlocked(i)?'':' disabled'}><span>${s.e} <b>${s.t}</b></span><small class="mute">${l.emoji} ${l.name}${unlocked(i)?'':' · 🔒 locked'}</small></button>`)}));
  const G=GLOSSARY.filter(g=>(g[0]+' '+g[1]).toLowerCase().includes(q));
  $('#sr').innerHTML=(L.length?`<h3>📚 Lessons (${L.length})</h3>`+L.join(''):'')+(G.length?`<h3 style="margin-top:16px">📖 Terms (${G.length})</h3><dl class="gl">${G.map(g=>`<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl>`:'')+(!L.length&&!G.length?'<p class="mute">🤷 No matches. Try a shorter word.</p>':'')};
 $('#sq').oninput=e=>draw(e.target.value);draw('');
}
function glossary(){app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#learn','Learn')}<h1>📖 Glossary</h1><p class="mute">${GLOSSARY.length} terms every security professional uses.</p><dl class="gl">${GLOSSARY.map(g=>`<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl></div></section>`}
function career(){
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#learn','Learn')}<h1>🚀 Career hub</h1><p class="mute">Roles and certifications that match each level, plus interview prep.</p>
 ${CAREER.map(c=>`<div class="box"><h3>${LV[c.lv].emoji} ${LV[c.lv].name} ${passed(c.lv)?'✅':''}</h3><p style="margin:4px 0"><b>Roles:</b> ${c.roles}</p><p style="margin:4px 0"><b>Certifications:</b></p><ul>${c.certs.map(x=>`<li>🎖️ ${x}</li>`).join('')}</ul></div>`).join('')}
 <h2 style="margin-top:26px">🎤 Interview practice</h2><p class="mute">Answer out loud, then tap to see the key points.</p>
 ${INTERVIEW.map(q=>`<details class="box"><summary><b>${q[0]}</b></summary><p style="margin:8px 0 0">💡 ${q[1]}</p></details>`).join('')}
 <h2 style="margin-top:26px">🗂️ Build a portfolio</h2><ul>${PORTFOLIO.map(p=>`<li>${p}</li>`).join('')}</ul></div></section>`;
}

/* ---------- me & prefs ---------- */
function me(){
 const r=rank(),doms=Object.keys(DOMAINS),notes=Object.keys(S.notes).filter(k=>S.notes[k]&&S.notes[k].trim());
 app.innerHTML=`<section class="band"><div class="narrow">
 <div class="row"><span style="font-size:60px;animation:bob 3s infinite;display:inline-block">${r.e}</span><div><small class="mute">${esc(S.set.name||'Learner')}</small><h1>${r.n}</h1><p class="mute" style="margin:0">⚡ ${xp()} XP · 🔥 ${streak()}-day streak · ${overall()}% complete</p></div></div>
 <h2 style="margin-top:26px">📊 Skill profile</h2><p class="mute">Based on every quiz answer you have given.</p>
 ${doms.map(d=>{const s=S.sk[d]||[0,0],p=s[1]?Math.round(s[0]/s[1]*100):0;return `<div class="skill"><span>${DOMAINS[d]}</span><div class="bar l"><i style="width:${p}%"></i></div><b>${s[1]?p+'%':'–'}</b></div>`}).join('')}
 ${(()=>{const t=doms.filter(d=>(S.sk[d]||[0,0])[1]>=3).sort((a,b)=>S.sk[a][0]/S.sk[a][1]-S.sk[b][0]/S.sk[b][1]);return t.length?`<p class="box">💡 Focus area: <b>${DOMAINS[t[0]]}</b>. Search for it in 🔍 to revise.</p>`:''})()}
 <h2 style="margin-top:26px">🏅 Badges (${BADGES.filter(b=>b.ok()).length}/${BADGES.length})</h2><div class="badges">${BADGES.map((b,k)=>`<span class="bdg${b.ok()?'':' off'}" style="animation-delay:${k*.03}s"><span>${b.e}</span>${b.n}</span>`).join('')}</div>
 <div class="grid" style="margin-top:26px">
 ${S.cert?'<button class="card hl" data-go="#cert"><span class="e">📜</span><h3>My certificate</h3><small class="mute">Final exam '+S.cert.score+'%</small></button>':''}
 <button class="card" data-go="#search"><span class="e">⭐</span><h3>Bookmarks</h3><small class="mute">${Object.keys(S.bm).length} saved lessons</small></button>
 <button class="card" id="nt"><span class="e">📝</span><h3>My notes</h3><small class="mute">${notes.length} lessons with notes</small></button>
 <button class="card" data-go="#career"><span class="e">🚀</span><h3>Career hub</h3><small class="mute">Roles, certs, interview prep</small></button>
 <button class="card" data-go="#prefs"><span class="e">⚙️</span><h3>Settings & backup</h3><small class="mute">Theme, text size, goal, reminders, backup</small></button></div>
 <div id="nl"></div></div></section>`;
 $('#nt').onclick=()=>{$('#nl').innerHTML=notes.length?'<h2 style="margin-top:24px">📝 My notes</h2>'+notes.map(id=>{const [i,j]=id.split('-').map(Number);return `<div class="box"><b>${LV[i].lessons[j].e} ${LV[i].lessons[j].t}</b><p style="white-space:pre-wrap;margin:6px 0 0">${esc(S.notes[id])}</p></div>`}).join(''):'<p class="box">No notes yet. Add them at the bottom of any lesson.</p>';$('#nl').scrollIntoView({behavior:'smooth'})};
}
function prefs(){
 const seg=(k,opts)=>`<div class="seg" data-k="${k}">${opts.map(o=>`<button data-v="${o[0]}" class="${String(S.set[k])===String(o[0])?'on':''}">${o[1]}</button>`).join('')}</div>`;
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#me','Me')}<h1>⚙️ Settings</h1>
 <div class="field"><label>🎨 Theme</label>${seg('theme',[['system','📱 System'],['light','☀️ Light'],['dark','🌙 Dark']])}</div>
 <div class="field"><label>🔠 Text size</label>${seg('size',[['s','Small'],['m','Medium'],['l','Large'],['xl','Extra large']])}</div>
 <div class="field"><label>🎯 Daily goal (activities per day)</label>${seg('goal',[[1,'1'],[2,'2'],[3,'3'],[5,'5']])}</div>
 <div class="field"><label>⏱️ Quiz timer (30 seconds per question)</label>${seg('timer',[[false,'Off'],[true,'On']])}</div>
 <div class="field"><label for="nm">👤 Your name (for the certificate)</label><input type="text" id="nm" value="${esc(S.set.name)}" placeholder="Your full name"></div>
 <div class="field"><label for="rt">🔔 Daily reminder</label>${A&&A.setReminder?`<div class="tin"><input type="time" id="rt" value="${S.set.rem||'20:00'}"><button class="btn teal" id="rs">${S.set.rem?'Update':'Turn on'}</button>${S.set.rem?'<button class="btn ghost" id="ro">Off</button>':''}</div><small class="mute">${S.set.rem?'On at '+S.set.rem+' every day.':'Get a nudge to keep your streak.'}</small>`:'<p class="mute" style="margin:0">Reminders work in the Android app.</p>'}</div>
 <h2 style="margin-top:26px">💾 Backup & restore</h2><p class="mute">Your progress is stored on this device. Copy or share the backup code (e.g. to WhatsApp or Drive) before changing phones or reinstalling.</p>
 <div class="nav2" style="justify-content:flex-start"><button class="btn teal" id="bk">📋 Copy backup</button>${A&&A.share?'<button class="btn ghost" id="bs">📤 Share backup</button>':''}</div>
 <div class="field"><label for="rc">Restore from backup code</label><textarea id="rc" placeholder="Paste your backup code here"></textarea><button class="btn" id="rb" style="margin-top:8px">♻️ Restore</button></div>
 <h2 style="margin-top:26px">🧹 Danger zone</h2><button class="btn ghost" id="rst" style="color:var(--bad)">Reset all progress</button></div></section>`;
 app.querySelectorAll('.seg').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=g.dataset.k;let v=b.dataset.v;if(k==='goal')v=+v;if(k==='timer')v=v==='true';S.set[k]=v;save();applyPrefs();prefs();toast('✅ Saved')});
 $('#nm').onchange=e=>{S.set.name=e.target.value.trim();save();toast('✅ Name saved')};
 if($('#rs'))$('#rs').onclick=()=>{const v=$('#rt').value||'20:00';const [h,m]=v.split(':').map(Number);try{A.setReminder(h,m);S.set.rem=v;save();toast('🔔 Reminder set for '+v);prefs()}catch(e){toast('Could not set reminder')}};
 if($('#ro'))$('#ro').onclick=()=>{try{A.cancelReminder()}catch(e){}S.set.rem='';save();toast('🔕 Reminder off');prefs()};
 const code=()=>'CYBERPATH:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
 $('#bk').onclick=()=>copyText(code());if($('#bs'))$('#bs').onclick=()=>shareText(code());
 $('#rb').onclick=()=>{try{const t=$('#rc').value.trim().replace(/^CYBERPATH:/,'');const o=JSON.parse(decodeURIComponent(escape(atob(t))));if(!o.done||!o.set)throw 0;S=Object.assign(JSON.parse(JSON.stringify(DEF)),o);S.set=Object.assign({},DEF.set,o.set);save();applyPrefs();head();toast('♻️ Progress restored!');confetti(24);go('#home')}catch(e){toast('❌ That code is not valid')}};
 $('#rst').onclick=()=>modal('<span class="em">🧹</span><h2>Reset everything?</h2><p class="mute">Lessons, scores, labs, notes, badges and streak will be cleared.</p><div class="nav2"><button class="btn ghost" data-close="no">Cancel</button><button class="btn" data-close="yes">Reset</button></div>',v=>{if(v==='yes'){const keep=S.set;S=JSON.parse(JSON.stringify(DEF));S.set=keep;save();head();go('#home');toast('Progress reset')}});
}

/* ---------- study tools: mind map, sketch notes, flashcards, comics ---------- */
const HUES=[168,8,42,210,280,330,95,190,25,250,140,300,60];
function mindmap(i){
 const l=LV[i];
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#level-'+i,l.emoji+' '+l.name)}
 <h1>🧠 Mind map</h1><p class="mute">The whole ${l.name} level on one page. Tap a branch to open its key ideas; tap ▶ to go to the lesson.</p>
 <div class="mm"><div class="mmc"><span>${l.emoji}</span><b>${l.name}</b><small>${l.tag}</small></div>
 <div class="mms">${l.lessons.map((s,j)=>`<div class="mmi ${j%2?'R':'L'}" style="--h:${HUES[j%HUES.length]};animation-delay:${.15+j*.07}s"><button class="mmn" data-j="${j}"><span class="mme">${s.e}</span>${s.t}</button>
 <div class="mmk" id="mk${j}">${s.k.map(k=>`<span class="mmp">${strip(k).split(/[:;]/)[0].slice(0,70)}</span>`).join('')}${unlocked(i)?`<button class="mmgo" data-go="#lesson-${i}-${j}">▶ Open lesson</button>`:''}</div></div>`).join('')}</div>
 <div class="mmc end">🏁 Quiz: 10 questions · pass 70%</div></div>
 <div class="nav2"><button class="btn ghost" data-go="#sketch-${i}">✏️ Sketch notes</button><button class="btn" data-go="#cards-${i}">🃏 Flashcards</button></div></div></section>`;
 app.querySelector('.mms').onclick=e=>{const b=e.target.closest('.mmn');if(!b)return;const k=$('#mk'+b.dataset.j);const open=k.classList.toggle('on');b.classList.toggle('on',open)};
}
function sketch(i){
 const l=LV[i],sk=SKETCH[i]||[],tilt=[-1.6,1.2,-.8,1.7,-1.3,.9];
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#level-'+i,l.emoji+' '+l.name)}
 <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></svg>
 <div class="paper"><div class="ptitle"><span class="pem">${l.emoji}</span><h1><mark>Sketch notes</mark></h1><p>Level ${i+1} · ${l.name} ✏️</p></div>
 <div class="skg">${l.lessons.map((s,j)=>`<div class="sk" style="--r:${tilt[j%tilt.length]}deg;--hl:${['#fff176','#ffab91','#a5d6a7','#90caf9','#ce93d8'][j%5]};animation-delay:${j*.06}s"><span class="skb"></span><span class="skn">${j+1}</span><div class="ske">${s.e}</div><h3><span>${s.t}</span></h3><p>${sk[j]||strip(s.k[0])}</p><svg class="skl" viewBox="0 0 120 10" preserveAspectRatio="none"><path d="M2 6 Q 30 1 60 6 T 118 5" fill="none" stroke="#2d3a38" stroke-width="2" stroke-linecap="round"/></svg></div>`).join('')}</div>
 ${l.lessons.some(s=>s.d)?`<div class="psec"><h3><mark>Doodle diagrams</mark> 🖍️</h3>${l.lessons.filter(s=>s.d&&DIAG[s.d]).map(s=>`<div class="pdi"><b>${s.e} ${s.t}</b>${DIAG[s.d]}</div>`).join('')}</div>`:''}
 <p class="pfoot">✍️ Tip: redraw this page by hand on paper. Drawing it yourself doubles what you remember!</p></div>
 <div class="nav2"><button class="btn ghost" data-go="#mind-${i}">🧠 Mind map</button><button class="btn" data-go="#comic-${i}">💬 Read the comic</button></div></div></section>`;
}
function deckOf(d){return d==='g'?{name:'Glossary',emoji:'📖',back:'#learn',cards:GLOSSARY.map((g,k)=>({id:'G'+k,f:g[0],b:g[1]}))}:{name:LV[d].name,emoji:LV[d].emoji,back:'#level-'+d,cards:LV[d].bank.map((q,k)=>({id:'L'+d+'-'+k,f:q.q,b:q.o[q.a],x:q.x}))}}
function cards(d){
 const D=deckOf(d);S.fc=S.fc||{};
 const box=c=>S.fc[c.id]||0,mastered=()=>D.cards.filter(c=>box(c)>=3).length;
 const round=shuffle(D.cards).sort((a,b)=>box(a)-box(b)).slice(0,10);let n=0,got=0;
 const show=()=>{const c=round[n];
  app.innerHTML=`<section class="band"><div class="narrow">${backBtn(D.back,D.emoji+' '+D.name)}
  <h1>🃏 Flashcards</h1><div class="qprog"><span>${D.emoji} ${D.name} deck · card ${n+1} of ${round.length}</span><span>⭐ Mastered ${mastered()}/${D.cards.length}</span></div>
  <div class="qbar"><i style="width:${n/round.length*100}%"></i></div>
  <div class="fc" id="fc" tabindex="0" role="button" aria-label="Flip card"><div class="fci"><div class="fcf"><small>${['🆕 New','🔁 Learning','👍 Familiar','⭐ Mastered'][Math.min(box(c),3)]}</small><p>${c.f}</p><small class="mute">👆 Tap to flip</small></div>
  <div class="fcb"><small>Answer</small><p><b>${c.b}</b></p>${c.x?`<small>${c.x}</small>`:''}</div></div></div>
  <div class="nav2" style="justify-content:center"><button class="btn ghost" id="ag" disabled>😅 Again</button><button class="btn teal" id="ok" disabled>😊 Got it</button></div>
  <p class="mute" style="text-align:center"><small>Swipe ⬅️ again · ➡️ got it after flipping</small></p></div></section>`;
  const fc=$('#fc');let flipped=false,x0=null;
  const flip=()=>{flipped=!flipped;fc.classList.toggle('flip',flipped);$('#ag').disabled=$('#ok').disabled=false};
  const next=ok=>{if(!flipped)return;S.fc[c.id]=ok?Math.min(box(c)+1,3):0;if(ok)got++;save();fc.classList.add(ok?'outR':'outL');setTimeout(()=>{n++;n<round.length?show():end()},280)};
  fc.onclick=flip;fc.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}};
  fc.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  fc.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>60&&flipped){e.preventDefault();next(dx>0)}});
  $('#ag').onclick=()=>next(false);$('#ok').onclick=()=>next(true);
 };
 const end=()=>{activity();head();checkBadges();
  app.innerHTML=`<section class="band"><div class="narrow result">${backBtn(D.back,D.emoji+' '+D.name)}<span class="em">${got===round.length?'🌟':'🃏'}</span><div class="score">${got}/${round.length}</div><h2>${got===round.length?'Perfect round!':'Round complete'}</h2>
  <p class="mute">⭐ ${mastered()} of ${D.cards.length} cards mastered (got right 3 times in a row). Cards you miss come back first.</p>
  <div class="nav2" style="justify-content:center"><button class="btn" id="again">🔁 Next round</button><button class="btn ghost" data-go="${D.back}">Done</button></div></div></section>`;
  if(got===round.length)confetti(30);$('#again').onclick=()=>cards(d)};
 show();
}
function comic(i){
 const C=COMICS[i],l=LV[i];S.comic=S.comic||{};
 const bubble=(w,t,side)=>{const c=CAST[w];return `<div class="cl ${side}${w==='h'?' evil':''}${w==='a'?' alarm':''}"><span class="cav"><span>${c[0]}</span><small>${c[1]}</small></span><span class="cb">${t}</span></div>`};
 app.innerHTML=`<section class="band"><div class="narrow">${backBtn('#level-'+i,l.emoji+' '+l.name)}
 <div class="ctitle"><span>${C.e}</span><h1>${C.t}</h1><p class="mute">A ${l.name} comic · starring 🧑‍💻 Rohan, 🦸‍♀️ Cyra and 🦹 Hex</p></div>
 <div class="strip">${C.p.map((p,k)=>`<div class="pn" style="--pb:${p.bg}"><span class="pnum">${k+1}</span><span class="pscene">${p.s}</span>${p.cap?`<div class="pcap">${p.cap}</div>`:''}${p.l.map((x,m)=>bubble(x[0],x[1],m%2?'R':'L')).join('')}</div>`).join('')}
 <div class="pn theend" id="cend"><b>✨ THE END ✨</b></div></div>
 <div class="nav2">${COMICS[i+1]?`<button class="btn ghost" data-go="#comic-${i+1}">Next comic ▶</button>`:'<button class="btn ghost" data-go="#comics">📚 All comics</button>'}<button class="btn" data-go="#level-${i}">📚 Study the lessons</button></div></div></section>`;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.id==='cend'&&!S.comic[i]){S.comic[i]=1;activity();head();toast('💬 Comic read!');checkBadges()}}}),{threshold:.35});
 app.querySelectorAll('.pn').forEach(p=>io.observe(p));
}
function comics(){
 app.innerHTML=`<section class="band"><div class="wrap">${backBtn('#learn','Learn')}<h1>💬 Comic library</h1><p class="mute">Five short stories, one per level, starring 🧑‍💻 Rohan the learner, 🦸‍♀️ Cyra the mentor and 🦹 Hex the hacker.</p>
 <div class="grid">${COMICS.map((c,i)=>`<button class="card${(S.comic||{})[i]?' done':''}" data-go="#comic-${i}" style="animation-delay:${i*.06}s"><span class="e">${c.e}</span><h3>${c.t}</h3><small class="mute">${LV[i].emoji} ${LV[i].name} · 6 panels</small><small class="st">${(S.comic||{})[i]?'✅ Read':'▶ Read now'}</small></button>`).join('')}</div></div></section>`;
}
const toolsHtml=i=>{const D=deckOf(i),m=D.cards.filter(c=>((S.fc||{})[c.id]||0)>=3).length;return `<div class="sec"><h2>🎨 Study tools</h2></div><div class="grid tools">
 <button class="card" data-go="#mind-${i}"><span class="e">🧠</span><h3>Mind map</h3><small class="mute">All ${LV[i].lessons.length} topics on one page</small></button>
 <button class="card" data-go="#sketch-${i}"><span class="e">✏️</span><h3>Sketch notes</h3><small class="mute">Hand-drawn style one-page summary</small></button>
 <button class="card" data-go="#cards-${i}"><span class="e">🃏</span><h3>Flashcards</h3><small class="mute">⭐ ${m}/${D.cards.length} mastered</small></button>
 <button class="card${(S.comic||{})[i]?' done':''}" data-go="#comic-${i}"><span class="e">💬</span><h3>Comic: ${COMICS[i].t}</h3><small class="mute">${(S.comic||{})[i]?'✅ Read':'6-panel story'}</small></button></div>`};

/* ---------- router ---------- */
function go(h){if(location.hash===h)route();else location.hash=h}
function route(){
 const h=location.hash.slice(1)||'home',p=h.split('-');head();applyPrefs();
 const tab={home:'home',learn:'learn',level:'learn',lesson:'learn',quiz:'learn',placement:'learn',final:'learn',career:'learn',glossary:'learn',mind:'learn',sketch:'learn',cards:'learn',comic:'learn',comics:'learn',labs:'labs',lab:'labs',search:'search',me:'me',prefs:'me',cert:'me'}[p[0]]||'home';setTab(tab);
 if(p[0]==='mind'&&LV[+p[1]])mindmap(+p[1]);
 else if(p[0]==='sketch'&&LV[+p[1]])sketch(+p[1]);
 else if(p[0]==='cards'&&(p[1]==='g'||LV[+p[1]]))cards(p[1]==='g'?'g':+p[1]);
 else if(p[0]==='comic'&&COMICS[+p[1]])comic(+p[1]);
 else if(p[0]==='comics')comics();
 else if(p[0]==='level'&&LV[+p[1]])level(+p[1]);
 else if(p[0]==='lesson'&&LV[+p[1]])lesson(+p[1],+p[2]);
 else if(p[0]==='quiz'&&LV[+p[1]])levelQuiz(+p[1]);
 else if(p[0]==='lab'){({phish:labPhish,term:labTerm,pass:labPass,crypto:labCrypto}[p[1]]||labs)()}
 else ({learn,placement,final:finalExam,cert,labs,search,glossary,career,me,prefs}[p[0]]||home)();
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){e.preventDefault();go(b.dataset.go)}});
window.addEventListener('hashchange',route);
window.cpResume=()=>{applyPrefs();head()};
route();checkBadges();
}

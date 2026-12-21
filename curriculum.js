'use strict';
(() => {
const main = document.getElementById('main');
const P = new URLSearchParams(location.search);
const STAGE = P.get('stage') === 'secondary' ? 'secondary' : 'middle';
const SIDE = P.get('area') === 'aptitude';
const g = /^[123]$/.test(P.get('g') || '') ? Number(P.get('g')) : 0;
const t = P.get('term') === '2' ? 2 : 1;
const route = (opts = {}) => 'curriculum.html?' + new URLSearchParams({stage:STAGE, ...opts});
const ti = t === 2 ? 'الفصل الدراسي الثاني' : 'الفصل الدراسي الأول';
const stageName = STAGE === 'middle' ? 'المرحلة المتوسطة' : 'المرحلة الثانوية';
const gradeStem = ['','الأول','الثاني','الثالث'];
const gradeName = i => 'الصف ' + gradeStem[i] + (STAGE === 'middle' ? ' المتوسط' : ' الثانوي');
const ar = n => String(n).replace(/[0-9]/g, x=>'٠١٢٣٤٥٦٧٨٩'[x]);
const h = x => String(x ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const a = (text, href, c='') => `<a class="${h(c)}" href="${h(href)}">${h(text)}</a>`;
const safeSource = u => /^https:\/\/[a-zA-Z0-9.-]+(?:[/?#]|$)/.test(u || '') ? u : null;
const base = {g,term:t};
const tab = (text, link, active) => `<a class="tab" href="${h(link)}"${active ? ' aria-current="page"' : ''}>${h(text)}</a>`;
const gameTitle = {train:'اختبار تفاعلي',game:'تحدّي المهارة',practice:'نموذج اختبار تدريبي'};
const hero = (title, caption, eyebrow=stageName) => `<section class="hero ${STAGE}"><p class="eyebrow">${h(eyebrow)}</p><h1>${h(title)}</h1><p>${h(caption)}</p></section>`;
const crumb = (...extra) => `<nav class="path noprint" aria-label="مسار التنقل">${a('الرئيسية','./#school-stages')}<span aria-hidden="true">‹</span>${a(stageName,route())}${extra.map(x=>'<span aria-hidden="true">‹</span>'+(Array.isArray(x)?a(...x):`<span aria-current="page">${h(x)}</span>`)).join('')}</nav>`;
const setTitle = title => {document.title = `${title} | العربية بذكاء`;};
const terms = () => `<nav class="tabs noprint" aria-label="الفصل الدراسي">${tab('الفصل الدراسي الأول',route({g,term:1}),t===1)}${tab('الفصل الدراسي الثاني',route({g,term:2}),t===2)}</nav>`;
const show = html => {main.innerHTML = html;};
const nav = document.querySelector(`[data-nav="${STAGE}"]`);
if (nav) nav.setAttribute('aria-current','true');
const tracks = db => STAGE==='secondary' ? `<section class="box"><h2>كيف أختار المقرر؟</h2><p>الكفايات اللغوية ١ في السنة الأولى المشتركة، والكفايات اللغوية ٢ في السنة الثانية. بعض مقررات اللغة العربية ومساراتها يظهر في فصل مختلف حسب المسار. ستجد المسارات المذكورة عند كل مقرر.</p>${refLinks(db.secondarySources)}</section>` : '';
const navIcon = (kind,tone) => `<span class="site-glyph" aria-hidden="true" data-glyph="${kind}" data-tone="${tone}"></span>`;
const gradeIcon = i => `<span class="site-glyph" aria-hidden="true" data-digit="${ar(i)}" data-tone="${['','green','teal','violet'][i]}"></span>`;
function lessonIcon(l,data){
 if(data.listen || l.audioPractice) return navIcon('sound','violet');
 if(l.companion || data.companion || data.passage || /قراءة|المقروء|النص القرائي|مطالعة/.test(l.title)) return navIcon('read','teal');
 if(data.ruqaa || /إملاء|همزة|الرسم|الكتابة|الخط|الألف/.test(l.title)) return navIcon('pencil','green');
 if(/بلاغة|أدب|شعر|نصوص/.test(l.title)) return navIcon('quill','amber');
 if(/شفهي|حوار|تحدث|إلقاء/.test(l.title)) return navIcon('talk','coral');
 if(/مفعول|المفعول/.test(l.title)) return navIcon('target','coral');
 if(/فاعل/.test(l.title)) return navIcon('student','violet');
 return navIcon('syntax','blue');
}
function lessonArtwork(l,data,href){
 const icon=lessonIcon(l,data),tone=icon.match(/data-tone="([^"]+)"/)[1];
 return `<div class="title-art" data-theme="${tone}">${icon}<div class="title-art-copy"><h3 class="lesson-title title-art-type">${a(l.title,href,'title-art-link')}</h3></div></div>`;
}
const middleGiftedCard = () => `<aside class="stage-extra card" aria-labelledby="middle-gifted-title"><h2 class="lesson-title curriculum-card-heading" id="middle-gifted-title">${navIcon('spark','amber')}تدريبات موهبة للصف الثالث المتوسط</h2><p>اختبارات تفاعلية في الاستدلال اللغوي وفهم المقروء.</p>${a('افتح اختبارات موهبة ←','gifted.html?stage=middle','pill')}</aside>`;
const stagePage = db => {
 setTitle(stageName);
 show(`${crumb()}${hero(stageName,STAGE==='middle'?'لغتي الخالدة · منهج ١٤٤٨هـ':'نظام المسارات · مقررات اللغة العربية ١٤٤٨هـ','اختر الصف الدراسي')}
 <div class="grid">${[1,2,3].map(i=>`<article class="card"><strong class="curriculum-grade-icon">${gradeIcon(i)}${h(gradeName(i))}</strong><p>${STAGE==='middle'?'لغتي الخالدة · الفصلان الأول والثاني':['','السنة الأولى المشتركة','المسارات الخمسة','مقررات اللغة العربية بحسب المسار'][i]}</p>${a('دخول الصف ←',route({g:i,term:1}),'pill')}</article>`).join('')}</div>
 ${tracks(db)}${STAGE==='middle'?middleGiftedCard():''}${STAGE==='secondary'?`<aside class="stage-extra card"><div class="apt-entry-art">${aptitudeArt(103)}<strong>القدرات</strong></div><p>قسم مستقل لتجميعات القدرات التي يضيفها الأستاذ تباعًا.</p>${a('دخول قسم القدرات ←',route({area:'aptitude'}),'pill')}</aside>`:''}`);
};
const aptitudeHome = () => route({area:'aptitude'});
const aptitudeLink = n => route({area:'aptitude',model:n});
const aptitudeCredit = 'المادة التدريبية: أ. أحمد طه ربيع';
const aptitudeArt = n => `<svg class="apt-card-art" width="240" height="120" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><use href="aptitude-art.svg#model-${n}"></use></svg>`;
function aptitudeCard(m,label){
 const coverNumber=Number.isInteger(m.number)&&m.number>=1&&m.number<=102?m.number:103;
 return `<article class="card apt-model-card" data-apt-model="${h(m.number)}">
  <div class="apt-card-cover">${aptitudeArt(coverNumber)}<span class="apt-card-number">${label(m.number)}</span></div>
  <div class="apt-card-content"><h3>${h(m.title||label(m.number))}</h3><p>${ar(m.questions.length)} سؤالًا</p>
  <a class="pill apt-card-link" href="${h(aptitudeLink(m.number))}" aria-label="${h('فتح '+label(m.number)+(m.title?'، '+m.title:''))}">فتح النموذج <span aria-hidden="true">←</span></a></div></article>`;
}
function aptitude(bank){
 const models=bank.models;
 const requested=P.get('model');
 const model=models.find(m=>String(m.number)===requested);
 if(model)return aptitudeIntro(model);
 setTitle('القدرات اللفظي');
 const label=n=>`النموذج ${ar(n)}`;
 const filterForm=models.length>8?`<div class="box apt-filter"><label for="apt-filter">ابحث برقم النموذج أو عنوانه</label><input id="apt-filter" type="search" autocomplete="off" placeholder="مثال: ٥١ أو القراءة"><p id="apt-search-status" class="muted" role="status" hidden></p></div>`:'';
 const groups=[{title:'النماذج ١–٥٠', models:models.filter(m=>m.number<=50)}, {title:'النماذج ٥١–١٠٠',models:models.filter(m=>m.number>50 && m.number<=100)}, {title:'نماذج إضافية',models:models.filter(m=>m.number>100)}];
 show(`${crumb('القدرات اللفظي')}
 <section class="hero aptitude-hero"><p class="eyebrow">تحديات القدرات · القسم اللفظي</p><h1>القدرات اللفظي</h1><p>تدرّب على نماذج تفاعلية، واجمع النقاط، وراجع إجاباتك بعد كل سؤال.</p><div class="apt-meta"><span>${ar(models.length)} ${models.length===1?'نموذج متاح':'نماذج متاحة'}</span><span>تدريب غير رسمي</span></div></section>
 ${requested?'<p class="apt-source" role="status">هذا النموذج غير متاح الآن. اختر أحد النماذج المنشورة.</p>':''}
 <p class="apt-source">${h(aptitudeCredit)}.</p>${filterForm}
 ${groups.filter(x=>x.models.length).map(x=>`<section class="section apt-catalog"><h2>${h(x.title)}</h2><div class="grid">${x.models.map(m=>aptitudeCard(m,label)).join('')}</div></section>`).join('')}`);
 const field=document.getElementById('apt-filter');
 if(field){
  const normalize=v=>ar(String(v).trim()).normalize('NFKC').replace(/[ًٌٍَُِّْـ]/g,'').replace(/[أإآ]/g,'ا');
  const status=document.getElementById('apt-search-status');
  field.oninput=()=>{
   const q=normalize(field.value), numeric=/^[٠-٩]+$/.test(q), matching=new Set(models.filter(m=>!q||(numeric?ar(m.number).startsWith(q):normalize(m.title).includes(q))).map(m=>String(m.number)));
   for(const card of main.querySelectorAll('[data-apt-model]'))card.hidden=!matching.has(card.dataset.aptModel);
   for(const section of main.querySelectorAll('.apt-catalog'))section.hidden=!section.querySelector('[data-apt-model]:not([hidden])');
   status.hidden=!q;status.textContent=matching.size?`النماذج المطابقة: ${ar(matching.size)}`:'لا يوجد نموذج يطابق البحث.';
  };
 }
}
function aptitudeIntro(m){
 const title=`النموذج ${ar(m.number)}${m.title?' · '+m.title:''}`;
 setTitle(title);
 show(`${crumb(['القدرات اللفظي',aptitudeHome()],`النموذج ${ar(m.number)}`)}
 <section class="hero aptitude-hero"><p class="eyebrow">تحديات القدرات · القسم اللفظي</p><h1>${h(title)}</h1><p>اختبر مهاراتك، وحاول تسجيل أطول سلسلة من الإجابات الصحيحة.</p><div class="apt-meta"><span>${ar(m.questions.length)} سؤالًا</span><span>١٠ نقاط لكل إجابة صحيحة</span><span>بدون مؤقت</span></div></section>
 <section class="box apt-intro"><h2>جاهز للتحدّي؟</h2><p>اختر إجابة واحدة لكل سؤال. ستظهر الإجابة الصحيحة فورًا، وبعد الإتمام يمكنك مراجعة إجاباتك وطباعة شهادتك.</p><p class="apt-source">${h(aptitudeCredit)}. نموذج تدريبي غير رسمي.</p>${m.omitted?`<p class="apt-source">عدد الأسئلة غير المحتسبة من المصدر: ${ar(m.omitted)}. النتيجة للأسئلة المعروضة فقط.</p>`:''}
 <div class="actions"><button id="apt-start" class="btn" type="button">ابدأ التحدّي</button>${a('كل النماذج',aptitudeHome(),'btn soft')}</div></section>`);
 document.getElementById('apt-start').onclick=()=>aptitudeQuiz(m,title);
}
function aptitudeQuiz(m,title){
 const qs=placeChoices(m.questions).map(q=>q.choices.length===4?q:{...q,ordered:shuffled(q.ordered)}), total=qs.length, trail=crumb(['القدرات اللفظي',aptitudeHome()],`النموذج ${ar(m.number)}`);
 let pos=0,score=0,streak=0,best=0,answered=false,name='',mute=true,audio=null;
 const log=[];
 function sound(good,finish=false){
  if(mute)return;
  try{
   const C=window.AudioContext||window.webkitAudioContext;
   if(!C)return;
   audio ||= new C();
   if(audio.state==='suspended') audio.resume().catch(()=>{});
   const tones=finish?[523,659,784,1046]:good?[660,880]:[330,247];
   tones.forEach((hz,i)=>{const t=audio.currentTime+i*.105, osc=audio.createOscillator(), gain=audio.createGain();osc.type='sine';osc.frequency.value=hz;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.065,t+.02);gain.gain.exponentialRampToValueAtTime(.001,t+.15);osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.16);});
  }catch{}
 }
 const focus=()=>document.getElementById('apt-heading')?.focus();
 const stats=()=>`<div class="apt-stats"><span id="apt-points">★ ${ar(score*10)} نقطة</span><span id="apt-streak">السلسلة: ${ar(streak)}</span><span id="apt-best">الأفضل: ${ar(best)}</span></div>`;
 function draw(){
  setTitle(title+' · القدرات اللفظي');
  const q=qs[pos], prompts={'التناظر اللفظي':'اختر الزوج الذي تربطه العلاقة نفسها.','إكمال الجمل':'اختر ما يتمّ معنى الجملة.','الخطأ السياقي':'اختر الكلمة التي لا تناسب المعنى.','المفردة الشاذة':'اختر المفردة المختلفة.'};
  show(`${trail}<section class="quiz apt-quiz"><div class="quiz-top"><strong>${h(title)}</strong><button id="apt-audio" class="btn soft apt-audio" type="button" aria-pressed="${!mute}">${mute?'تشغيل الصوت':'كتم الصوت'}</button></div>${stats()}
  <div class="apt-progress"><span>السؤال ${ar(pos+1)} من ${ar(total)}</span><progress value="${pos}" max="${total}" aria-label="التقدّم"></progress></div>
  ${q.context?`<details class="apt-reading" open><summary>نص القراءة من النموذج</summary><p class="apt-passage-note">أجب وفقًا للنص. تُعرض المعلومات الواردة فيه لأغراض التدريب على القراءة.</p><div class="context">${h(q.context)}</div></details>`:''}
  ${q.kind?`<p class="apt-kind">${h(q.kind)}${prompts[q.kind]?` · ${h(prompts[q.kind])}`:''}</p>`:''}${q.n!==pos+1?`<p class="apt-original">رقم السؤال في المصدر: ${ar(q.n)}</p>`:''}
  <h2 id="apt-heading" tabindex="-1">${h(q.ask)}</h2><div class="apt-answers" aria-label="الاختيارات">${q.ordered.map((o,i)=>`<button type="button" class="option" data-apt-choice="${i}"><span class="option-letter">${letters[i]}.</span> <span>${h(o)}</span></button>`).join('')}</div>
  <p class="feedback apt-feedback" role="status" id="apt-feedback"></p><div class="actions"><button type="button" id="apt-next" class="btn" disabled>${pos===total-1?'عرض النتيجة':'السؤال التالي'}</button>${a('كل النماذج',aptitudeHome(),'btn soft')}</div></section>`);
  focus();
  const toggle=document.getElementById('apt-audio');
  toggle.onclick=()=>{mute=!mute;toggle.textContent=mute?'تشغيل الصوت':'كتم الصوت';toggle.setAttribute('aria-pressed',String(!mute));if(!mute)sound(true);};
  const buttons=[...main.querySelectorAll('[data-apt-choice]')], next=document.getElementById('apt-next');
  buttons.forEach((b,i)=>b.onclick=()=>{
   if(answered)return;
   const selected=q.ordered[i], right=selected===q.correct;answered=true;log.push({q,selected,right});
   if(right){score++;streak++;best=Math.max(best,streak);}else streak=0;
   sound(right);
   buttons.forEach((el,j)=>{el.disabled=true;if(q.ordered[j]===q.correct){el.classList.add('good');el.insertAdjacentHTML('beforeend','<span class="apt-choice-mark" aria-hidden="true">✓</span>');}else if(i===j){el.classList.add('bad');el.insertAdjacentHTML('beforeend','<span class="apt-choice-mark" aria-hidden="true">×</span>');}});
   const feed=document.getElementById('apt-feedback');feed.classList.add(right?'is-right':'is-wrong');
   feed.textContent=(right?(streak>1 && streak%3===0?'أحسنت! سلسلة رائعة. +١٠ نقاط. ':'صحيح! +١٠ نقاط. '):`إجابتك: ${selected}. الصواب: ${q.correct}. `)+(q.why||'');
   document.getElementById('apt-points').textContent=`★ ${ar(score*10)} نقطة`;
   document.getElementById('apt-streak').textContent=`السلسلة: ${ar(streak)}`;
   document.getElementById('apt-best').textContent=`الأفضل: ${ar(best)}`;
   main.querySelector('progress').value=pos+1;
   next.disabled=false;
   next.focus({preventScroll:true});
  });
  next.onclick=()=>{if(!answered)return;answered=false;pos++;if(pos===total){sound(true,true);result(true);}else draw();};
 }
 function result(celebrating=false){
  setTitle('نتيجة التحدّي · '+title);
  const percent=Math.round(100*score/total);
  show(`${trail}<section class="quiz apt-quiz"><header class="apt-finish"><span aria-hidden="true" class="apt-medal">★</span><h1 id="apt-heading" tabindex="-1">أتممت التحدّي!</h1><p>${h(title)}</p><p class="apt-score"><strong>${ar(score)} من ${ar(total)}</strong> صحيحة · ${ar(percent)}٪</p><p>${ar(score*10)} نقطة · أطول سلسلة: ${ar(best)}</p>${celebrating?`<div class="apt-confetti" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="--k:${i}"></i>`).join('')}</div>`:''}</header>
  <div class="actions"><button type="button" id="apt-retry" class="btn">أعد التحدّي</button>${a('كل النماذج',aptitudeHome(),'btn soft')}</div>
  <form class="cert-request" id="apt-certificate"><label for="apt-name">اسم الطالب / الطالبة على الشهادة</label><p id="apt-privacy" class="muted">الاسم اختياري، ويظهر على الشهادة فقط. لا يُحفظ.</p><div class="actions"><input id="apt-name" type="text" minlength="2" maxlength="60" required autocomplete="off" aria-describedby="apt-privacy"><button type="submit" class="btn">عرض الشهادة</button></div></form>
  <div class="result-list"><h2>راجع إجاباتك</h2>${log.map(({q,selected,right},i)=>`<details><summary>${ar(q.n)}. ${right?'✓':'✗'} ${h(q.ask)}</summary><p>إجابتك: ${h(selected)}<br>الصواب: ${h(q.correct)}${q.why?`<br>${h(q.why)}`:''}</p></details>`).join('')}</div></section>`);
  focus();
  document.getElementById('apt-retry').onclick=()=>aptitudeQuiz(m,title);
  const input=document.getElementById('apt-name');input.value=name;input.oninput=()=>input.setCustomValidity('');
  document.getElementById('apt-certificate').onsubmit=e=>{e.preventDefault();const v=input.value.trim();if(v.length<2){input.setCustomValidity('اكتب اسمًا من حرفين على الأقل.');input.reportValidity();return;}name=v;showCertificate({student:name,title,heading:'تحدّي القدرات اللفظي',meta:'المرحلة الثانوية · قسم القدرات اللفظي',score,total,back:result});};
 }
 draw();
}
function refLinks(sources=[]) {
 const links=(sources || []).filter(x=>safeSource(x.url));
 return links.length?`<details class="sources"><summary>المصادر</summary><ul>${links.map(x=>`<li>${a(x.title,x.url)}</li>`).join('')}</ul></details>`:'';
}
const getActive = (unit,db) => unit.lessons.filter(l => l.key && db.content[l.key]);
function catalog(courses, db){
 setTitle(gradeName(g));
 const panels=courses.map((c,i)=>{
  const models=c.units.flatMap(u=>getActive(u,db).filter(l=>!db.content[l.key].listen));
  const totals=c.units.reduce((n,u)=>n+u.lessons.length,0);
  return `<section class="section" aria-labelledby="course-${i}"><h2 id="course-${i}">${h(c.title)}</h2>${c.note?`<p class="muted">${h(c.note)}</p>`:''}${refLinks(c.sources)}
   ${models.length?`<div class="box"><h3>نماذج اختبار للمراجعة</h3><p>نماذج مراجعة تدريبية، وليست اختبارات رسمية.${c.units.some(u=>getActive(u,db).some(l=>db.content[l.key].listen))?' للاستماع نموذج مستقل في صفحة كل درس.':''}</p><div class="actions">${a('نموذج ١',route({...base,course:c.id,model:1}),'btn')}${a('نموذج ٢',route({...base,course:c.id,model:2}),'btn soft')}${a('طباعة نموذج ١',route({...base,course:c.id,model:1,mode:'print'}),'btn soft')}${a('طباعة نموذج ٢',route({...base,course:c.id,model:2,mode:'print'}),'btn soft')}</div></div>`:''}
   ${c.units.map(u=>{
     const active=getActive(u,db), pending=u.lessons.filter(l=>!l.key || !db.content[l.key]);
     return `<section class="unit"><div class="unit-head"><h2>${h(u.title)}</h2><span class="badge${pending.length?' pending':''}">${ar(active.length)} من ${ar(u.lessons.length)} درسًا متاحًا</span></div>
     ${active.length?`<div class="grid">${active.map(l=>`<article class="card curriculum-lesson-icon">${lessonArtwork(l,db.content[l.key],route({...base,course:c.id,lesson:l.id}))}${l.page?`<p>من ص ${ar(l.page)} في الكتاب</p>`:''}${a(l.audioPractice?'تدريب استماع موازٍ ←':l.companion?'تدريب قراءة موازٍ ←':'شرح وتدريبات وورق عمل ←',route({...base,course:c.id,lesson:l.id}),'pill')}</article>`).join('')}</div>`:''}
     ${pending.length?`<details${active.length?'':' open'}><summary>دروس في فهرس الكتاب لم تُنشر تدريباتها (${ar(pending.length)})</summary><ul>${pending.map(l=>`<li>${h(l.title)}${l.page?' · ص '+ar(l.page):''}</li>`).join('')}</ul></details>`:''}</section>`;
   }).join('')}</section>`;
 });
 show(`${crumb(gradeName(g))}${hero(gradeName(g),ti)}${terms()}${STAGE==='middle'&&g===3?middleGiftedCard():''}${panels.length?panels.join(''):`<section class="empty"><h2>مقررات هذا الفصل</h2><p>${h(db.empty?.[STAGE]?.[g]?.[t] || 'لم يُنشر محتوى لهذا الصف في هذا الفصل بعد.')}</p></section>`}`);
}
const lessonBase = (c,l,mode) => route({...base,course:c.id,lesson:l.id,...(mode ? {mode}:{})});
function listeningBox(text,title='',clip=null,showTeacher=true){
 const pack=Array.isArray(clip)&&clip.length===2&&clip.every(Number.isFinite)&&clip[1]>clip[0];
 return `<div class="listen-box" data-listening>${pack?`<audio class="listen-audio" preload="none" src="curriculum-listening.mp3#t=${clip[0]},${clip[1]}" data-start="${clip[0]}" data-end="${clip[1]}"></audio>`:''}<p><strong>${h(title||'استمع إلى النص التدريبي')}</strong>${title?' · تدريب استماع مستقل من إعداد الموقع':''}</p><div class="actions"><button type="button" class="btn soft listen-play"${pack?'':' hidden'}>تشغيل الاستماع</button><button type="button" class="btn soft listen-stop" hidden>إيقاف</button></div><p class="muted listen-status" role="status">${pack?'يمكنك الاستماع مرة أخرى قبل الإجابة.':'إذا لم يتوفر صوت عربي على جهازك، اطلب من المعلم أو زميل أن يقرأ لك النص المرفق دون أن تراه.'}</p>${pack?'<a class="listen-source" href="curriculum-audio-attribution.txt">عن التسجيل الصوتي</a>':''}${showTeacher?`<details class="listen-script"><summary>نص للقارئ فقط (يتضمن تفاصيل الاختبار)</summary><div class="context">${h(text)}</div></details>`:''}</div>`;
}
function wireListening(text){
 const box=main.querySelector('[data-listening]');if(!box||!text)return;
 const audio=box.querySelector('audio'), play=box.querySelector('.listen-play'), stop=box.querySelector('.listen-stop'), status=box.querySelector('.listen-status');
 if(audio){
  const first=Number(audio.dataset.start),last=Number(audio.dataset.end), end=()=>{audio.pause();stop.hidden=true;status.textContent='انتهت القراءة. يمكنك إعادة التشغيل.';};
  audio.addEventListener('timeupdate',()=>{if(!audio.paused&&audio.currentTime>=last-.05)end();});
  audio.addEventListener('ended',end);
  play.onclick=()=>{audio.pause();try{audio.currentTime=first;}catch{};stop.hidden=false;status.textContent='جارٍ تشغيل النص…';audio.play().catch(()=>{stop.hidden=true;status.textContent='لم يُشغّل الجهاز التسجيل. اطلب من قارئ أن يقرأ لك النص.';});};
  stop.onclick=()=>{audio.pause();stop.hidden=true;status.textContent='تم إيقاف القراءة.';};
  return;
 }
 if(!('speechSynthesis' in window))return;
 const synth=window.speechSynthesis;
 const find=()=>synth.getVoices().find(v=>/^ar([-_]|$)/i.test(v.lang));
 const refresh=()=>{if(!box.isConnected)return;const voice=find();play.hidden=!voice;if(voice)status.textContent='استمع من جهازك، أو اطلب من قارئ أن يقرأ النص لك.';};
 refresh(); synth.addEventListener('voiceschanged',refresh,{once:true});
 play.onclick=()=>{const voice=find();if(!voice)return;synth.cancel();const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang;u.rate=.9;stop.hidden=false;status.textContent='جارٍ تشغيل النص…';u.onend=()=>{stop.hidden=true;status.textContent='انتهت القراءة. يمكنك إعادة التشغيل.';};u.onerror=()=>{stop.hidden=true;status.textContent='لم يُشغّل الجهاز القراءة. اطلب من قارئ أن يقرأ النص لك.';};synth.speak(u);};
 stop.onclick=()=>{synth.cancel();stop.hidden=true;status.textContent='تم إيقاف القراءة.';};
}
function cancelListening(){main.querySelectorAll('audio').forEach(x=>x.pause());window.speechSynthesis?.cancel();}
addEventListener('pagehide',cancelListening);
function ruqaaBox(samples,print=false){
 return `<section class="ruq-work"><h2>نماذج للتدريب على الخط</h2><p class="ruq-note">نموذج طباعي بخط الرقعة للمحاكاة. ارجع إلى كتابك لخطوات الرسم واتجاه حركة القلم.</p><ul class="ruq-samples">${samples.map(x=>`<li>${h(x)}</li>`).join('')}</ul>${print?'<div class="ruq-sheet-line"></div><div class="ruq-sheet-line"></div>':'<p class="ruq-note">تدرّب على الورق أو ارسم بإصبعك أو القلم في هذه المساحة. الرسم لا يُحفظ.</p><canvas class="ruq-draw" aria-label="مساحة رسم اختيارية" width="1024" height="190"></canvas><button class="btn soft ruq-clear" type="button">امسح مساحة الرسم</button>'}</section>`;
}
function wireRuqaa(){
 const c=main.querySelector('.ruq-draw');if(!c)return;const ctx=c.getContext('2d');let active=null;
 const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height];};
 ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#173947';
 c.addEventListener('pointerdown',e=>{if(active!==null||e.button>0)return;active=e.pointerId;c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...at(e));e.preventDefault();});
 c.addEventListener('pointermove',e=>{if(active===e.pointerId){ctx.lineTo(...at(e));ctx.stroke();}});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(type,e=>{if(active===e.pointerId){ctx.closePath();active=null;}});
 main.querySelector('.ruq-clear').onclick=()=>ctx.clearRect(0,0,c.width,c.height);
}
function lesson(c,u,l,d){
 setTitle(l.title);
 const count=ar(d.q.length);
 show(`${crumb([gradeName(g),route(base)],l.title)}${hero(l.title,`${ti} · ${u.title}`,gradeName(g))}
  <section class="box"><h2>الفكرة الأساسية</h2><div class="includes"><p>${h(d.rule)}</p></div>${d.listen?listeningBox(d.listen,d.passageTitle,d.clip):''}${d.ruqaa?ruqaaBox(d.ruqaa):''}${d.bookTask?`<div class="includes examples"><strong>تطبيق على نص الكتاب</strong><p>${h(d.bookTask)}</p></div>`:''}${d.passage?`<h2>${h(d.passageTitle)}</h2><p class="muted">نص تدريبي أصلي من إعداد الموقع، وليس نصّ الكتاب.</p><div class="context">${h(d.passage)}</div>`:''}<h2>${d.passage?'خطوات العمل':'أمثلة وتطبيقات'}</h2><ul class="includes examples">${d.examples.map(e=>`<li>${h(e)}</li>`).join('')}</ul>${l.page ? `<p class="muted">موضع الدرس في الكتاب: ص ${ar(l.page)}. ${safeSource(c.bookPdf)?a('فتح صفحة الكتاب ←',c.bookPdf+'#page='+l.page):''}</p>`:''}${refLinks(c.sources)}</section>
  <section class="box"><h2>طبّق ما تعلّمته</h2><p>${count} أسئلة في بنك هذا الدرس، مع شرح الإجابات.</p><div class="actions">${a('ابدأ الاختبار التفاعلي',lessonBase(c,l,'train'),'btn')}${a('العب تحدّي المهارة',lessonBase(c,l,'game'),'btn green')}${a('ورقة عمل للطباعة',lessonBase(c,l,'print'),'btn soft')}${a('نموذج اختبار الدرس',lessonBase(c,l,'test'),'btn soft')}</div></section>`);
 if(d.listen)wireListening(d.listen);
 if(d.ruqaa)wireRuqaa();
}
function shuffled(values){const out=values.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
// Each complete block of four multiple-choice questions uses every letter once.
// Keep true/false in its familiar order; the authored statements mix both keys.
function placeChoices(qs, stable=false){
 let n4=0, block=[0,1,2,3];
 return qs.map(q=>{
  if(q.choices.length!==4)return {...q,ordered:q.choices.includes('صح')&&q.choices.includes('خطأ')?['صح','خطأ']:q.choices};
  if(n4%4===0)block=stable ? (n4%8===0?[2,0,3,1]:[0,3,1,2]) : shuffled([0,1,2,3]);
  const others=q.choices.filter(x=>x!==q.correct);
  const ordered=stable?others.slice().sort((x,y)=>x.localeCompare(y,'ar')):shuffled(others);
  ordered.splice(block[n4%4],0,q.correct);n4++;
  return {...q,ordered};
 });
}
const letters=['أ','ب','ج','د'];
function rows(d){return d.q.map(x=>({ask:x[0],choices:x[1],correct:x[1][0],why:x[2],context:x[3] || '',listen:d.listen || '',clip:d.clip || null,audioTitle:d.passageTitle || ''}));}
function modelRows(c,db,variant){const pick=[];const available=c.units.map(u=>getActive(u,db).filter(l=>!db.content[l.key].listen));const ordered=[];for(let n=0;n<Math.max(0,...available.map(ls=>ls.length));n++) for(const ls of available) if(ls[n]) ordered.push(ls[n]);const seen=new Set(), variantStart=variant===2?Math.min(ordered.length-1,Math.max(0,Math.floor(ordered.length/2))):0, lessonOrder=ordered.slice(variantStart).concat(ordered.slice(0,variantStart));for(let attempt=0;attempt<4 && pick.length<18;attempt++){
 for(const l of lessonOrder){const qs=rows(db.content[l.key]);const index=((variant-1)*Math.ceil(qs.length/2)+attempt)%qs.length;const q=qs[index];const signature=q.ask+'|'+q.correct;if(!seen.has(signature)){pick.push(q);seen.add(signature);}if(pick.length===18)break;}
 }return pick;}
function printView(title, subtitle, back, qs, exercises=[], ruqaa=[]){
 document.body.classList.add('printing');setTitle(title);
 const key = P.get('key')==='1';
 const params=new URLSearchParams(P); if(key) params.delete('key'); else params.set('key','1');
 const audioItems=[...new Set(qs.map(q=>q.listen).filter(Boolean))];
 const opts=q=>q.ordered.map((o,i)=>`<span>${letters[i]}. ${h(o)}</span>`).join(' ');
 qs=placeChoices(qs,true);
 show(`<div class="actions noprint" style="margin-bottom:12px">${a('رجوع',back,'btn soft')}<button type="button" id="print" class="btn">طباعة / حفظ PDF</button>${a(key?'نسخة الطالب دون الإجابات':'عرض مفتاح الإجابة',`curriculum.html?${params}`,'btn soft')}</div><article class="sheet"><header class="sheet-head"><img src="afaq-logo.jpg?v=brand-20261221" alt=""><div><div>العربية بذكاء · مدارس آفاق التعليم الأهلية</div><h1>${h(title)}</h1><div>${h(subtitle)}${key?' · مفتاح الإجابة':''}</div></div></header>${qs.some(q=>q.context)?'<p>النصوص الواردة مواد تدريبية من إعداد الموقع، وليست نصوص الكتاب.</p>':''}<p>الاسم: .......................................... الشعبة: .......... التاريخ: ..........</p>${audioItems.length?`<p>استمع إلى النص الذي يقرؤه المعلم، ثم أجب.</p>${key?audioItems.map(s=>`<div class="paper-context">نص للقارئ: ${h(s)}</div>`).join(''):''}`:''}${ruqaa.length?ruqaaBox(ruqaa,true):''}<ol>${qs.map((q,i)=>`<li>${q.context&&(i===0||q.context!==qs[i-1].context)?`<div class="paper-context">${h(q.context)}</div>`:''}<strong>${h(q.ask)}</strong><div class="opts">${opts(q)}</div>${key?`<p>الإجابة: ${h(q.correct)}. ${h(q.why)}</p>`:''}</li>`).join('')}</ol>${exercises.length?`<h2>تطبيق كتابي</h2><ul>${exercises.map(e=>`<li>${h(e[0])}${key?`<p>مثال للإجابة: ${h(e[1])}</p>`:'<div class="write"></div>'}</li>`).join('')}</ul>`:''}</article>`);
 document.getElementById('print').onclick=()=>window.print();
}
const certificateStaff = {
 middle:{teacher:'أ. سامح مهنا',deputy:'أ. عيسى الثواب'},
 secondary:{teacher:'أ. أحمد طه',deputy:'أ. إبراهيم السبيعي'},
};
function showCertificate({student, title, heading, score, total, back, meta}){
 const {teacher,deputy}=certificateStaff[STAGE];
 const date=new Intl.DateTimeFormat('ar-SA-u-ca-gregory',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Riyadh'}).format(new Date());
 setTitle('شهادة إتمام التدريب');
 show(`<div class="actions cert-tools noprint"><button id="certificate-print" type="button" class="btn">طباعة الشهادة / حفظ PDF</button><button id="certificate-back" type="button" class="btn soft">العودة إلى النتيجة</button></div>
 <article class="cert site-certificate" aria-labelledby="certificate-title"><div class="cin">
 <header class="chead"><img class="lmot" src="curriculum-cert-company.png?v=brand-20261221" alt="شركة المدارس المتقدمة"><div class="cschool"><h1>مدارس آفاق التعليم الأهلية</h1><img class="lafq" src="curriculum-cert-afaq.png?v=brand-20261221" alt="شعار مدارس آفاق التعليم الأهلية"><p class="cteach">معلم المادة ${h(teacher)}</p></div><div aria-hidden="true"></div></header>
 <h2 class="ctitle" id="certificate-title" tabindex="-1">شهادة إتمام التدريب</h2>
 <p class="ctext">تُمنح هذه الشهادة للطالب / الطالبة</p><div class="cname"><bdi>${h(student)}</bdi></div>
 <p class="ctext">لإتمام ${h(heading)} في اللغة العربية على منصة «العربية بذكاء»</p>
 <p class="cert-meta">${h(meta || `${stageName} · ${gradeName(g)} · ${ti}`)}</p>
 <p class="cert-meta">${h(title)}</p><p class="ctext"><strong>النتيجة: ${ar(score)} من ${ar(total)} (${ar(Math.round(100*score/total))}٪)</strong></p><p class="cdate">${h(date)}</p>
 <div class="csign"><div><b>وكيل المدرسة</b><span>${h(deputy)}</span></div><div><b>المشرف التعليمي</b><span>أ. عبد العليم عبد الله</span></div><div><b>مدير المجمع</b><span>أ. فيصل التركي</span></div></div>
 </div></article>`);
 document.getElementById('certificate-print').onclick=()=>window.print();
 document.getElementById('certificate-back').onclick=back;
 document.getElementById('certificate-title').focus();
}
function quiz(title, back, items, mode){
 const isGame=mode==='game', isTest=mode==='practice';
 const qs=placeChoices(isGame?shuffled(items).slice(0,5):items);
 if(!qs.length){show(`${crumb()}<section class="empty"><p>لا توجد أسئلة متاحة بعد.</p>${a('رجوع',back,'btn soft')}</section>`);return;}
 let pos=0,score=0,streak=0,best=0,selected=null, logfile=[];
 const gameHeading=isTest?gameTitle.practice:gameTitle[mode];
 setTitle(title+' · '+gameHeading);
 let certificateName='';
 function result(){
  setTitle(title+' · '+gameHeading);
  const certificateForm=`<form class="cert-request" id="certificate-form"><label for="certificate-name">اسم الطالب / الطالبة على الشهادة</label><p id="certificate-privacy" class="muted">الاسم اختياري، ويظهر على الشهادة فقط. لا يُحفظ.</p><div class="actions"><input id="certificate-name" type="text" minlength="2" maxlength="60" required autocomplete="off" aria-describedby="certificate-privacy"><button type="submit" class="btn">عرض الشهادة</button></div></form>`;
  show(`${crumb([gradeName(g),route(base)],gameHeading)}<section class="quiz"><h1 id="quiz-heading" tabindex="-1">${h(isGame?'انتهى التحدّي':'نتيجة الاختبار')}</h1><p>${h(title)}</p><p><strong>${ar(score)} من ${ar(qs.length)}</strong> إجابة صحيحة (${ar(Math.round(100*score/qs.length))}٪)</p>${isGame?`<p>أفضل سلسلة إجابات صحيحة: ${ar(best)}</p>`:''}<div class="actions"><button id="restart" class="btn">إعادة المحاولة</button>${a('رجوع',back,'btn soft')}</div>${certificateForm}<div class="result-list"><h2>راجع إجاباتك</h2>${logfile.map((x,i)=>`<details><summary>${ar(i+1)}. ${x.correct?'✓':'✗'} ${h(x.q.ask)}</summary><p>إجابتك: ${h(x.selected)}<br>الصواب: ${h(x.q.correct)}<br>${h(x.q.why)}</p></details>`).join('')}</div></section>`);
  document.getElementById('restart').onclick=()=>quiz(title,back,items,mode);
  const nameInput=document.getElementById('certificate-name');
  nameInput.value=certificateName;
  nameInput.addEventListener('input',()=>nameInput.setCustomValidity(''));
  document.getElementById('certificate-form').addEventListener('submit',event=>{
   event.preventDefault();
   const entered=nameInput.value.trim();
   if(entered.length<2){nameInput.setCustomValidity('اكتب اسمًا من حرفين على الأقل.');nameInput.reportValidity();return;}
   certificateName=entered;
   showCertificate({student:certificateName,title,heading:gameHeading,score,total:qs.length,back:result});
  });
  document.getElementById('quiz-heading').focus();
 }
 function draw(focus=false){
  const q=qs[pos], choices=q.ordered;
  show(`${crumb([gradeName(g),route(base)],gameHeading)}<section class="quiz" aria-label="${h(gameHeading)}"><div class="quiz-top"><strong>${h(gameHeading)} · ${h(title)}</strong><span>السؤال ${ar(pos+1)} من ${ar(qs.length)}</span></div><progress value="${pos}" max="${qs.length}" aria-label="التقدّم"></progress>${isGame?`<p class="hint">أفضل سلسلة: ${ar(best)} · السلسلة الحالية: ${ar(streak)}</p>`:''}${q.listen?listeningBox(q.listen,q.audioTitle,q.clip):''}${q.context?`<div class="context">${h(q.context)}</div>`:''}<h2 id="quiz-heading" tabindex="-1">${h(q.ask)}</h2><div aria-label="الاختيارات">${choices.map((x,i)=>`<button type="button" class="option" data-option="${i}">${choices.length===4?`<span class="option-letter" aria-hidden="true">${letters[i]}.</span> `:''}${h(x)}</button>`).join('')}</div><p class="feedback" role="status" id="feedback"></p><div class="actions"><button type="button" id="next" class="btn" disabled>${pos===qs.length-1?'عرض النتيجة':'السؤال التالي'}</button>${a('رجوع',back,'btn soft')}</div></section>`);
  if(q.listen)wireListening(q.listen);
  if(focus)document.getElementById('quiz-heading').focus();
  const buttons=[...main.querySelectorAll('.option')], next=document.getElementById('next');
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{
   if(selected!==null)return;selected=choices[i];const right=selected===q.correct;logfile.push({q,selected,correct:right});
   if(right){score++;streak++;best=Math.max(best,streak);}else streak=0;
   buttons.forEach((el,index)=>{el.disabled=true;if(!isTest&&choices[index]===q.correct)el.classList.add('good');else if(!isTest&&i===index)el.classList.add('bad');else if(i===index)el.style.outline='2px solid #116581';});
   document.getElementById('feedback').textContent=isTest?'سُجّلت إجابتك.':(right?'صحيح. ':'الإجابة الصحيحة: '+q.correct+'. ')+q.why;
   next.disabled=false; next.focus({preventScroll:true});
  }));
  next.onclick=()=>{if(selected===null)return;if(q.listen)cancelListening();selected=null;pos++;if(pos===qs.length)result();else draw(true);};
 }
 draw(true);
}
function start(db){
 if(!g)return stagePage(db);
 const courses=db[STAGE]?.[g]?.[t] || [];
 const c=courses.find(x=>x.id===P.get('course'));
 const mode=P.get('mode'); const m=Number(P.get('model'));
 if(c&&(m===1||m===2)){
   const title=`نموذج اختبار ${ar(m)} · ${c.title}`;
   const qs=modelRows(c,db,m);
   return mode==='print'?printView(title,`${gradeName(g)} · ${ti}`,route(base),qs):quiz(title,route(base),qs,'practice');
 }
 if(c && P.has('lesson')){
  for(const u of c.units){
   const l=u.lessons.find(x=>x.id===P.get('lesson'));const d=l&&db.content[l.key];
   if(!d)continue;
   const back=lessonBase(c,l);
   if(mode==='print')return printView('ورقة عمل · '+l.title,`${gradeName(g)} · ${ti}`,back,rows(d).slice(0,7),d.write || [],d.ruqaa || []);
   if(mode==='train'||mode==='game')return quiz(l.title,back,rows(d),mode);
   if(mode==='test')return quiz(l.title,back,rows(d).slice(0,6),'practice');
   return lesson(c,u,l,d);
  }
 }
 return catalog(courses,db);
}
if(SIDE && STAGE==='secondary'){
 fetch('aptitude-data.json').then(r=>{if(!r.ok)throw Error('aptitude data');return r.json();}).then(aptitude).catch(err=>{console.error(err);show(`${crumb('القدرات اللفظي')}<section class="empty"><h1>تعذّر تحميل نماذج القدرات</h1><p>تحقّق من اتصالك بالإنترنت ثم أعد المحاولة.</p></section>`);});
} else fetch('curriculum-data.json').then(r=>{if(!r.ok)throw Error('data');return r.json();}).then(start).catch(err=>{console.error(err);show(`${crumb()}<section class="empty"><h1>تعذّر تحميل الدروس</h1><p>تحقّق من اتصالك بالإنترنت ثم أعد المحاولة.</p></section>`);});
})();

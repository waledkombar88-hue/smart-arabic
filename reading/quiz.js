(() => {
'use strict';
const $ = s => document.querySelector(s);
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
const cats = ['الفهم الحرفي', 'الفهم التحليلي', 'الفهم الإبداعي'];
const group = q => Math.min(2, Math.floor((q[0] - 1) / 5));
const focus = el => { if (el) {el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'});} };
const make = (tag, text, cls) => {const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
const shuffle = values => {const a=[...values];for(let i=a.length-1;i>0;--i){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// Balance all four keys within each attempt, then independently vary the three distractors.
function answerOrder(rows){
  const positions=shuffle([0,1,2,3]), target=rows.map((_,i)=>positions[i%4]);
  let keys; do {keys=shuffle(target);} while(keys.some((k,i)=>i>1&&keys[i-1]===k&&keys[i-2]===k));
  return rows.map((r,i)=>{const choices=shuffle(r.slice(3));choices.splice(keys[i],0,r[2]);return {choices,key:keys[i]};});
}
const main=$('#main');
const param=new URLSearchParams(location.search).get('topic');
const index=/^(?:[1-9]|[12][0-9]|30)$/.test(param||'') ? Number(param)-1 : null;
const data=window.READING_BANK;
let assets, session;
function loadAssets(){
  return assets ||= fetch('assets.json?v=brand-20261221',{credentials:'omit'}).then(r=>{if(!r.ok)throw new Error('missing assets');return r.json();}).catch(err=>{assets=null;throw err;});
}
function showCatalog(){
  $('#topicsLink').hidden=true;
  $('#heroDesc').textContent='اختر نصًا، واقرأه، ثم أجب عن أسئلته واحصل على شهادتك.';
  main.innerHTML='<section class="card"><h2>موضوعات القراءة</h2><p class="source">٣٠ موضوعًا من مذكرة مسابقة الفهم القرائي بمدارس آفاق التعليم الأهلية.</p><ol class="catalog"></ol></section>';
  if(param) main.querySelector('h2').after(make('p','لم نجد رقم الموضوع في الرابط. اختر موضوعًا من القائمة.','source'));
  const list=main.querySelector('ol');
  data.forEach((topic,i)=>{
    const el=make('li'), link=make('a');link.href=`?topic=${i+1}`;
    link.append(make('span',ar(i+1),'badge'),make('span',topic.title));
    el.append(link);list.append(el);
  });
}
function modal(src,title){
  const dlg=$('#zoom');$('#zoomTitle').textContent=title;
  const image=make('img',undefined,'zoom-img');image.alt=title;image.src=src;
  dlg.querySelector('.zoom-scroll').replaceChildren(image);
  dlg.showModal();
}
function topicView(topic){
  document.title=`${topic.title} | الفهم القرائي اختبر نفسي`;
  $('#heroTitle').textContent=topic.title;
  $('#heroDesc').textContent=`الموضوع ${ar(index+1)} من ${ar(data.length)} · ${ar(topic.questions.length)} سؤالًا`;
  main.innerHTML=`<div class="columns"><section class="card passage" id="passage" aria-labelledby="passageTitle"><div class="passage-head"><h2 id="passageTitle">النص القرائي</h2><a class="quiz-jump" href="#quiz">الذهاب إلى الأسئلة</a></div><div class="img-frame" id="imageFrame"><p role="status">جارٍ تحميل النص…</p></div><div class="actions"><button class="btn alt" id="zoomIn" type="button" disabled>تكبير النص</button></div><p class="source">النص كما ورد في المذكرة.</p></section><section class="card quiz" id="quiz"></section></div>`;
  const showImage=()=>loadAssets().then(async a=>{
    const img=make('img',undefined,'passage-image');img.alt=`النص القرائي: ${topic.title}`;
    const src=a.images[index];if(typeof src!=='string'||!src.startsWith('data:image/webp;base64,'))throw new Error('missing passage');
    img.src=src;await img.decode();
    $('#imageFrame').replaceChildren(img);
    const zoom=$('#zoomIn');zoom.disabled=false;zoom.onclick=()=>modal(img.src,topic.title);
    $('#startForm button').disabled=false;
  }).catch(()=>{
    const msg=make('p','لم يظهر النص. تحقق من الاتصال وحاول مرة أخرى.');
    const retry=make('button','إعادة تحميل النص','btn alt');retry.onclick=showImage;$('#imageFrame').replaceChildren(msg,retry);
  });
  showImage();nameForm(topic);
}
function nameForm(topic, oldName=''){
  const quiz=$('#quiz');
  quiz.innerHTML=`<h2>اختبر فهمك</h2><p>اقرأ النص، ثم اختر أنسب إجابة في كل سؤال. في أسئلة الفهم الإبداعي، اختر المثال الأنسب من بين الخيارات.</p><form class="namebox" id="startForm" autocomplete="off"><label for="studentName">اسم الطالب أو الطالبة</label><input id="studentName" type="text" maxlength="40" required dir="auto" aria-describedby="nameHint"><small id="nameHint">يظهر الاسم على الشهادة فقط. لا يُرسل ولا يُحفظ.</small><div class="actions"><button class="btn" type="submit" ${$('.passage-image')?'':'disabled'}>ابدأ الاختبار</button></div></form>`;
  const name=$('#studentName');name.value=oldName;
  name.addEventListener('input',()=>name.setCustomValidity(''));
  $('#startForm').addEventListener('submit',e=>{
    e.preventDefault();
    const val=name.value.trim();
    if(!$('.passage-image'))return;
    if(!val){name.setCustomValidity('اكتب اسمك أولًا.');name.reportValidity();return;}
    session={name:val,topic,index:0,answers:[],order:answerOrder(topic.questions),game:window.SmartArabicJoy?.create()};
    question(true);
  });
}
window.SmartArabicJoy?.mount(document.getElementById('main'));
function question(shift){
  const s=session,quiz=$('#quiz'), r=s.topic.questions[s.index];
  const {choices,key}=s.order[s.index];
  quiz.innerHTML=`<div class="progress-head"><p id="qCounter"></p><a class="quiz-jump" href="#passage">العودة إلى النص</a></div><div class="track" role="progressbar" aria-label="الأسئلة المجاب عنها"><i></i></div><span class="badge" id="cat"></span><h2 id="stem"></h2><div class="options" role="group" aria-labelledby="stem"></div><p class="feedback" role="status" aria-live="polite"></p><div class="actions"><button type="button" class="btn" id="next" hidden></button></div>`;
  $('#qCounter').textContent=`السؤال ${ar(s.index+1)} من ${ar(s.topic.questions.length)}`;
  $('.track').setAttribute('aria-valuemax',String(s.topic.questions.length));
  $('.track').setAttribute('aria-valuemin','0');
  const showProgress=n=>{$('.track').setAttribute('aria-valuenow',String(n));$('.track i').style.width=`${n/s.topic.questions.length*100}%`;};
  showProgress(s.index);s.game?.meter($('.track'));
  const category=group(r), end=s.index+1===s.topic.questions.length;
  $('#cat').textContent=cats[category];$('#stem').textContent=r[1];
  const next=$('#next');next.textContent=end?'عرض النتيجة':'السؤال التالي';
  const buttons=choices.map((text,i)=>{
    const b=make('button');b.type='button';b.append(make('b',['أ','ب','ج','د'][i]+'،'),make('span',text));
    $('.options').append(b);
    b.addEventListener('click',()=>{
      if(s.answers.length>s.index)return;
      const correct=i===key;s.answers.push({correct,selected:text});showProgress(s.index+1);
      buttons.forEach((other,j)=>{other.disabled=true;if(j===key)other.classList.add('right');else if(i===j)other.classList.add('wrong');});
      const fb=$('.feedback');fb.classList.add(correct?'good':'bad');
      fb.textContent=category===2 ? (correct?'إجابة مناسبة. ':'الأنسب من الخيارات: ')+choices[key] : (correct?'إجابة صحيحة. ':'الإجابة الصحيحة: ')+choices[key];
      s.game?.answer(correct,fb,b);
      next.hidden=false;
    });return b;
  });
  next.onclick=()=>{if(s.answers.length<=s.index)return;if(end)result();else{++s.index;question(true);}};
  if(shift)focus($('#stem'));
}
function metrics(){const s=session;const total=s.topic.questions.length,correct=s.answers.filter(x=>x.correct).length;return {total,correct,pct:Math.round(correct/total*100)};}
function result(){
  const s=session,{total,correct,pct}=metrics();
  $('#heroTitle').textContent='نتيجة الاختبار';$('#heroDesc').textContent=s.topic.title;
  main.innerHTML=`<section class="card"><h2 id="resultTitle">أتممت الاختبار، <bdi id="resultName"></bdi></h2><p id="score" class="score"></p><p id="percent"></p><ul class="rainbow" aria-label="الدرجات بحسب المهارة"></ul><div class="actions"><button class="btn" id="certButton">اعرض شهادتك</button><button class="btn alt" id="retry">أعد المحاولة</button><a class="btn alt" href="./">اختر موضوعًا آخر</a></div><details class="result-review"><summary>مراجعة الإجابات</summary><ol></ol></details></section>`;
  $('#resultName').textContent=s.name;$('#score').textContent=`${ar(correct)} من ${ar(total)}`;$('#percent').textContent=`النسبة: ${ar(pct)}٪`;
  s.game?.summary($('#percent'),pct);
  for(let k=0;k<cats.length;k++){
    const marked=s.topic.questions.flatMap((q,i)=>group(q)===k?[s.answers[i]]:[]);
    $('.rainbow').append(make('li',`${cats[k]}: ${ar(marked.filter(a=>a.correct).length)} من ${ar(marked.length)}`));
  }
  s.topic.questions.forEach((q,i)=>{
    const ans=s.answers[i], li=make('li');li.append(make('b',q[1]),make('p',(ans.correct?'صحيح: ':'إجابتك: ')+ans.selected));
    if(!ans.correct) li.append(make('p',(group(q)===2?'الأنسب من الخيارات: ':'الإجابة الصحيحة: ')+q[2]));
    $('.result-review ol').append(li);
  });
  $('#certButton').onclick=certificate;
  $('#retry').onclick=()=>{const topic=s.topic;topicView(topic);nameForm(topic,s.name);focus($('#studentName'));};
  focus($('#resultTitle'));
}
async function certificate(){
  const {total,correct,pct}=metrics();
  let brand;try{brand=(await loadAssets()).brand;}catch{const el=make('p','لم تظهر الشهادة. تحقق من الاتصال وحاول مجددًا.');$('#certButton').after(el);return;}
  main.innerHTML=`<div class="actions noprint"><button class="btn" id="print">طباعة الشهادة أو حفظها PDF</button><button class="btn alt" id="resultBack">العودة إلى النتيجة</button></div><article class="cert site-certificate" id="certBox" aria-labelledby="certTitle"><div class="cin"><div class="chead"><img class="lmot" alt="شركة المدارس المتقدمة"><div class="cschool"><h1>مدارس آفاق التعليم الأهلية</h1><img class="lafq" alt="شعار مدارس آفاق التعليم الأهلية"><div class="cteach">معلم المادة أ. وليد سليمان</div></div><div aria-hidden="true"></div></div><h2 class="ctitle" id="certTitle">شهادة الفهم القرائي</h2><p class="ctext">تشهد مدارس آفاق التعليم الأهلية بأن الطالب / الطالبة</p><div class="cname" dir="auto"></div><p class="ctext">أتمّ اختبار الفهم القرائي في موضوع <b id="certTopic"></b></p><p class="ctext cert-grade"></p><p class="cdate" id="certDate"></p><div class="csign"><div><b>وكيل المدرسة</b><span>أ. عيسى الثواب</span></div><div><b>المشرف التعليمي</b><span>أ. عبد العليم عبد الله</span></div><div><b>مدير المجمع</b><span>أ. فيصل التركي</span></div></div></div></article>`;
  $('#certBox .lmot').src=brand.mot;$('#certBox .lafq').src=brand.afaq;
  $('.cname').textContent=session.name;
  $('#certTopic').textContent=session.topic.title;
  $('.cert-grade').textContent=`بإجابة صحيحة عن ${ar(correct)} من ${ar(total)} سؤالًا، بنسبة ${ar(pct)}٪`;
  $('#certDate').textContent=new Date().toLocaleDateString('ar-SA-u-nu-arab');
  $('#print').onclick=async()=>{await Promise.all([...$('#certBox').querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));window.print();};
  $('#resultBack').onclick=result;focus($('#certTitle'));
}
window.addEventListener('beforeprint',()=>{
  const cert=$('#certBox');if(!cert)return;
  const copy=cert.cloneNode(true);copy.removeAttribute('id');copy.removeAttribute('aria-labelledby');copy.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
  $('#printzone').replaceChildren(copy);document.body.classList.add('certificate-print');
});
window.addEventListener('afterprint',()=>{$('#printzone').replaceChildren();document.body.classList.remove('certificate-print');});
if(!Array.isArray(data)||data.length!==30){main.querySelector('p').textContent='لم تتحمل الموضوعات. حدّث الصفحة للمحاولة مرة أخرى.';return;}
if(index===null)showCatalog();else topicView(data[index]);
})();

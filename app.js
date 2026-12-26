const $=s=>document.querySelector(s),M=$('#main'),doc=document.documentElement;
const ADHAN_SCENES={Fajr:{title:'المسجد الحرام',file:'Kaaba Masjid Haraam Makkah.jpg',credit:'Muhammad Mahdi Karim · Wikimedia Commons'},Dhuhr:{title:'المسجد النبوي',file:'Masjid Nabawi The Prophet\'s Mosque, Madina.jpg',credit:'Wikimedia Commons'},Asr:{title:'المسجد الأقصى',file:'Al-Aqsa Mosque (Jerusalem).jpg',credit:'Yazan Jwailes · Wikimedia Commons'},Maghrib:{title:'مسجد الحسن الثاني',file:'Maroc, Mosquée Hassan 2, Grand Casablanca 2.jpg',credit:'Walaadari · Wikimedia Commons'},Isha:{title:'مسجد قباء',file:'Quba mosque.jpg',credit:'Osmanzain · Wikimedia Commons'}};
let activeAdhanScene=null,adhanPollBusy=false;
let S=Object.assign({fav:[],fs:20,dark:0,f:{},last:'home',rem:{on:0,m:'06:00',e:'17:00'},af:{Fajr:0,Dhuhr:0,Asr:0,Maghrib:0,Isha:0},prayerEnabled:{Fajr:1,Dhuhr:1,Asr:1,Maghrib:1,Isha:1},ts:{z:0,n:0,t:33,v:1},pc:null,px:{c:'',k:''},pn:0,pa:0},JSON.parse(localStorage.getItem('mounsi')||'{}'));
if(!S.af)S.af={Fajr:S.pa?1:0,Dhuhr:S.pa?1:0,Asr:S.pa?1:0,Maghrib:S.pa?1:0,Isha:S.pa?1:0};
const save=()=>localStorage.setItem('mounsi',JSON.stringify(S));
const nz=s=>(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const TS=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','اللهم صل وسلم على نبينا محمد','لا حول ولا قوة إلا بالله'];
const G=[['الصلاة والقبلة','prayer','صَلَاة'],['التاريخ الهجري والميلادي','date','هـ'],['القرآن الكريم','quran','مُصْحَف'],['الأذكار','adhkar','ذِكْر'],['الأدعية','duas','دُعَاء'],['الأحاديث','hadith','حَدِيث'],['القصص والسيرة','stories','سِيرَة'],['المسبحة','tasbeeh','تَسْبِيح'],['المعرفة الإسلامية','quiz','عِلْم'],['أسماء الله الحسنى','names','الله'],['أعمالي اليومية','daily','وِرْد'],['الصيام والزكاة','worship','عِبَادَة'],['المفضلة','fav','♡'],['البحث','search','⌕'],['الإعدادات','settings','⚙']];
const A=[];
D.d.forEach((x,i)=>A.push({id:'d'+i,ty:'دعاء',t:x[0],s:x[1],c:x[2],k:x[3]}));
D.h.forEach((x,i)=>A.push({id:'h'+i,ty:'حديث',t:x[0],r:x[1],s:x[2],g:x[3],c:x[4]}));
D.a.forEach((x,i)=>A.push({id:'a'+i,ty:'ذكر',t:x[0],n:x[1],s:x[2],c:x[3]}));
D.st.forEach((x,i)=>A.push({id:'s'+i,ty:'قصة',t:x.n,c:'قصة قرآنية',s:x.v,story:i,x:x.ch.map(c=>c[0]+' '+c[1]).join(' ')}));
function theme(){doc.dataset.theme=S.dark?'dark':'light'}
const txt=it=>it.story!=null?it.t:it.t+'\n— '+it.s+(it.r?' | الراوي: '+it.r:'');
const copy=t=>navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject();
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800)}
const isf=it=>S.fav.includes(it.id);
const card=it=>`<div class=card data-id=${it.id}><span class=tag>${it.ty} · ${it.c}${it.k?(it.k=='q'?' · من القرآن':' · من السنة'):(it.ty=='دعاء'?' · دعاء عام غير مأثور':'')}</span>${it.ty==='حديث'?'<div class=hadith-opening>۞ قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَعَلَى آلِهِ وَسَلَّمَ ۞</div>':''}${it.story!=null?`<p class=tx>${it.t}</p>`:`<p class=tx>${it.t}</p>`}${it.r?`<div class=m>الراوي: ${it.r}</div>`:''}<div class=m>${it.story!=null?'الآيات':'المصدر'}: ${it.s}</div>${it.g?`<div class=m>الدرجة: ${it.g}</div>`:''}<div class=act><button data-a=f>${isf(it)?'♥ في المفضلة':'♡ أضف للمفضلة'}</button>${it.story!=null?`<button data-a=go data-v="story/${it.story}">اقرأ</button>`:`<button data-a=c>نسخ</button><button data-a=s>مشاركة</button>`}${it.n?`<button data-a=k data-n=0>عدّ 0/${it.n}</button>`:''}</div></div>`;
const L=(ty,h)=>{const it=A.filter(x=>x.ty==ty),cs=['الكل',...new Set(it.map(x=>x.c))],f=S.f[ty]||'الكل';return `<h2>${h}</h2><div class=chips>${cs.map(c=>`<button class="chip${c==f?' on':''}" data-a=chip data-ty="${ty}" data-c="${c}">${c}</button>`).join('')}</div>`+it.filter(x=>f=='الكل'||x.c==f).map(card).join('')};
const V={
home:()=>{const q=D.d.filter(x=>x[3]=='q'),v=q[Math.floor(Date.now()/864e5)%q.length],l=S.last;return `<div class=hero><img src=logo-icon.svg alt="" style="height:84px"><h1 style="margin:4px 0;color:var(--au)">مُؤنسي</h1><div style="opacity:.8">MOUNSI · UMARUX</div><p>أهلاً بك في مُؤنسي، <b>أنسٌ يرافقك إلى الخير</b></p></div><div class=card id=nextPrayer>اختر مدينتك من قسم الصلاة لعرض الصلاة القادمة.</div><div class="card verse"><span class=tag>آية من القرآن</span><p class=tx>${v[0]}</p><div class=m>${v[1]}</div></div>${l&&!['home','settings'].includes(l)?`<button class=btn data-a=go data-v="${l}">متابعة آخر قراءة</button>`:''}<div class=grid>${G.map(g=>`<a class=tile href="#${g[1]}"><i class="tile-symbol">${g[2]}</i>${g[0]}</a>`).join('')}</div>`},
adhkar:()=>L('ذكر','<span class="section-symbol">ذ</span> الأذكار اليومية'),
duas:()=>L('دعاء','<span class="section-symbol">د</span> مكتبة الأدعية'),
hadith:()=>L('حديث','<span class="section-symbol">ح</span> الأحاديث النبوية'),
stories:()=>'<h2>القصص القرآنية</h2><button class=btn data-a=go data-v=seerah>السيرة النبوية</button>'+A.filter(x=>x.ty=='قصة').map(card).join(''),
seerah:()=>'<h2>السيرة النبوية</h2><div id=seerahList></div>',
story:p=>{const s=D.st[p];return s?`<button class=btn data-a=go data-v=stories>← القصص</button><h2>${s.n}</h2><div class=m>الآيات: ${s.v}</div>${s.ch.map(c=>`<h3>${c[0]}</h3><p class=tx>${c[1]}</p>`).join('')}<div class=card><span class=tag>ما لم يثبت</span><p>${s.nt}</p></div>`:V.stories()},
fav:()=>{const f=A.filter(isf);return '<h2>المفضلة</h2>'+(f.map(card).join('')||'<p class=m>لم تضف شيئاً بعد. اضغط ♡ على أي عنصر.</p>')},
search:()=>'<h2>البحث الشامل</h2><input id=q placeholder="ابحث في المحتوى المحفوظ" autocomplete=off><div id=res></div>',
quran:()=>`<h2>المصحف الشريف · رواية ورش</h2><div class=card id=mushafPanel><p class=m>مصحف المدينة النبوية برواية ورش عن نافع · 604 صفحات.</p><div class=warsh-tools><label>الذهاب إلى سورة <input id=mushafSurahSearch list=mushafSurahList placeholder="اكتب اسم السورة…" autocomplete=off><datalist id=mushafSurahList></datalist></label><div class=m id=mushafSurahStatus></div><label>رقم الصفحة <input id=mushafPage type=number min=1 max=604 value="${S.mushafPage||1}"></label><label>الجزء <select id=mushafJuz>${Array.from({length:30},(_,i)=>'<option value="'+(i+1)+'">الجزء '+(i+1)+'</option>').join('')}</select></label><div class="mushaf-controls"><button type=button class=btn id=prevPage>❮ السابقة</button><button type=button class=btn id=loadPage>فتح الصفحة</button><button type=button class=btn id=nextPage>التالية ❯</button></div><button type=button class="btn warsh-download" id=downloadWarsh>تحميل المصحف كاملاً للقراءة دون إنترنت</button><div class=m id=warshDownloadStatus></div><div class=m id=mushafMeta></div><div class=m id=quranStatus></div></div><div class=card id=warshReaderCard><div id=quranText class=mushafPageFrame aria-live=polite></div></div><div class=card><h3>آخر موضع قراءة</h3><div id=lastRead></div><button class=btn id=resumeMushaf>متابعة القراءة</button></div><div class=card><b>طريقة القراءة</b><p>كبّر الصفحة بإصبعين، واسحبها للتحرك داخلها. اسحب بإصبع واحد لتقليب الصفحات، أو استعمل أزرار السابق والتالي. حمّل المصحف كاملاً مرة واحدة لتقرأ جميع الصفحات دون إنترنت.</p></div><div id=mushafReaderBar class=mushaf-reader-bar><button id=exitMushaf aria-label="رجوع">رجوع ✕</button><span id=readerPageLabel>الصفحة ${S.mushafPage||1} / 604</span><button id=zoomOut aria-label="تصغير">−</button><button id=zoomReset aria-label="إعادة التكبير">100%</button><button id=zoomIn aria-label="تكبير">+</button><button id=readerPrev>‹ السابقة</button><button id=readerNext>التالية ›</button></div>`,quiz:()=>'<h2>اختبر معلوماتك</h2><div id=quizBox class=card></div><button class=btn id=nextQuiz>سؤال آخر</button><p class=m>أسئلة تعليمية عامة، راجع المصادر عند المسائل التفصيلية.</p>',
names:()=>'<h2>أسماء الله الحسنى</h2><p class=m>أسماء الله وصفاته توقيفية؛ نعرض الأسماء ومعانيها المختصرة.</p><div id=namesList></div>',
daily:()=>'<h2>أعمالي اليومية</h2><p class=m>تابع وردك وأهدافك باختيارك، دون أحكام أو ضغط.</p><div id=dailyList></div><div class=card><b>إنجازاتي</b><p id=dailyProgress></p></div>',
worship:()=>'<h2>الصيام والزكاة</h2><div class=card><h3>تذكير بأيام الصيام المستحبة</h3><p>الاثنين والخميس، والأيام البيض (13 و14 و15 من الشهر الهجري).</p><label><input id=fastReminder type=checkbox> تفعيل تذكير داخل التطبيق</label><p class=m>تحقق من التقويم الهجري المحلي قبل الصيام.</p></div><div class=card><h3>حاسبة الزكاة</h3><label>المبلغ الذي حال عليه الحول (بالدرهم) <input id=zakatAmount type=number min=0 step=0.01 placeholder="مثلاً 25000"></label><label><input id=zakatEligible type=checkbox> بلغ المال النصاب وحال عليه الحول وفق حالتي</label><button class=btn id=calcZakat>احسب 2.5%</button><p id=zakatResult></p><p class=m>حساب تقريبي تعليمي فقط؛ تحديد النصاب وما يدخل في المال الزكوي يحتاج سؤال أهل العلم.</p></div>',

tasbeeh:()=>{const t=S.ts;return `<h2>المسبحة الإلكترونية</h2><div class=card><label>اختر الذكر <select id=tz>${TS.map((z,i)=>`<option value=${i}${i==t.z?' selected':''}>${z}</option>`).join('')}</select></label><label>الهدف اليومي <input id=tt type=number min=1 value=${t.t}></label><div class=tasbeeh-wrap><div class=tasbeeh-ring><button id=tb class=big>${t.n}</button></div><div class=m id=tp>التقدم: ${Math.min(100,Math.round(t.n/t.t*100))}% · ${t.n} / ${t.t}</div></div><div class=act><button class=btn id=tr>إعادة التصفير</button></div><label><input id=tv type=checkbox ${t.v?'checked':''}> اهتزاز عند الضغط (إن دعمه الجهاز)</label><div class=card id=tHistory>الأهداف المكتملة: ${t.completed||0} · إجمالي التسبيحات: ${t.total||t.n}</div></div>`},
date:()=>{const d=new Date();const zone='Africa/Casablanca';const g=new Intl.DateTimeFormat('ar-MA',{weekday:'long',year:'numeric',month:'long',day:'numeric',timeZone:zone}).format(d);let h='';try{const hd=new Date(d);hd.setDate(hd.getDate()-1);h=new Intl.DateTimeFormat('ar-MA-u-ca-islamic',{weekday:'long',year:'numeric',month:'long',day:'numeric',timeZone:zone}).format(hd)}catch(e){h='غير متاح على هذا الجهاز'}return `<h2>التاريخ الهجري والميلادي</h2><div class=card><span class=tag>التاريخ الهجري · اليوم</span><h2>${h}</h2><p class=m>التاريخ مضبوط على توقيت المغرب ومُعاير وفق إعلان فاتح رجب 1448. قد يحتاج التحيين عند إعلان بداية شهر هجري جديد.</p></div><div class=card><span class=tag>التاريخ الميلادي · اليوم</span><h2>${g}</h2></div>`},
prayer:()=>`<h2>مواقيت الصلاة</h2><select id=pc><option value="" disabled${S.pc==null?' selected':''}>اختر مدينتك</option>${opts()}<option value=x${S.pc==='x'?' selected':''}>مدينة أخرى…</option></select><div id=px style="display:${S.pc==='x'?'block':'none'}"><input id=pxc placeholder="City" value="${S.px.c}"><input id=pxk placeholder="Country" value="${S.px.k}"><button class=btn id=pxg>عرض المواقيت</button></div><div id=pt class=card></div><label><input id=pn type=checkbox ${S.pn?'checked':''}> تفعيل الأذان والإشعارات</label><h3>اختيار الصلوات</h3>${[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']].map(([k,n])=>`<label><input type=checkbox data-prayer="${k}" ${(S.prayerEnabled?.[k]??true)?'checked':''}> الأذان والإشعار · ${n}</label>`).join('')}<p class=m>عند تفعيل الخيار سيعمل الأذان بصوت مستقل في الخلفية، ويمكن إيقافه من شاشة الأذان أو إشعار الهاتف.</p><button class=btn id=adhanTest type=button>اختبار الأذان بعد 15 ثانية</button><p class=m id=adhanPermissionHint>للدقة، اسمح بالإشعارات والمنبهات الدقيقة من إعدادات Android عند الطلب.</p><p class=m>المواقيت من AlAdhan حسب المدينة والطريقة المعتمدة. تحقق من مواقيت المسجد المحلي.</p>`,
settings:()=>`<h2>الإعدادات</h2><div class=card><h3>ملفي الشخصي</h3><p><b>${esc(S.profile?.name||'')}</b>${S.profile?.age?' · '+esc(S.profile.age)+' سنة':''}</p><p class=m>المعلومات محفوظة على هذا الجهاز، وتُرفق برسالتك أو تقييمك حتى نعرف صاحبها.</p></div><div class=card><h3>قيّم تطبيقنا</h3><p class=m>اختَر تقييمك من نجمة إلى خمس نجوم.</p><form id=mounsi-rating><input type=hidden name=نوع_الرسالة value=تقييم التطبيق><label>التقييم<select name=التقييم required><option value=5>★★★★★ · 5 نجوم</option><option value=4>★★★★☆ · 4 نجوم</option><option value=3>★★★☆☆ · 3 نجوم</option><option value=2>★★☆☆☆ · نجمتان</option><option value=1>★☆☆☆☆ · نجمة واحدة</option></select></label><button class=btn type=submit>إرسال التقييم</button><p class=m id=rating-status aria-live=polite></p></form></div><div class=card><h3>تواصل معنا</h3><p class=m>أرسل اقتراحك أو بلّغنا عن مشكلة في مُؤنسي.</p><form id=mounsi-contact><input type=hidden name=نوع_الرسالة value=تواصل معنا><label>الرسالة<textarea name=الرسالة required maxlength=2000 rows=4 placeholder=اكتب_رسالتك_هنا></textarea></label><button class=btn type=submit>إرسال الرسالة</button><p class=m id=contact-status aria-live=polite></p></form></div><label><input id=dk type=checkbox ${S.dark?'checked':''}> الوضع الليلي</label><h3>التذكيرات اليومية</h3><label><input id=rn type=checkbox ${S.rem.on?'checked':''}> تفعيل التذكير</label><label>أذكار الصباح <input id=rm type=time value=${S.rem.m}></label><label>أذكار المساء <input id=re type=time value=${S.rem.e}></label><p class=m>الإشعارات في الخلفية تعتمد على صلاحيات النظام. المحتوى الذي يتم تنزيله يبقى متاحاً دون إنترنت.</p><div class=card><h3>أصحاب iPhone</h3><p class=m>يمكن استعمال مُؤنسي على iPhone من خلال Safari وإضافته إلى الشاشة الرئيسية.</p><a class=btn href="https://songokuuuu2006-hub.github.io/MOUNSI/" target=_blank rel=noopener>فتح نسخة iPhone</a></div><p class=m>مُؤنسي · تطوير UMARUX</p><div class=card><b>إهداء</b><p>إلى أرواح من سبقونا إلى رحمة الله، نسأل الله أن يغفر لهم ويرحمهم، وأن يجعل نفع هذا التطبيق في ميزان حسناتهم.</p></div>`
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const QUIZ=[{q:"كم عدد سور القرآن الكريم؟",o:["110","114","120"],a:1},{q:"ما السورة التي تسمى أم الكتاب؟",o:["الفاتحة","البقرة","الإخلاص"],a:0},{q:"كم عدد أركان الإسلام؟",o:["4","5","6"],a:1},{q:"ما الشهر الذي يصوم فيه المسلمون؟",o:["شعبان","رمضان","شوال"],a:1},{q:"ما اسم الغار الذي نزل فيه الوحي أول مرة؟",o:["ثور","حراء","أحد"],a:1}];
const NAMES=[["الرحمن","واسع الرحمة"],["الرحيم","كثير الرحمة بعباده"],["الملك","المالك المتصرف"],["القدوس","المنزه عن كل نقص"],["السلام","السالم من كل نقص"],["المؤمن","الذي يؤمّن عباده"],["المهيمن","الرقيب الحافظ"],["العزيز","الغالب الذي لا يُغلب"],["الجبار","العلي القاهر"],["المتكبر","المتعالي عن صفات الخلق"],["الخالق","الذي أوجد الخلق"],["البارئ","الذي خلق الخلق"],["المصور","الذي صوّر المخلوقات"],["الغفار","كثير المغفرة"],["الوهاب","كثير العطاء"],["الرزاق","الذي يرزق خلقه"],["الفتاح","الذي يفتح أبواب الرحمة"],["العليم","المحيط بكل شيء علماً"],["السميع","الذي يسمع كل شيء"],["البصير","الذي يرى كل شيء"]];
const SEERAH=[["مولد النبي ﷺ","وُلد محمد بن عبد الله ﷺ في مكة عام الفيل."],["بداية الوحي","نزل الوحي عليه ﷺ في غار حراء، وكانت أول الآيات من سورة العلق."],["الدعوة في مكة","دعا النبي ﷺ إلى توحيد الله وصبر على أذى المشركين."],["الهجرة إلى المدينة","هاجر ﷺ إلى المدينة، وبدأ بناء مجتمع المسلمين."],["بناء المسجد والمؤاخاة","بنى المسجد النبوي وآخى بين المهاجرين والأنصار."],["فتح مكة","دخل النبي ﷺ مكة، وعفا عن كثير ممن آذوه."],["حجة الوداع","أدى النبي ﷺ حجة الوداع وأوصى بالتمسك بكتاب الله وحسن معاملة الناس."]];
const WARSH_DB_NAME="mounsi-warsh-pages",WARSH_DB_VERSION=1;
function openWarshDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(WARSH_DB_NAME,WARSH_DB_VERSION);req.onupgradeneeded=()=>req.result.createObjectStore("data");req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function getWarshData(){const db=await openWarshDB();return new Promise((resolve,reject)=>{const tx=db.transaction("data","readonly"),req=tx.objectStore("data").get("all");req.onsuccess=()=>{db.close();resolve(req.result||null)};req.onerror=()=>{db.close();reject(req.error)}})}
async function putWarshData(value){const db=await openWarshDB();return new Promise((resolve,reject)=>{const tx=db.transaction("data","readwrite");tx.objectStore("data").put(value,"all");tx.oncomplete=()=>{db.close();resolve(true)};tx.onerror=()=>{db.close();reject(tx.error)}})}
async function ensureWarshData(force){
 let cached=await getWarshData();
 if(cached&&!force)return cached;
 const status=$("#warshDownloadStatus")||$("#quranStatus");
 if(status)status.textContent="جارٍ تجهيز بيانات مصحف ورش المرفقة بالتطبيق…";
 let rows=null;
 try{
  const response=await fetch("./quran/warsh-ayahs.json",{cache:"force-cache"});
  if(response.ok){
   const json=await response.json();
   if(Array.isArray(json.data)&&json.data.length===6214)rows=json.data;
  }
 }catch(e){}
 if(!rows){
  const response=await fetch("https://api.quranpedia.net/v2/mushafs/warsh/ayahs",{cache:"no-store"});
  if(!response.ok)throw Error("WARSH_NETWORK");
  const json=await response.json();
  if(!Array.isArray(json.data)||json.data.length!==6214)throw Error("WARSH_INCOMPLETE");
  rows=json.data;
 }
 await putWarshData(rows);
 if(navigator.storage&&navigator.storage.persist)try{await navigator.storage.persist()}catch(e){}
 if(status)status.textContent="تم تجهيز مصحف ورش كاملاً وحفظه على هذا الجهاز.";
 return rows;
}
async function initMushaf(){
 const page=S.mushafPage||1,last=$("#lastRead");if(last)last.textContent="الصفحة "+page+" · الجزء "+(S.mushafJuz||1);
 $("#mushafJuz").value=S.mushafJuz||1;
 const status=$("#mushafSurahStatus"),list=$("#mushafSurahList"),input=$("#mushafSurahSearch");
 try{const cached=await getWarshData();if(status)status.textContent=cached?"المصحف محفوظ على جهازك ويمكن قراءته دون إنترنت.":"اتصل بالإنترنت مرة واحدة ثم حمّل المصحف كاملاً."; }
 catch(e){if(status)status.textContent="يمكن تحميل المصحف عند توفر الإنترنت."}
 try{let surahs=JSON.parse(localStorage.getItem("mounsi_surah_list")||"null");if(!surahs){const r=await fetch("./quran/surahs.json",{cache:"force-cache"});const j=await r.json();if(j.code===200){surahs=j.data;localStorage.setItem("mounsi_surah_list",JSON.stringify(surahs))}}if(surahs&&list)list.innerHTML=surahs.map(x=>'<option value="'+esc(x.name)+'"></option>').join("");}
 catch(e){}
 loadMushafPage(page);
}
async function loadMushafPage(page){
 page=Math.max(1,Math.min(604,Number(page)||1));const box=$("#quranText"),status=$("#quranStatus"),meta=$("#mushafMeta");if(!box)return;
 S.mushafPage=page;save();const field=$("#mushafPage");if(field)field.value=page;
 const label=$("#readerPageLabel");if(label)label.textContent="الصفحة "+page+" / 604";
 const last=$("#lastRead");if(last)last.textContent="الصفحة "+page+" · مصحف ورش";
 if(meta)meta.textContent="الصفحة "+page+" من 604 · رواية ورش عن نافع";
 box.innerHTML="<p class=m>جارٍ تجهيز صفحة ورش…</p>";if(status)status.textContent="جارٍ تحميل الصفحة وحفظ بيانات المصحف…";
 try{
  if(!document.fonts||!document.fonts.load)throw Error("WARSH_FONT_API_UNAVAILABLE");
  await document.fonts.load("25px MounsiWarsh");
  if(!document.fonts.check("25px MounsiWarsh"))throw Error("WARSH_FONT_NOT_LOADED");
  const all=await ensureWarshData(false),ayahs=all.filter(x=>Number(x.page)===page);
  if(!ayahs.length)throw Error("EMPTY_PAGE");
  const surahNo=Number(ayahs[0].surah),surahs=JSON.parse(localStorage.getItem("mounsi_surah_list")||"[]"),surah=surahs.find(x=>Number(x.number)===surahNo);
  const pageHtml=ayahs.map(x=>'<span class="warsh-ayah">'+esc(x.text||"")+' <span class="warsh-ayah-number">۞ '+esc(x.ayah)+'</span></span>').join(" ");
  box.innerHTML='<article class="warsh-mushaf-page"><div class="warsh-page-top">مُؤنسي · مصحف ورش عن نافع</div><div class="warsh-surah-title">'+(surah?esc(surah.name):"القرآن الكريم")+'</div><div class="warsh-page-text">'+pageHtml+'</div><div class="warsh-page-bottom">— '+page+' —</div></article>';
  if(status)status.textContent="تم تحميل خط ورش الأصلي وعرض النص القرآني بشكل صحيح. "+(navigator.onLine?"":"أنت الآن تقرأ دون اتصال.");
  const starts=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
  let juz=Number(ayahs[0].juz)||1;S.mushafJuz=juz;save();const j=$("#mushafJuz");if(j)j.value=juz;
 }catch(e){box.innerHTML='<div class=m style="text-align:center;padding:24px"><p>تعذر تحميل صفحة ورش. تحقق من الإنترنت ثم أعد المحاولة.</p><button type=button class=btn id=mushafRetry>إعادة المحاولة</button></div>';if(status)status.textContent="لم يتم تحميل الصفحة. لا توجد بيانات محفوظة بعد."}
}
let mushafTouchStart=null,mushafZoom=1,mushafPan={x:0,y:0},mushafPinchStart=0,mushafPinchScale=1,mushafPanStart=null;
function applyMushafZoom(){const img=$("#quranText .warsh-mushaf-page, #quranText .mushaf-scan");if(img)img.style.transform="translate("+mushafPan.x+"px,"+mushafPan.y+"px) scale("+mushafZoom+")"}
function resetMushafZoom(){mushafZoom=1;mushafPan={x:0,y:0};applyMushafZoom()}
document.addEventListener("touchstart",e=>{if(!e.target.closest("#quranText"))return;if(e.touches.length===2){mushafTouchStart=null;mushafPinchStart=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);mushafPinchScale=mushafZoom}else if(e.touches.length===1){if(mushafZoom>1)mushafPanStart={x:e.touches[0].clientX-mushafPan.x,y:e.touches[0].clientY-mushafPan.y};else mushafTouchStart={x:e.touches[0].clientX,y:e.touches[0].clientY}}},{passive:true});
document.addEventListener("touchmove",e=>{if(!e.target.closest("#quranText"))return;if(e.touches.length===2&&mushafPinchStart){e.preventDefault();const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);mushafZoom=Math.max(1,Math.min(3.5,mushafPinchScale*d/mushafPinchStart));applyMushafZoom()}else if(e.touches.length===1&&mushafZoom>1&&mushafPanStart){e.preventDefault();mushafPan={x:e.touches[0].clientX-mushafPanStart.x,y:e.touches[0].clientY-mushafPanStart.y};applyMushafZoom()}},{passive:false});
document.addEventListener("touchend",e=>{if(mushafZoom>1){mushafTouchStart=null;if(e.touches.length===0)mushafPanStart=null;return}if(!mushafTouchStart||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-mushafTouchStart.x,dy=e.changedTouches[0].clientY-mushafTouchStart.y;mushafTouchStart=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.25){if(dx>0)loadMushafPage(Math.min(604,(S.mushafPage||1)+1));else loadMushafPage(Math.max(1,(S.mushafPage||1)-1))}},{passive:true});
let mushafTouchStart=null,mushafZoom=1,mushafPan={x:0,y:0},mushafPinchStart=0,mushafPinchScale=1,mushafPanStart=null;
function applyMushafZoom(){const img=$("#quranText .warsh-mushaf-page, #quranText .mushaf-scan");if(img)img.style.transform="translate("+mushafPan.x+"px,"+mushafPan.y+"px) scale("+mushafZoom+")"}
function resetMushafZoom(){mushafZoom=1;mushafPan={x:0,y:0};applyMushafZoom()}
document.addEventListener("touchstart",e=>{if(!e.target.closest("#quranText"))return;if(e.touches.length===2){mushafTouchStart=null;mushafPinchStart=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);mushafPinchScale=mushafZoom}else if(e.touches.length===1){if(mushafZoom>1)mushafPanStart={x:e.touches[0].clientX-mushafPan.x,y:e.touches[0].clientY-mushafPan.y};else mushafTouchStart={x:e.touches[0].clientX,y:e.touches[0].clientY}}},{passive:true});
document.addEventListener("touchmove",e=>{if(!e.target.closest("#quranText"))return;if(e.touches.length===2&&mushafPinchStart){e.preventDefault();const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);mushafZoom=Math.max(1,Math.min(3.5,mushafPinchScale*d/mushafPinchStart));applyMushafZoom()}else if(e.touches.length===1&&mushafZoom>1&&mushafPanStart){e.preventDefault();mushafPan={x:e.touches[0].clientX-mushafPanStart.x,y:e.touches[0].clientY-mushafPanStart.y};applyMushafZoom()}},{passive:false});
document.addEventListener("touchend",e=>{if(mushafZoom>1){mushafTouchStart=null;if(e.touches.length===0)mushafPanStart=null;return}if(!mushafTouchStart||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-mushafTouchStart.x,dy=e.changedTouches[0].clientY-mushafTouchStart.y;mushafTouchStart=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.25){if(dx>0)loadMushafPage(Math.min(604,(S.mushafPage||1)+1));else loadMushafPage(Math.max(1,(S.mushafPage||1)-1))}},{passive:true});
function initFeatureViews(v){
 if(v==="prayer"){M.querySelectorAll("[data-prayer]").forEach(x=>x.checked=(S.prayerEnabled?.[x.dataset.prayer]??true))}
 if(v==="quran")initMushaf();
 if(v==="quiz")showQuiz();
 if(v==="names")initNames()
 if(v==="daily")initDaily();
 if(v==="worship")$("#fastReminder").checked=!!S.fastReminder;
 if(v==="seerah")$("#seerahList").innerHTML=SEERAH.map(x=>"<div class=card><b>"+x[0]+"</b><p>"+x[1]+"</p></div>").join("");
 if(v==="home")updateNextPrayer();
}
async function initNames(){const box=$("#namesList");if(!box)return;box.textContent="جارٍ تحميل أسماء الله الحسنى…";try{let data=JSON.parse(localStorage.getItem("mounsi_names99")||"null");if(!data){const r=await fetch("https://api.aladhan.com/v1/asmaAlHusna");const j=await r.json();if(j.code!==200)throw Error("API");data=j.data;localStorage.setItem("mounsi_names99",JSON.stringify(data))}box.innerHTML=data.map((x,i)=>"<div class='card name-card'><span class='name-number'>"+(x.number||i+1)+"</span><b class='name-text'>"+esc(x.name||"")+"</b></div>").join("")}catch(e){box.textContent="تعذر تحميل الأسماء حالياً. حاول الاتصال بالإنترنت."}}
const QUIZ_STAGES=[
[["كم عدد سور القرآن؟","110","114","120",1],["ما السورة التي تسمى أم الكتاب؟","الفاتحة","البقرة","الإخلاص",0],["كم عدد أركان الإسلام؟","4","5","6",1],["ما شهر الصيام؟","شعبان","رمضان","شوال",1],["ما أول سورة في المصحف؟","البقرة","الفاتحة","الناس",1],["ما أطول سورة؟","آل عمران","البقرة","النساء",1],["كم عدد أجزاء القرآن؟","20","30","40",1],["ما السورة التي لا تبدأ بالبسملة؟","التوبة","النمل","يوسف عليه السلام",0],["ما قبلة المسلمين؟","المسجد الأقصى","الكعبة","المسجد النبوي",1],["من خاتم الأنبياء؟","موسى عليه السلام","عيسى عليه السلام","محمد ﷺ",2]],
[["من النبي الذي ابتلعه الحوت؟","يونس عليه السلام","يوسف عليه السلام","هود عليه السلام",0],["من بنى الكعبة مع ابنه؟","موسى عليه السلام","إبراهيم عليه السلام","نوح عليه السلام",1],["من كليم الله؟","عيسى عليه السلام","موسى عليه السلام","إبراهيم عليه السلام",1],["من صنع السفينة؟","نوح عليه السلام","داود عليه السلام","سليمان عليه السلام",0],["من رأى أحد عشر كوكباً؟","يوسف عليه السلام","يعقوب","إسماعيل عليه السلام",0],["من أُلقي في النار؟","إبراهيم عليه السلام","لوط عليه السلام","صالح عليه السلام",0],["من أُرسل إلى عاد؟","هود عليه السلام","صالح عليه السلام","شعيب",0],["من أُرسل إلى ثمود؟","هود عليه السلام","صالح عليه السلام","لوط عليه السلام",1],["من تكلم في المهد؟","يحيى عليه السلام","عيسى عليه السلام","إسماعيل عليه السلام",1],["من دعا ربه أن يهب له ذرية طيبة؟","زكريا عليه السلام","نوح عليه السلام","لوط عليه السلام",0]],
[["ما السورة التي فيها آية الكرسي؟","آل عمران","البقرة","النساء",1],["في أي سورة وردت قصة أصحاب الكهف؟","الكهف","مريم","طه",0],["كم لبث أصحاب الكهف؟","309 سنين","300 فقط","100",0],["ما اسم الغار الذي نزل فيه الوحي؟","ثور","حراء","أحد",1],["إلى أي مدينة هاجر النبي؟","الطائف","المدينة","القدس",1],["ما أول ما نزل من القرآن؟","اقرأ","المدثر","الفاتحة",0],["من صاحب النبي في الهجرة؟","عمر","أبو بكر","علي",1],["ما اسم مرضعة النبي؟","حليمة السعدية","أم أيمن","صفية",0],["في أي سنة كان فتح مكة؟","6 هـ","8 هـ","10 هـ",1],["ما الصلاة الوسطى؟","الفجر","العصر","العشاء",1]],
[["ما معنى الصمد؟","السيد الكامل المقصود","المسافر","المطر",0],["ما معنى الفلق؟","الصبح","الليل","البحر",0],["ما السورة التي تعدل ثلث القرآن؟","الإخلاص","الفلق","الكوثر",0],["كم عدد الأشهر الحرم؟","3","4","5",1],["ما الشهر الأول هجرياً؟","محرم","صفر","رجب",0],["ما الصلاة التي لا ركوع فيها ولا سجود؟","الجنازة","الوتر","الضحى",0],["كم ركعة في صلاة الفجر؟","2","3","4",0],["ما الليلة التي هي خير من ألف شهر؟","ليلة النصف","ليلة القدر","ليلة الإسراء",1],["من أول مؤذن في الإسلام؟","بلال","أبو هريرة","زيد",0],["من الصحابي الملقب بالفاروق؟","علي","عمر","حمزة",1]],
[["من الصحابي الملقب بالصديق؟","عمر","أبو بكر","عثمان",1],["ما اسم صلح المسلمين مع قريش سنة 6 هـ؟","الحديبية","خيبر","حنين",0],["من ثالث الخلفاء الراشدين؟","عمر","عثمان","علي",1],["من رابع الخلفاء الراشدين؟","علي","عثمان","أبو بكر",0],["ما اسم الغزوة التي وقعت في رمضان سنة 2 هـ؟","أحد","بدر","الخندق",1],["ما اسم الجبل الذي استوت عليه سفينة نوح؟","الجودي","الطور","أحد",0],["ما الطير الذي جاء بخبر سبأ؟","الغراب","الهدهد","الحمامة",1],["من النبي الذي ألان الله له الحديد؟","داود عليه السلام","سليمان عليه السلام","إدريس عليه السلام",0],["من النبي الذي دعا: أني مسني الضر؟","أيوب عليه السلام","يعقوب","زكريا عليه السلام",0],["في أي سورة ورد ذكر ذي القرنين؟","الكهف","الأنبياء","سبأ",0]],
[["ما اسم الملك الموكل بالوحي؟","ميكائيل","جبريل","إسرافيل",1],["ما اسم خازن النار كما ورد؟","مالك","رضوان","هاروت",0],["ما السورة التي وردت فيها البسملة مرتين؟","النمل","التوبة","يوسف عليه السلام",0],["من النبي الذي آتاه الله ملكاً لا ينبغي لأحد؟","داود عليه السلام","سليمان عليه السلام","يوسف عليه السلام",1],["ما معنى الإحسان في حديث جبريل؟","أن تعبد الله كأنك تراه","كثرة المال","السفر",0],["كم عدد أركان الإيمان؟","5","6","7",1],["ما معنى الغيبة؟","ذكر أخيك بما يكره","النصيحة سراً","الثناء",0],["ما معنى التوكل؟","ترك الأسباب","اعتماد القلب على الله مع الأخذ بالأسباب","عدم العمل",1],["ما معنى فرض الكفاية؟","إذا قام به من يكفي سقط الإثم عن الباقين","يلزم كل فرد دائماً","مستحب فقط",0],["ما معنى الرخصة الشرعية؟","تخفيف لعذر شرعي","حكم بلا دليل","إلغاء العبادة",0]],
[["ما المقصود بأسباب النزول؟","الوقائع المرتبطة بنزول آيات","أسماء السور","ترتيب المصحف",0],["ما معنى المكي في علوم القرآن؟","ما نزل قبل الهجرة","ما نزل في مكة فقط","ما نزل بعد الفتح",0],["ما معنى المدني؟","ما نزل بعد الهجرة","ما نزل في المدينة فقط","ما نزل في السفر",0],["ما المقصود بالإسناد؟","سلسلة الرواة","متن الحديث","شرح الفقه",0],["ما الحديث المتواتر؟","ما رواه جمع يستحيل تواطؤهم عادة على الكذب","ما رواه واحد","ما بلا سند",0],["ما المصدر الأول للتشريع؟","القرآن الكريم","الإجماع","القياس",0],["ما المصدر الثاني للتشريع؟","السنة النبوية","العرف","الرأي",0],["ما معنى الإجماع؟","اتفاق المجتهدين على حكم شرعي","اختلاف العلماء","قول عالم واحد",0],["ما معنى القياس؟","إلحاق فرع بأصل لعلة جامعة","العد بالأرقام","تفسير الرؤى",0],["كيف يتصرف من لا يعرف حكماً شرعياً؟","يسأل أهل العلم الموثوقين","يفتي بلا علم","ينشر التخمين",0]],
[["ما المقصود بالمحكم؟","ما اتضح معناه","ما خفي معناه","ما نُسخ",0],["ما المقصود بالمتشابه؟","ما خفي المراد منه أو احتمل وجوهاً","ما كان قصيراً","ما تكرر",0],["ما معنى الناسخ والمنسوخ؟","رفع حكم شرعي بدليل متراخٍ","تفسير الكلمات","ترتيب السور",0],["ما المقصود بمقاصد الشريعة؟","الغايات والحكم التي راعتها الشريعة","أسماء الكتب","أبواب اللغة",0],["أي قاعدة تعني رفع الضرر؟","لا ضرر ولا ضرار","الأمور بمقاصدها","العادة محكمة",0],["ما معنى الاجتهاد؟","بذل الوسع لاستنباط الحكم من أدلته","اتباع الهوى","نقل الأقوال فقط",0],["ما معنى فرض العين؟","ما طلب من كل مكلف بعينه","ما يكفي فيه بعض الناس","المندوب",0],["ما معنى العزيمة؟","الحكم الأصلي العام قبل العذر","حكم السفر فقط","إلغاء التكليف",0],["ما معنى الفتوى؟","بيان الحكم الشرعي للسائل","رواية قصة","حكم قضائي ملزم دائماً",0],["ما ضابط نقل حديث؟","التثبت من صحته ومصدره","يكفي تداوله","يكفي جمال معناه",0]],
[["ما القاعدة في نسبة قول إلى النبي ﷺ؟","لا ينسب إليه إلا بثبوت معتبر","يكفي اشتهاره","يكفي تناقله بلا سند",0],["ما المقصود بالجمع بين النصوص؟","النظر فيها كلها ومحاولة التوفيق بضوابط العلم","إهمال بعضها","اختيار الأسهل دائماً",0],["ما معنى الاستصحاب؟","بقاء ما كان على ما كان حتى يقوم دليل التغيير","إلغاء الدليل","القياس فقط",0],["ما معنى سد الذرائع؟","منع الوسائل المفضية إلى محرم وفق الضوابط","منع كل مباح","إلغاء العادات",0],["ما معنى المصلحة المرسلة؟","مصلحة معتبرة لا نص خاص باعتبارها أو إلغائها","كل منفعة دنيوية","رأي بلا ضوابط",0],["ما معنى دلالة الاقتضاء؟","ما يتوقف عليه صدق الكلام أو صحته شرعاً","ظاهر اللفظ فقط","مفهوم المخالفة",0],["ما معنى العام؟","لفظ يستغرق أفراداً كثيرة","لفظ لفرد واحد","لفظ مهمل",0],["ما معنى الخاص؟","ما دل على فرد أو أفراد محصورين","ما شمل الجميع","ما لا معنى له",0],["ما المقصود بتحقيق المناط؟","التأكد من وجود العلة في الواقعة المعينة","جمع الأحاديث","ترتيب الآيات",0],["ما واجب طالب العلم عند اختلاف معتبر؟","الإنصاف والرجوع لأهل الاختصاص والدليل","التعصب","التسرع في التبديع",0]]
];
function currentStagePool(){const s=Math.max(1,Math.min(10,S.quizStage||1));return QUIZ_STAGES[s-1]||QUIZ_STAGES[0]}
function showQuiz(){const s=S.quizStage||1,qi=S.quizQuestion||0,q=currentStagePool()[qi];$("#quizBox").innerHTML="<div class=m>المرحلة "+s+" من 10 · السؤال "+(qi+1)+" من 10 · مرات الفوز: "+(S.quizWins||0)+"</div><h3>"+(s===10?"المرحلة الأسطورية":"المرحلة "+s)+"</h3><b>"+q[0]+"</b>"+q.slice(1,4).map((x,i)=>"<button class=btn data-quiz='"+i+"' style='display:block;width:100%;margin-top:8px'>"+x+"</button>").join("")+"<p id=quizAnswer class=m></p><div class=m>المراحل المفتوحة: "+(S.quizUnlocked||1)+"/10</div>";$("#nextQuiz").textContent=S.quizStageDone?(s===10?"إعلان الفوز":"الانتقال إلى المرحلة التالية"):"السؤال التالي";$("#nextQuiz").disabled=!S.quizStageDone&&qi<9}
function answerQuiz(choice){const q=currentStagePool()[S.quizQuestion||0],ok=choice===q[4];M.querySelectorAll("[data-quiz]").forEach(b=>b.disabled=true);if(!ok){$("#quizAnswer").textContent="إجابة غير صحيحة. حاول مرة أخرى؛ لا تنتقل للمرحلة التالية حتى تصحح الإجابة.";S.quizRetry=1;$("#nextQuiz").textContent="أعد المحاولة";$("#nextQuiz").disabled=false;save();return}$("#quizAnswer").textContent="إجابة صحيحة ✓ أحسنت!";if((S.quizQuestion||0)<9){S.quizQuestion=(S.quizQuestion||0)+1;$("#nextQuiz").disabled=false}else{S.quizStageDone=1;S.quizWins=(S.quizWins||0)+1;S.quizUnlocked=Math.max(S.quizUnlocked||1,Math.min(10,(S.quizStage||1)+1));$("#quizAnswer").textContent+=" · مبروك! اجتزت المرحلة 🎉";}save()}
function advanceQuiz(){if(!S.quizStageDone)return;if((S.quizStage||1)===10){S.quizLegend=1;toast("مبروك! أنت الأسطورة 🏆");$("#quizBox").innerHTML="<h2>الأسطورة 🏆</h2><p>أتممت المراحل العشر بنجاح!</p><p>عدد مرات الفوز: "+(S.quizWins||0)+"</p>";$("#nextQuiz").disabled=true;save();return}S.quizStage=(S.quizStage||1)+1;S.quizQuestion=0;S.quizStageDone=0;save();showQuiz()}
function initDaily(){if(S.dailyDate!==new Date().toDateString()){S.dailyDate=new Date().toDateString();S.daily={};save()}const tasks=["أذكار الصباح","أذكار المساء","ورد القرآن","الصلاة في وقتها","دعاء اليوم","عمل خير"];$("#dailyList").innerHTML=tasks.map((x,i)=>"<label><input type=checkbox data-daily='"+i+"' "+(S.daily?.[i]?"checked":"")+"> "+x+"</label>").join("");updateDaily()}
function initMushaf(){const last=$("#lastRead");if(last)last.textContent="المصحف متاح عبر الموقع الرسمي لمؤسسة محمد السادس لنشر المصحف الشريف.";}
async function initQuran(){
 const sel=$("#surah"),status=$("#quranStatus"),last=$("#lastRead");if(!sel)return;
 if(S.quranLast)last.textContent="آخر موضع: سورة "+S.quranLast.surah+"، الآية "+S.quranLast.ayah;
 status.textContent="جارٍ تحميل فهرس السور…";
 try{let data=JSON.parse(localStorage.getItem("mounsi_surah_list")||"null");if(!data){const r=await fetch("https://api.alquran.cloud/v1/surah"),j=await r.json();if(j.code!==200)throw Error("API");data=j.data;localStorage.setItem("mounsi_surah_list",JSON.stringify(data))}
 sel.innerHTML="<option value=''>اختر السورة</option>"+data.map(x=>"<option value='"+x.number+"' "+(S.quranLast?.surah==x.number?"selected":"")+">"+x.number+". "+esc(x.name)+" ("+x.numberOfAyahs+" آية)</option>").join("");
 status.textContent="اختر سورة للقراءة. يمكن حفظ السور التي تختارها دون إنترنت.";
 if(S.quranLast?.surah)loadQuranSurah(S.quranLast.surah,false);
 }catch(e){status.textContent="تعذر تحميل الفهرس. تحقق من الإنترنت."}
}
async function loadQuranSurah(n,offline){
 const box=$("#quranText"),status=$("#quranStatus");if(!box||!n)return;box.innerHTML="<p class=m>جارٍ تحميل السورة…</p>";let data=null;
 try{data=JSON.parse(localStorage.getItem("mounsi_quran_"+n)||"null")}catch(e){}
 if(!data||offline){try{const r=await fetch("https://api.alquran.cloud/v1/surah/"+n+"/quran-uthmani"),j=await r.json();if(j.code!==200)throw Error("API");data=j.data;localStorage.setItem("mounsi_quran_"+n,JSON.stringify(data))}catch(e){if(!data){box.innerHTML="<p class=m>تعذر تحميل السورة. اتصل بالإنترنت أو افتح سورة سبق حفظها.</p>";return}}}
 S.quranLast={surah:+n,ayah:1};save();
 box.innerHTML="<h3>"+esc(data.name)+"</h3>"+data.ayahs.map(a=>"<div class=card><p class=tx style='line-height:2.2'>"+esc(a.text)+" <small>﴿"+a.numberInSurah+"﴾</small></p><button class=btn data-tafsir='"+a.number+"'>التفسير الميسر</button><div id='tafsir-"+a.number+"' class=m></div><button class=btn data-saveayah='"+a.numberInSurah+"'>حفظ موضع القراءة هنا</button></div>").join("");
 status.textContent="السورة متاحة؛ اضغط حفظ السورة للاحتفاظ بها دون إنترنت.";
}
async function searchQuran(){const q=$("#quranSearch").value.trim(),out=$("#quranResults");if(!q)return;out.textContent="جارٍ البحث…";try{const r=await fetch("https://api.alquran.cloud/v1/search/"+encodeURIComponent(q)+"/all/quran-uthmani"),j=await r.json();if(j.code!==200)throw Error("API");out.innerHTML=j.data.matches.slice(0,30).map(a=>"<div class=card><p class=tx>"+esc(a.text)+"</p><p class=m>سورة "+esc(a.surah.name)+" · الآية "+a.numberInSurah+"</p></div>").join("")||"لا توجد نتائج."}catch(e){out.textContent="تعذر البحث حالياً."}}
async function showTafsir(n){const box=$("#tafsir-"+n);if(!box)return;box.textContent="جارٍ تحميل التفسير الميسر…";try{const r=await fetch("https://api.alquran.cloud/v1/ayah/"+n+"/ar.muyassar"),j=await r.json();if(j.code!==200)throw Error("API");box.textContent=j.data.text}catch(e){box.textContent="تعذر جلب التفسير من المصدر حالياً."}}
function updateNextPrayer(){const box=$("#nextPrayer");if(!PT)return;const d=new Date(),cur=d.getHours()*60+d.getMinutes();let next=PN.filter(x=>x[0]!=="Sunrise").map(x=>({k:x[0],n:x[1],m:mins(PT[x[0]])})).find(x=>x.m>cur);if(!next)next={k:"Fajr",n:"الفجر",m:mins(PT.Fajr)};const remain=(next.m-cur+1440)%1440;if(box)box.innerHTML="<b>الصلاة القادمة: "+next.n+"</b><p class=m>"+locLabel()+" · "+hm(PT[next.k])+" · متبقي تقريباً "+Math.floor(remain/60)+" س و"+remain%60+" د</p>";updatePersistentPrayerWidget()}
async function updatePersistentPrayerWidget(){if(!HAS())return;if(!S.pn){try{await NP("clearPrayerWidget")}catch(e){}return}if(!PT||!loc())return;try{const now=new Date(),cur=now.getHours()*60+now.getMinutes();let next=PN.filter(x=>x[0]!=="Sunrise").map(x=>({k:x[0],n:x[1],m:mins(PT[x[0]])})).find(x=>x.m>cur);let target;if(next){target=new Date(now.getFullYear(),now.getMonth(),now.getDate(),Math.floor(next.m/60),next.m%60,0,0)}else{const tomorrow=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);const cal=await getCal(tomorrow.getMonth()===now.getMonth()?0:1);const t=cal&&cal[tomorrow.getDate()-1];if(!t||!t.Fajr)return;next={k:"Fajr",n:"الفجر"};const fm=mins(t.Fajr);target=new Date(tomorrow.getFullYear(),tomorrow.getMonth(),tomorrow.getDate(),Math.floor(fm/60),fm%60,0,0)}const q=D.d.filter(x=>x[3]==="q");if(!q.length)return;const v=q[Math.floor(Date.now()/864e5)%q.length];await NP("updatePrayerWidget",{nextAt:target.getTime(),name:next.n,ayah:v[0],reference:v[1],ayahs:q.map(x=>({text:x[0],reference:x[1]}))})}catch(e){console.log("Prayer status notification:",e)}}
function updateDaily(){const p=$("#dailyProgress");if(p)p.textContent=Object.values(S.daily||{}).filter(Boolean).length+" / 6 أعمال مكتملة اليوم"}

function route(){if(!S.profile||!S.profile.name){document.body.classList.add('profile-setup');M.innerHTML='<div class=hero><img src=logo-icon.svg alt="" style="height:84px"><h1>مرحباً بك في مُؤنسي</h1><p>أنسٌ يرافقك إلى الخير</p></div><div class=card><h2>إنشاء ملفك الشخصي</h2><p class=m>أدخل اسماً أو اسماً مستعاراً حتى نتعرّف على رسائلك وتقييماتك. العمر اختياري.</p><form id=mounsi-profile><label>الاسم أو الاسم المستعار<input name=profileName maxlength=40 required autocomplete=name placeholder="كيف نناديك؟"></label><label>العمر (اختياري)<input name=profileAge type=number min=13 max=99 inputmode=numeric placeholder="العمر بالسنوات"></label><button class=btn type=submit>دخول إلى مُؤنسي</button></form><p class=m>يمكنك استعمال اسم مستعار، ولا تكتب معلومات خاصة لا تحتاجها.</p></div>';return}document.body.classList.remove('profile-setup');const h=location.hash.slice(1)||'home',[v,p]=h.split('/');S.last=h;save();document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+v));M.innerHTML=(V[v]||V.home)(p);scrollTo(0,0);if(v=='prayer')showPT();initFeatureViews(v)}
document.addEventListener('click',e=>{const t=S.ts;
if(e.target.id=='pxg'){S.px={c:$('#pxc').value.trim(),k:$('#pxk').value.trim()};save();showPT().then(schedAdhan);return}
if(e.target.id=='tb'){t.n++;t.total=(t.total||0)+1;if(t.n===t.t){t.completed=(t.completed||0)+1;toast('أحسنت! أكملت هدف الذكر اليوم')}if(t.v&&navigator.vibrate)navigator.vibrate(t.n%t.t==0?[100,50,100]:25);e.target.textContent=t.n;$('#tp').textContent='التقدم: '+Math.min(100,Math.round(t.n/t.t*100))+'% · '+t.n+' / '+t.t;$('#tHistory').textContent='الأهداف المكتملة: '+(t.completed||0)+' · إجمالي التسبيحات: '+t.total;save();return}
if(e.target.id=='tr'){t.n=0;$('#tb').textContent=0;$('#tp').textContent='التقدم: 0% · 0 / '+t.t;save();return}
const b=e.target.closest('[data-a]');if(!b)return;const c=b.closest('.card'),it=c&&A.find(x=>x.id==c.dataset.id),a=b.dataset.a;
if(a=='f'){const i=S.fav.indexOf(it.id);i<0?S.fav.push(it.id):S.fav.splice(i,1);save();b.textContent=i<0?'♥ في المفضلة':'♡ أضف للمفضلة';if(location.hash=='#fav')route()}
else if(a=='c')copy(txt(it)).then(()=>toast('تم النسخ'),()=>toast('تعذّر النسخ'));
else if(a=='s')navigator.share?navigator.share({title:'مُؤنسي',text:txt(it)}).catch(()=>{}):copy(txt(it)).then(()=>toast('تم النسخ (المشاركة غير مدعومة)'),()=>{});
else if(a=='k'){let n=+b.dataset.n+1;if(n>it.n)n=0;b.dataset.n=n;b.textContent=`عدّ ${n}/${it.n}`}
else if(a=='go')location.hash=b.dataset.v;
else if(a=='chip'){S.f[b.dataset.ty]=b.dataset.c;save();route()}});
document.addEventListener('input',e=>{const i=e.target.id;
if(i=='q'){const q=nz(e.target.value.trim());$('#res').innerHTML=q?(A.filter(x=>nz([x.t,x.c,x.s,x.r,x.x].join(' ')).includes(q)).slice(0,60).map(card).join('')||'<p class=m>لا نتائج</p>'):''}
});
document.addEventListener('change',e=>{const t=S.ts,i=e.target.id,v=e.target;
if(i=='tz'){t.z=+v.value;t.n=0;$('#tb').textContent=0;$('#tp').textContent='التقدم: 0% · 0 / '+t.t;save()}
if(i=='tt'){t.t=Math.max(1,+v.value||33);$('#tp').textContent='التقدم: '+Math.min(100,Math.round(t.n/t.t*100))+'% · '+t.n+' / '+t.t;save()}
if(i=='tv')t.v=v.checked?1:0;
if(i=='dk'){S.dark=v.checked?1:0;theme()}
if(i=='rn'){S.rem.on=v.checked?1:0;if(v.checked&&window.Notification)Notification.requestPermission()}
if(i=='pc'){S.pc=v.value==='x'?'x':+v.value;$('#px').style.display=S.pc==='x'?'block':'none';save();showPT().then(schedAdhan)}
if(i=='pn'){S.pn=v.checked?1:0;save();if(v.checked&&HAS())NP('requestExactAlarmPermission').then(r=>{if(r&&r.granted===false)toast('اسمح بالمنبهات الدقيقة من إعدادات الهاتف')}).catch(()=>{});setTimeout(schedAdhan,300);if(v.checked&&window.Notification)Notification.requestPermission()}
if(v.dataset.prayer){S.prayerEnabled=S.prayerEnabled||{};S.prayerEnabled[v.dataset.prayer]=v.checked?1:0;save();setTimeout(schedAdhan,250)}

if(i=='rm')S.rem.m=v.value;if(i=='re')S.rem.e=v.value;save()});
function exitMushafReader(){document.body.classList.remove("mushaf-reading");}
document.addEventListener("click",e=>{
 const id=e.target.id;
 if(id==="nextQuiz"){if(S.quizRetry){S.quizRetry=0;save();showQuiz()}else if(S.quizStageDone)advanceQuiz();else showQuiz();return}
 if(id==="calcZakat"){const amount=Number($("#zakatAmount").value||0);$("#zakatResult").textContent=$("#zakatEligible").checked&&amount>0?"الزكاة التقديرية: "+(amount*.025).toFixed(2)+" درهم":"تأكد من تحقق النصاب والحول قبل اعتماد الحساب.";return}
 if(e.target.dataset.tafsir){showTafsir(e.target.dataset.tafsir);return}
 if(e.target.dataset.saveayah){S.quranLast={surah:+($("#surah").value||S.quranLast?.surah||1),ayah:+e.target.dataset.saveayah};save();toast("تم حفظ موضع القراءة");return}
 if(e.target.dataset.quiz!==undefined){answerQuiz(+e.target.dataset.quiz);return}
});
document.addEventListener("change",e=>{
 if(e.target.dataset.daily!==undefined){S.daily=S.daily||{};S.daily[e.target.dataset.daily]=e.target.checked?1:0;save();updateDaily()}

 if(e.target.id==="fastReminder"){S.fastReminder=e.target.checked?1:0;save();if(HAS())schedAdhan();toast(e.target.checked?"تم تفعيل تذكير الاثنين والخميس":"تم إيقاف تذكير الصيام")}
});

let lastMushafAction=0;
function handleMushafButton(e){
 const b=e.target.closest?.("#loadPage,#prevPage,#nextPage,#resumeMushaf");
 if(!b)return;
 e.preventDefault();e.stopImmediatePropagation();
 const now=Date.now();if(now-lastMushafAction<450)return;lastMushafAction=now;
 if(b.id==="loadPage"){enterMushafReader();const field=$("#mushafPage");loadMushafPage(field?field.value:S.mushafPage||1);return}
 if(b.id==="prevPage"){loadMushafPage(Math.max(1,(S.mushafPage||1)-1));return}
 if(b.id==="nextPage"){loadMushafPage(Math.min(604,(S.mushafPage||1)+1));return}
 if(b.id==="resumeMushaf"){enterMushafReader();loadMushafPage(S.mushafPage||1);}
}
function enterMushafReader(){document.body.classList.add("mushaf-reading");const label=$("#readerPageLabel");if(label)label.textContent="الصفحة "+(S.mushafPage||1)+" / 604";}
function exitMushafReader(){document.body.classList.remove("mushaf-reading");}
function handleMounsiAndroidBack(){
 if(document.body.classList.contains("mushaf-reading")){exitMushafReader();return}
 const current=location.hash.slice(1)||"home";
 if(current!=="home"){location.hash="#home";return}
}
window.addEventListener("mounsiBackButton",handleMounsiAndroidBack);
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("mushaf-reading")){e.preventDefault();exitMushafReader()}});

document.addEventListener("click",e=>{const id=e.target.id;if(id==="downloadWarsh"){ensureWarshData(true).then(()=>{toast("تم تحميل مصحف ورش كاملاً");loadMushafPage(S.mushafPage||1)}).catch(()=>toast("تعذر التحميل. تحقق من الإنترنت وحاول مجدداً"));return}if(id==="exitMushaf"){exitMushafReader();return}if(id==="readerPrev"){loadMushafPage(Math.max(1,(S.mushafPage||1)-1));return}if(id==="readerNext"){loadMushafPage(Math.min(604,(S.mushafPage||1)+1));return}if(id==="zoomIn"){mushafZoom=Math.min(3.5,mushafZoom+.25);applyMushafZoom();return}if(id==="zoomOut"){mushafZoom=Math.max(1,mushafZoom-.25);if(mushafZoom===1)mushafPan={x:0,y:0};applyMushafZoom();return}if(id==="zoomReset"){resetMushafZoom();return}});
document.addEventListener("pointerup",handleMushafButton,true);
document.addEventListener("click",handleMushafButton,true);

function notify(b){if(window.Notification&&Notification.permission=='granted')navigator.serviceWorker.ready.then(r=>r.showNotification('مُؤنسي',{body:b,icon:'icon-192.png'}));else toast(b)}
setInterval(()=>{if(!S.rem.on)return;const d=new Date(),hm=d.toTimeString().slice(0,5);[['m','حان وقت أذكار الصباح'],['e','حان وقت أذكار المساء']].forEach(([x,n])=>{const k=d.toDateString()+hm+x;if(S.rem[x]==hm&&S.rl!=k){S.rl=k;save();notify(n)}})},20000);
const CI=[['الدار البيضاء','Casablanca','Morocco',21],['الرباط','Rabat','Morocco',21],['فاس','Fes','Morocco',21],['مراكش','Marrakech','Morocco',21],['طنجة','Tangier','Morocco',21],['أكادير','Agadir','Morocco',21],['مكناس','Meknes','Morocco',21],['وجدة','Oujda','Morocco',21],['تطوان','Tetouan','Morocco',21],['القنيطرة','Kenitra','Morocco',21],['سلا','Sale','Morocco',21],['آسفي','Safi','Morocco',21],['الجديدة','El Jadida','Morocco',21],['الناظور','Nador','Morocco',21],['بني ملال','Beni Mellal','Morocco',21],['العيون','Laayoune','Morocco',21],['ورزازات','Ouarzazate','Morocco',21],['الحسيمة','Al Hoceima','Morocco',21],['المحمدية','Mohammedia','Morocco',21],['الجزائر','Algiers','Algeria',19],['وهران','Oran','Algeria',19],['تونس','Tunis','Tunisia',18],['القاهرة','Cairo','Egypt',5],['مكة المكرمة','Makkah','Saudi Arabia',4],['الرياض','Riyadh','Saudi Arabia',4],['دبي','Dubai','United Arab Emirates',16],['عمّان','Amman','Jordan',23],['إسطنبول','Istanbul','Turkey',13],['باريس','Paris','France',12],['مدريد','Madrid','Spain',3],['بروكسل','Brussels','Belgium',3],['الداخلة','Dakhla','Morocco',21],['السمارة','Smara','Morocco',21],['بوجدور','Boujdour','Morocco',21],['طرفاية','Tarfaya','Morocco',21],['كلميم','Guelmim','Morocco',21],['طانطان','Tan-Tan','Morocco',21],['سيدي إفني','Sidi Ifni','Morocco',21],['تيزنيت','Tiznit','Morocco',21],['تارودانت','Taroudant','Morocco',21],['الرشيدية','Errachidia','Morocco',21],['زاكورة','Zagora','Morocco',21],['تنغير','Tinghir','Morocco',21],['ميدلت','Midelt','Morocco',21],['خنيفرة','Khenifra','Morocco',21],['أزرو','Azrou','Morocco',21],['إفران','Ifrane','Morocco',21],['صفرو','Sefrou','Morocco',21],['تازة','Taza','Morocco',21],['جرسيف','Guercif','Morocco',21],['بركان','Berkane','Morocco',21],['تاوريرت','Taourirt','Morocco',21],['العرائش','Larache','Morocco',21],['القصر الكبير','Ksar El Kebir','Morocco',21],['أصيلة','Asilah','Morocco',21],['شفشاون','Chefchaouen','Morocco',21],['وزان','Ouezzane','Morocco',21],['الخميسات','Khemisset','Morocco',21],['تمارة','Temara','Morocco',21],['سطات','Settat','Morocco',21],['برشيد','Berrechid','Morocco',21],['خريبكة','Khouribga','Morocco',21],['وادي زم','Oued Zem','Morocco',21],['قلعة السراغنة','Kelaa des Sraghna','Morocco',21],['الصويرة','Essaouira','Morocco',21],['اليوسفية','Youssoufia','Morocco',21],['بن جرير','Ben Guerir','Morocco',21],['أزيلال','Azilal','Morocco',21],['الفنيدق','Fnideq','Morocco',21],['مرتيل','Martil','Morocco',21],['المضيق','Mdiq','Morocco',21],['تاونات','Taounate','Morocco',21],['الصخيرات','Skhirat','Morocco',21],['تيفلت','Tiflet','Morocco',21],['سيدي سليمان','Sidi Slimane','Morocco',21],['سيدي قاسم','Sidi Kacem','Morocco',21]];
const opts=()=>{const o=f=>CI.map((c,i)=>[c,i]).filter(([c])=>f(c)).sort((a,b)=>a[0][0].localeCompare(b[0][0],'ar')).map(([c,i])=>`<option value=${i}${S.pc===i?' selected':''}>${c[0]}</option>`).join('');return `<optgroup label="المغرب">${o(c=>c[2]=='Morocco')}</optgroup><optgroup label="دول أخرى">${o(c=>c[2]!='Morocco')}</optgroup>`};
const PN=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const loc=()=>{if(S.pc==='x')return S.px.c&&S.px.k?[S.px.c,S.px.k,3]:null;const c=CI[S.pc];return c?[c[1],c[2],c[3]]:null};
const locLabel=()=>S.pc==='x'?S.px.c:CI[S.pc][0];
const hm=t=>String(t).slice(0,5),mins=t=>+hm(t).slice(0,2)*60+ +hm(t).slice(3,5);
async function getCal(off=0){const l=loc();if(!l)return null;const d=new Date(),t=new Date(d.getFullYear(),d.getMonth()+off,1),y=t.getFullYear(),m=t.getMonth()+1,k=l.join('|')+'|'+y+'-'+m;
for(const q of ['cal','cal2'])if(S[q]&&S[q].k==k)return S[q].d;
try{const r=await fetch(`https://api.aladhan.com/v1/calendarByCity/${y}/${m}?city=${encodeURIComponent(l[0])}&country=${encodeURIComponent(l[1])}&method=${l[2]}`),j=await r.json();if(j.code==200&&j.data&&j.data.length){const q=off?'cal2':'cal';S[q]={k,d:j.data.map(x=>x.timings)};save();return S[q].d}}catch(e){}
return null}
const today=async()=>{const c=await getCal();return c?c[new Date().getDate()-1]||null:null};
const HAS=()=>{try{return !!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){return false}};
const NP=(m,o)=>{const C=window.Capacitor;if(C&&C.nativePromise)return C.nativePromise('AdhanAlarm',m,o||{});const P=C&&C.Plugins&&C.Plugins.AdhanAlarm;if(P&&P[m])return P[m](o||{});return Promise.reject(new Error('الجسر غير موجود'))};
const TO=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('انتهت المهلة، التطبيق ما جاوبش')),ms))]);
const LN=()=>window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()?Capacitor.Plugins.LocalNotifications:null;
async function schedAdhan(){if(!HAS())return;
if(!S.pn&&!S.fastReminder){try{await NP('cancelAll')}catch(e){}try{await NP('clearPrayerWidget')}catch(e){}return}
if(S.pn&&!loc())return;
try{const L=LN();if(L){const p=await L.requestPermissions();if(p.display!='granted'){toast('فعّل إذن الإشعارات للتطبيق');return}}
const now=Date.now(),list=[];let id=1;
if(S.pn){for(const off of [0,1]){const cal=await getCal(off);if(!cal)continue;const t0=new Date(),y=t0.getFullYear(),m=t0.getMonth()+off;
cal.forEach((t,di)=>PN.forEach(([k,n])=>{if(k=='Sunrise'||!t[k]||!(S.prayerEnabled?.[k]??true))return;const[h,mi]=hm(t[k]).split(':').map(Number),day=new Date(y,m,di+1),at=new Date(y,m,di+1,h,mi,0).getTime(),prayerName=(k==='Dhuhr'&&day.getDay()===5)?'الجمعة':n;if(at>now)list.push({id:id++,at,name:prayerName,type:'prayer',prayer:k})}))}}
if(S.fastReminder){const d=new Date();for(let off=0;off<14;off++){const day=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off);if(day.getDay()===1||day.getDay()===4){day.setHours(8,0,0,0);if(day.getTime()>now)list.push({id:id++,at:day.getTime(),name:day.getDay()===1?'تذكير بصيام يوم الاثنين':'تذكير بصيام يوم الخميس',type:'notify'})}}}
if(!list.length){try{await NP('cancelAll')}catch(e){}toast('لا توجد تنبيهات مختارة');return}
await TO(NP('schedule',{items:list}),10000);
await updatePersistentPrayerWidget();
toast('تمت جدولة '+list.length+' إشعاراً');
}catch(e){toast('تعذّرت جدولة إشعارات الصلاة: '+(e&&e.message||e))}}
let PT=null,PD='';
async function refreshPT(){PT=await today();PD=new Date().toDateString();updateNextPrayer()}
async function showPT(){const e=$('#pt');if(!e)return;if(!loc()){e.innerHTML='<p class=m>اختر مدينتك لعرض المواقيت.</p>';return}
e.innerHTML='<p class=m>جارٍ التحميل…</p>';const t=await today();if(!$('#pt'))return;PT=t||PT;
if(!t){e.innerHTML='<p class=m>تعذّر تحميل المواقيت. اتصل بالإنترنت مرة واحدة ثم أعد المحاولة، وتأكد من اسم المدينة.</p>';return}
const d=new Date(),n=d.getHours()*60+d.getMinutes(),nx=PN.find(p=>p[0]!='Sunrise'&&mins(t[p[0]])>n);
e.innerHTML=`<p class=m>${locLabel()} · اليوم</p>`+PN.map(p=>`<div class="row${nx&&nx[0]==p[0]?' nx':''}"><b>${p[1]}</b><span>${hm(t[p[0]])}</span></div>`).join('')+`<p class=m>${nx?'الصلاة القادمة: '+nx[1]:'انتهت صلوات اليوم، القادمة: الفجر'}</p>`;updateNextPrayer()}
setInterval(()=>{const d=new Date();if(PD!=d.toDateString())refreshPT();if(HAS()||LN()||!S.pn||!PT)return;const cur=d.toTimeString().slice(0,5);PN.forEach(([k,n])=>{const key=d.toDateString()+k;if(k!='Sunrise'&&(S.prayerEnabled?.[k]??true)&&PT[k]&&hm(PT[k])==cur&&S.pl!=key){S.pl=key;save();notify('حان وقت صلاة '+n)}})},60000);
theme();addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}));

refreshPT().then(()=>{updateNextPrayer();schedAdhan()});

document.addEventListener("click",e=>{if(e.target&&e.target.id==="mushafRetry"){e.preventDefault();loadMushafPage(S.mushafPage||1)}if(e.target&&e.target.id==='adhanTest'){if(!HAS()){toast('اختبار الأذان متاح داخل نسخة Android');return}NP('test',{seconds:15}).then(()=>toast('سيبدأ اختبار الأذان بعد 15 ثانية')).catch(()=>toast('تعذر بدء الاختبار'))}});document.addEventListener('submit',async e=>{const form=e.target;if(form.id==='mounsi-profile'){e.preventDefault();const name=form.elements.profileName.value.trim(),age=form.elements.profileAge.value.trim();if(!name)return;S.profile={name,age};save();document.body.classList.remove('profile-setup');location.hash='#home';route();return}if(form.id==='mounsi-contact'||form.id==='mounsi-rating'){e.preventDefault();const status=form.querySelector('[aria-live]'),button=form.querySelector('button[type=submit]');if(!S.profile?.name){toast('أنشئ ملفك الشخصي أولاً');return}button.disabled=true;if(status)status.textContent='جارٍ الإرسال…';const data=new FormData(form);data.append('اسم_المستخدم',S.profile.name);if(S.profile.age)data.append('عمر_المستخدم',S.profile.age);data.append('_subject',form.id==='mounsi-rating'?'تقييم جديد لتطبيق مُؤنسي':'رسالة جديدة من تطبيق مُؤنسي');try{const response=await fetch('https://formspree.io/f/moewkkzj',{method:'POST',body:data,headers:{Accept:'application/json'}});if(!response.ok)throw new Error('submit failed');form.reset();if(status)status.textContent='تم الإرسال بنجاح، شكراً لمساهمتك.'}catch(err){if(status)status.textContent='لم يتم الإرسال. تحقق من الإنترنت وحاول مرة أخرى.'}finally{button.disabled=false}}});



function sceneForPrayer(name){if(name==='الفجر')return ADHAN_SCENES.Fajr;if(name==='الظهر'||name==='الجمعة')return ADHAN_SCENES.Dhuhr;if(name==='العصر')return ADHAN_SCENES.Asr;if(name==='المغرب')return ADHAN_SCENES.Maghrib;return ADHAN_SCENES.Isha}
function showAdhanScene(name){const scene=sceneForPrayer(name);activeAdhanScene=name;let box=document.getElementById('mounsiAdhanScreen');if(!box){box=document.createElement('section');box.id='mounsiAdhanScreen';box.className='adhan-screen';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');document.body.appendChild(box)}const photo='https://commons.wikimedia.org/wiki/Special:Redirect/file/'+encodeURIComponent(scene.file);const shade='linear-gradient(180deg,rgba(3,24,19,.18),rgba(3,24,19,.88))';box.style.backgroundImage=shade;box.innerHTML='<div class="adhan-screen-content"><div class="adhan-kicker">مُؤنسي · حان وقت الصلاة</div><h1>'+name+'</h1><p>'+scene.title+'</p><div class="adhan-actions"><button type="button" id="stopAdhanNow">إيقاف الأذان</button><button type="button" id="closeAdhanScreen">إغلاق</button></div><small>الصورة: '+scene.credit+' · Wikimedia Commons</small></div>';box.classList.add('on');const preload=new Image();preload.onload=()=>{if(activeAdhanScene===name)box.style.backgroundImage=shade+",url('"+photo+"')"};preload.src=photo}
function hideAdhanScene(){const box=document.getElementById('mounsiAdhanScreen');if(box)box.classList.remove('on');activeAdhanScene=null}
let adhanStoppedPolls=0;async function pollPendingAdhan(){if(!HAS()||adhanPollBusy)return;adhanPollBusy=true;try{const r=await NP("getPendingAdhan");if(r&&r.pending&&r.name){showAdhanScene(r.name);await NP("clearPendingAdhan")}if(r&&r.playing){adhanStoppedPolls=0}else if(activeAdhanScene){adhanStoppedPolls++;if(adhanStoppedPolls>=4){hideAdhanScene();adhanStoppedPolls=0}}}catch(e){}finally{adhanPollBusy=false}}
setInterval(pollPendingAdhan,350);
document.addEventListener('click',e=>{if(e.target&&e.target.id==='stopAdhanNow'){NP('stop').catch(()=>{});NP('clearPendingAdhan').catch(()=>{});hideAdhanScene();return}if(e.target&&e.target.id==='closeAdhanScreen'){hideAdhanScene();return}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){pollPendingAdhan();schedAdhan()}});
window.addEventListener('focus',()=>{pollPendingAdhan();schedAdhan()});


// Remote version policy (available from V1.0.6 onward).
(async function mounsiRemoteVersionCheck(){
  const APP_VERSION = "1.0.8";
  const POLICY_URL = "https://raw.githubusercontent.com/songokuuuu2006-hub/MOUNSI/main/version.json";
  const compareVersion = (a,b) => {
    const x=String(a||"0").split(".").map(Number), y=String(b||"0").split(".").map(Number);
    for(let i=0;i<3;i++){const d=(x[i]||0)-(y[i]||0);if(d)return d}
    return 0;
  };
  try {
    const response=await fetch(POLICY_URL+"?t="+Date.now(),{cache:"no-store"});
    if(!response.ok) return;
    const policy=await response.json();
    const minimum=policy.minimumSupportedVersion||APP_VERSION;
    if(compareVersion(APP_VERSION,minimum)>=0) return;
    const deadline=policy.enforcementDate?new Date(policy.enforcementDate):null;
    const now=new Date();
    const remaining=deadline?Math.max(0,Math.ceil((deadline-now)/86400000)):3;
    const message=(policy.warningMessage||"سيتوقف هذا الإصدار بعد {days} أيام. المرجو تحديث التطبيق.").replace("{days}",String(remaining));
    const overlay=document.createElement("div");
    overlay.id="mounsiUpdateNotice";
    overlay.setAttribute("role","alertdialog");
    overlay.setAttribute("aria-modal","true");
    overlay.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.78);display:grid;place-items:center;padding:22px;font-family:Cairo,Arial,sans-serif";
    const card=document.createElement("div");
    card.style.cssText="width:min(100%,420px);background:#fff;color:#17352d;border-radius:22px;padding:25px;text-align:center;box-shadow:0 18px 60px #0008";
    const title=document.createElement("h2");title.textContent="تحديث مُؤنسي مطلوب";
    const body=document.createElement("p");body.textContent=message;
    body.style.cssText="line-height:1.9;font-size:17px";
    const update=document.createElement("a");update.href=policy.updateUrl||"https://github.com/songokuuuu2006-hub/MOUNSI/releases/latest";update.target="_blank";update.rel="noopener";update.textContent="تحميل آخر إصدار";
    update.style.cssText="display:block;background:#08745b;color:white;text-decoration:none;padding:13px;border-radius:12px;font-weight:bold;margin-top:18px";
    const later=document.createElement("button");later.type="button";later.textContent="سأحدّث لاحقاً";
    later.style.cssText="margin-top:12px;padding:10px 18px;border:0;background:#edf3f0;color:#17352d;border-radius:10px";
    later.addEventListener("click",()=>overlay.remove());
    card.append(title,body,update,later);overlay.appendChild(card);document.body.appendChild(overlay);
    if(deadline&&now>=deadline&&policy.blockAfterDeadline===true){
      later.textContent="إغلاق";
      later.disabled=true;
      later.style.opacity=".45";
    }
  } catch(error) {
    // Offline or policy endpoint unavailable: keep the app usable.
  }
})();

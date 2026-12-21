const $=s=>document.querySelector(s),M=$('#main'),doc=document.documentElement;
let S=Object.assign({fav:[],fs:20,dark:0,f:{},last:'home',rem:{on:0,m:'06:00',e:'17:00'},af:{Fajr:0,Dhuhr:0,Asr:0,Maghrib:0,Isha:0},prayerEnabled:{Fajr:1,Dhuhr:1,Asr:1,Maghrib:1,Isha:1},ts:{z:0,n:0,t:33,v:1},pc:null,px:{c:'',k:''},pn:0,pa:0},JSON.parse(localStorage.getItem('mounsi')||'{}'));
if(!S.af)S.af={Fajr:S.pa?1:0,Dhuhr:S.pa?1:0,Asr:S.pa?1:0,Maghrib:S.pa?1:0,Isha:S.pa?1:0};
const save=()=>localStorage.setItem('mounsi',JSON.stringify(S));
const nz=s=>(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const TS=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','اللهم صل وسلم على نبينا محمد','لا حول ولا قوة إلا بالله'];
const G=[['الصلاة والقبلة','prayer','🕌'],['بوصلة القبلة','qibla','🧭'],['القرآن الكريم','quran','📖'],['الأذكار','adhkar','📿'],['الأدعية','duas','🤲'],['الأحاديث','hadith','📚'],['القصص والسيرة','stories','🌙'],['المسبحة','tasbeeh','🔢'],['المعرفة الإسلامية','quiz','🧠'],['أسماء الله الحسنى','names','✨'],['أعمالي اليومية','daily','🌱'],['الصيام والزكاة','worship','🌙'],['المفضلة','fav','♥'],['البحث','search','🔍'],['الإعدادات','settings','⚙']];
const A=[];
D.d.forEach((x,i)=>A.push({id:'d'+i,ty:'دعاء',t:x[0],s:x[1],c:x[2],k:x[3]}));
D.h.forEach((x,i)=>A.push({id:'h'+i,ty:'حديث',t:x[0],r:x[1],s:x[2],g:x[3],c:x[4]}));
D.a.forEach((x,i)=>A.push({id:'a'+i,ty:'ذكر',t:x[0],n:x[1],s:x[2],c:x[3]}));
D.st.forEach((x,i)=>A.push({id:'s'+i,ty:'قصة',t:x.n,c:'قصة قرآنية',s:x.v,story:i,x:x.ch.map(c=>c[0]+' '+c[1]).join(' ')}));
function theme(){doc.dataset.theme=S.dark?'dark':'light';doc.style.setProperty('--fs',S.fs+'px')}
const txt=it=>it.story!=null?it.t:it.t+'\n— '+it.s+(it.r?' | الراوي: '+it.r:'');
const copy=t=>navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject();
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800)}
const isf=it=>S.fav.includes(it.id);
const card=it=>`<div class=card data-id=${it.id}><span class=tag>${it.ty} · ${it.c}${it.k?(it.k=='q'?' · من القرآن':' · من السنة'):(it.ty=='دعاء'?' · دعاء عام غير مأثور':'')}</span>${it.story!=null?`<p class=tx>${it.t}</p>`:`<p class=tx>${it.t}</p>`}${it.r?`<div class=m>الراوي: ${it.r}</div>`:''}<div class=m>${it.story!=null?'الآيات':'المصدر'}: ${it.s}</div>${it.g?`<div class=m>الدرجة: ${it.g}</div>`:''}<div class=act><button data-a=f>${isf(it)?'♥ في المفضلة':'♡ أضف للمفضلة'}</button>${it.story!=null?`<button data-a=go data-v="story/${it.story}">اقرأ</button>`:`<button data-a=c>نسخ</button><button data-a=s>مشاركة</button>`}${it.n?`<button data-a=k data-n=0>عدّ 0/${it.n}</button>`:''}</div></div>`;
const L=(ty,h)=>{const it=A.filter(x=>x.ty==ty),cs=['الكل',...new Set(it.map(x=>x.c))],f=S.f[ty]||'الكل';return `<h2>${h}</h2><div class=chips>${cs.map(c=>`<button class="chip${c==f?' on':''}" data-a=chip data-ty="${ty}" data-c="${c}">${c}</button>`).join('')}</div>`+it.filter(x=>f=='الكل'||x.c==f).map(card).join('')};
const V={
home:()=>{const q=D.d.filter(x=>x[3]=='q'),v=q[Math.floor(Date.now()/864e5)%q.length],l=S.last;return `<div class=hero><img src=logo-icon.svg alt="" style="height:84px"><h1 style="margin:4px 0;color:var(--au)">مُؤنسي</h1><div style="opacity:.8">MOUNSI · UMARUX</div><p>أهلاً بك في مُؤنسي، <b>أنسٌ يرافقك إلى الخير</b></p></div><div class=card id=nextPrayer>اختر مدينتك من قسم الصلاة لعرض الصلاة القادمة.</div><div class="card verse"><span class=tag>آية من القرآن</span><p class=tx>${v[0]}</p><div class=m>${v[1]}</div></div>${l&&!['home','settings'].includes(l)?`<button class=btn data-a=go data-v="${l}">متابعة آخر قراءة</button>`:''}<div class=grid>${G.map(g=>`<a class=tile href="#${g[1]}"><i>${g[2]}</i>${g[0]}</a>`).join('')}</div>`},
adhkar:()=>L('ذكر','الأذكار اليومية'),
duas:()=>L('دعاء','مكتبة الأدعية'),
hadith:()=>L('حديث','الأحاديث النبوية'),
stories:()=>'<h2>القصص القرآنية</h2><button class=btn data-a=go data-v=seerah>السيرة النبوية</button>'+A.filter(x=>x.ty=='قصة').map(card).join(''),
seerah:()=>'<h2>السيرة النبوية</h2><div id=seerahList></div>',
story:p=>{const s=D.st[p];return s?`<button class=btn data-a=go data-v=stories>← القصص</button><h2>${s.n}</h2><div class=m>الآيات: ${s.v}</div>${s.ch.map(c=>`<h3>${c[0]}</h3><p class=tx>${c[1]}</p>`).join('')}<div class=card><span class=tag>ما لم يثبت</span><p>${s.nt}</p></div>`:V.stories()},
fav:()=>{const f=A.filter(isf);return '<h2>المفضلة</h2>'+(f.map(card).join('')||'<p class=m>لم تضف شيئاً بعد. اضغط ♡ على أي عنصر.</p>')},
search:()=>'<h2>البحث الشامل</h2><input id=q placeholder="ابحث في المحتوى المحفوظ" autocomplete=off><div id=res></div>',
qibla:()=>'<h2>بوصلة القبلة</h2><p class=m>اختر مدينتك يدوياً. لا يستعمل التطبيق GPS ولا يطلب إذن الموقع.</p><select id=qiblaCity>'+opts()+'</select><button class=btn id=qiblaStart>حساب اتجاه القبلة</button><div class=card id=qiblaResult>اختر المدينة ثم اضغط حساب الاتجاه.</div><div class=card id=compass style="text-align:center;font-size:54px">🧭</div><p class=m>تعتمد دقة التوجيه على معايرة حساس البوصلة. لا يتم إرسال موقعك إلى أي جهة.</p>',
quran:()=>`<h2>المصحف الشريف</h2><div class=card><p class=m>مصحف بالرسم العثماني، مقسّم إلى 604 صفحات و30 جزءاً، مع حفظ موضع القراءة.</p><label>رقم الصفحة <input id=mushafPage type=number min=1 max=604 value="${S.mushafPage||1}"></label><label>الجزء <select id=mushafJuz>${Array.from({length:30},(_,i)=>'<option value="'+(i+1)+'">الجزء '+(i+1)+'</option>').join('')}</select></label><div class=act><button class=btn id=prevPage>السابق</button><button class=btn id=loadPage>فتح الصفحة</button><button class=btn id=nextPage>التالي</button></div><div id=mushafMeta class=m></div><div id=quranStatus class=m></div><div id=quranText class=mushafPageText></div></div><div class=card><h3>آخر موضع قراءة</h3><div id=lastRead></div><button class=btn id=resumeMushaf>متابعة القراءة</button></div>`,
quiz:()=>'<h2>اختبر معلوماتك</h2><div id=quizBox class=card></div><button class=btn id=nextQuiz>سؤال آخر</button><p class=m>أسئلة تعليمية عامة، راجع المصادر عند المسائل التفصيلية.</p>',
names:()=>'<h2>أسماء الله الحسنى</h2><p class=m>أسماء الله وصفاته توقيفية؛ نعرض الأسماء ومعانيها المختصرة.</p><div id=namesList></div>',
daily:()=>'<h2>أعمالي اليومية</h2><p class=m>تابع وردك وأهدافك باختيارك، دون أحكام أو ضغط.</p><div id=dailyList></div><div class=card><b>إنجازاتي</b><p id=dailyProgress></p></div>',
worship:()=>'<h2>الصيام والزكاة</h2><div class=card><h3>تذكير بأيام الصيام المستحبة</h3><p>الاثنين والخميس، والأيام البيض (13 و14 و15 من الشهر الهجري).</p><label><input id=fastReminder type=checkbox> تفعيل تذكير داخل التطبيق</label><p class=m>تحقق من التقويم الهجري المحلي قبل الصيام.</p></div><div class=card><h3>حاسبة الزكاة</h3><label>المبلغ الذي حال عليه الحول (بالدرهم) <input id=zakatAmount type=number min=0 step=0.01 placeholder="مثلاً 25000"></label><label><input id=zakatEligible type=checkbox> بلغ المال النصاب وحال عليه الحول وفق حالتي</label><button class=btn id=calcZakat>احسب 2.5%</button><p id=zakatResult></p><p class=m>حساب تقريبي تعليمي فقط؛ تحديد النصاب وما يدخل في المال الزكوي يحتاج سؤال أهل العلم.</p></div>',

tasbeeh:()=>{const t=S.ts;return `<h2>المسبحة الإلكترونية</h2><select id=tz>${TS.map((z,i)=>`<option value=${i}${i==t.z?' selected':''}>${z}</option>`).join('')}</select><label>العدد المستهدف <input id=tt type=number min=1 value=${t.t}></label><button id=tb class=big>${t.n}</button><div class=m id=tp style=text-align:center>الهدف: ${t.t}</div><button class=btn id=tr>إعادة التصفير</button><label><input id=tv type=checkbox ${t.v?'checked':''}> اهتزاز عند الضغط (إن دعمه الجهاز)</label>`},
prayer:()=>`<h2>الصلاة والقبلة</h2><select id=pc><option value="" disabled${S.pc==null?' selected':''}>اختر مدينتك</option>${opts()}<option value=x${S.pc==='x'?' selected':''}>مدينة أخرى…</option></select><div id=px style="display:${S.pc==='x'?'block':'none'}"><input id=pxc placeholder="City" value="${S.px.c}"><input id=pxk placeholder="Country" value="${S.px.k}"><button class=btn id=pxg>عرض المواقيت</button></div><div id=pt class=card></div><label><input id=pn type=checkbox ${S.pn?'checked':''}> تفعيل إشعارات الصلاة</label><h3>اختيار الصلوات</h3>${[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']].map(([k,n])=>`<label><input type=checkbox data-prayer="${k}" ${(S.prayerEnabled?.[k]??true)?'checked':''}> إشعار ${n}</label>`).join('')}<p class=m>الإشعارات مستقلة عن الصوت. الضغط على الإشعار يفتح مُؤنسي.</p><a class=tile href="#qibla">🧭 بوصلة القبلة</a><p class=m>المواقيت من AlAdhan حسب المدينة والطريقة المعتمدة. تحقق من مواقيت المسجد المحلي.</p>`,
settings:()=>`<h2>الإعدادات</h2><label>حجم الخط <input id=fs type=range min=16 max=34 value=${S.fs}></label><label><input id=dk type=checkbox ${S.dark?'checked':''}> الوضع الليلي</label><h3>التذكيرات اليومية</h3><label><input id=rn type=checkbox ${S.rem.on?'checked':''}> تفعيل التذكير</label><label>أذكار الصباح <input id=rm type=time value=${S.rem.m}></label><label>أذكار المساء <input id=re type=time value=${S.rem.e}></label><p class=m>الإشعارات في الخلفية تعتمد على صلاحيات النظام. المحتوى الذي يتم تنزيله يبقى متاحاً دون إنترنت.</p><p class=m>مُؤنسي · تطوير UMARUX</p>`
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const QUIZ=[{q:"كم عدد سور القرآن الكريم؟",o:["110","114","120"],a:1},{q:"ما السورة التي تسمى أم الكتاب؟",o:["الفاتحة","البقرة","الإخلاص"],a:0},{q:"كم عدد أركان الإسلام؟",o:["4","5","6"],a:1},{q:"ما الشهر الذي يصوم فيه المسلمون؟",o:["شعبان","رمضان","شوال"],a:1},{q:"ما اسم الغار الذي نزل فيه الوحي أول مرة؟",o:["ثور","حراء","أحد"],a:1}];
const NAMES=[["الرحمن","واسع الرحمة"],["الرحيم","كثير الرحمة بعباده"],["الملك","المالك المتصرف"],["القدوس","المنزه عن كل نقص"],["السلام","السالم من كل نقص"],["المؤمن","الذي يؤمّن عباده"],["المهيمن","الرقيب الحافظ"],["العزيز","الغالب الذي لا يُغلب"],["الجبار","العلي القاهر"],["المتكبر","المتعالي عن صفات الخلق"],["الخالق","الذي أوجد الخلق"],["البارئ","الذي خلق الخلق"],["المصور","الذي صوّر المخلوقات"],["الغفار","كثير المغفرة"],["الوهاب","كثير العطاء"],["الرزاق","الذي يرزق خلقه"],["الفتاح","الذي يفتح أبواب الرحمة"],["العليم","المحيط بكل شيء علماً"],["السميع","الذي يسمع كل شيء"],["البصير","الذي يرى كل شيء"]];
const SEERAH=[["مولد النبي ﷺ","وُلد محمد بن عبد الله ﷺ في مكة عام الفيل."],["بداية الوحي","نزل الوحي عليه ﷺ في غار حراء، وكانت أول الآيات من سورة العلق."],["الدعوة في مكة","دعا النبي ﷺ إلى توحيد الله وصبر على أذى المشركين."],["الهجرة إلى المدينة","هاجر ﷺ إلى المدينة، وبدأ بناء مجتمع المسلمين."],["بناء المسجد والمؤاخاة","بنى المسجد النبوي وآخى بين المهاجرين والأنصار."],["فتح مكة","دخل النبي ﷺ مكة، وعفا عن كثير ممن آذوه."],["حجة الوداع","أدى النبي ﷺ حجة الوداع وأوصى بالتمسك بكتاب الله وحسن معاملة الناس."]];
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
async function initNames(){const box=$("#namesList");if(!box)return;box.textContent="جارٍ تحميل أسماء الله الحسنى…";try{let data=JSON.parse(localStorage.getItem("mounsi_names99")||"null");if(!data){const r=await fetch("https://api.aladhan.com/v1/asmaAlHusna");const j=await r.json();if(j.code!==200)throw Error("API");data=j.data;localStorage.setItem("mounsi_names99",JSON.stringify(data))}box.innerHTML=data.map((x,i)=>"<div class=card><b>"+(x.number||i+1)+". "+esc(x.name||"")+"</b></div>").join("")}catch(e){box.textContent="تعذر تحميل الأسماء حالياً. حاول الاتصال بالإنترنت."}}
function showQuiz(){const q=QUIZ[(S.quizIndex||0)%QUIZ.length];$("#quizBox").innerHTML="<b>"+q.q+"</b>"+q.o.map((x,i)=>"<button class=btn data-quiz='"+i+"' style='display:block;width:100%;margin-top:8px'>"+x+"</button>").join("")+"<p id=quizAnswer class=m></p>"}
function initDaily(){if(S.dailyDate!==new Date().toDateString()){S.dailyDate=new Date().toDateString();S.daily={};save()}const tasks=["أذكار الصباح","أذكار المساء","ورد القرآن","الصلاة في وقتها","دعاء اليوم","عمل خير"];$("#dailyList").innerHTML=tasks.map((x,i)=>"<label><input type=checkbox data-daily='"+i+"' "+(S.daily?.[i]?"checked":"")+"> "+x+"</label>").join("");updateDaily()}
async function initMushaf(){const page=S.mushafPage||1,last=$("#lastRead");if(last)last.textContent="الصفحة "+page+" · الجزء "+(S.mushafJuz||1);$("#mushafJuz").value=S.mushafJuz||1;loadMushafPage(page)}
async function loadMushafPage(page){page=Math.max(1,Math.min(604,Number(page)||1));const box=$("#quranText"),status=$("#quranStatus"),meta=$("#mushafMeta");if(!box)return;box.innerHTML="<p class=m>جارٍ تحميل صفحة المصحف…</p>";try{let data=JSON.parse(localStorage.getItem("mounsi_mushaf_page_"+page)||"null");if(!data){const r=await fetch("https://api.alquran.cloud/v1/page/"+page+"/quran-uthmani"),j=await r.json();if(j.code!==200)throw Error("API");data=j.data;try{localStorage.setItem("mounsi_mushaf_page_"+page,JSON.stringify(data))}catch(e){}}const ayahs=data.ayahs||[];if(!ayahs.length)throw Error("empty");const juz=ayahs[0].juz||1;S.mushafPage=page;S.mushafJuz=juz;save();$("#mushafPage").value=page;$("#mushafJuz").value=juz;meta.textContent="الصفحة "+page+" من 604 · الجزء "+juz+" · "+ayahs[0].surah.name+" – "+ayahs[ayahs.length-1].surah.name;box.innerHTML=ayahs.map(a=>"<span class=mushaf-ayah>"+esc(a.text)+" <small>﴿"+a.numberInSurah+"﴾</small></span>").join(" ");status.textContent="تم عرض الصفحة وحفظها محلياً إن توفرت مساحة."}catch(e){box.textContent="تعذر تحميل الصفحة. تحقق من اتصال الإنترنت."}}
function initQuran(){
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
 box.innerHTML="<h3>"+esc(data.name)+"</h3><audio controls preload=none style='width:100%' src='https://cdn.islamic.network/quran/audio-surah/64/ar.alafasy/"+n+".mp3'></audio>"+data.ayahs.map(a=>"<div class=card><p class=tx style='line-height:2.2'>"+esc(a.text)+" <small>﴿"+a.numberInSurah+"﴾</small></p><button class=btn data-tafsir='"+a.number+"'>التفسير الميسر</button><div id='tafsir-"+a.number+"' class=m></div><button class=btn data-saveayah='"+a.numberInSurah+"'>حفظ موضع القراءة هنا</button></div>").join("");
 status.textContent="السورة متاحة؛ اضغط حفظ السورة للاحتفاظ بها دون إنترنت.";
}
async function searchQuran(){const q=$("#quranSearch").value.trim(),out=$("#quranResults");if(!q)return;out.textContent="جارٍ البحث…";try{const r=await fetch("https://api.alquran.cloud/v1/search/"+encodeURIComponent(q)+"/all/quran-uthmani"),j=await r.json();if(j.code!==200)throw Error("API");out.innerHTML=j.data.matches.slice(0,30).map(a=>"<div class=card><p class=tx>"+esc(a.text)+"</p><p class=m>سورة "+esc(a.surah.name)+" · الآية "+a.numberInSurah+"</p></div>").join("")||"لا توجد نتائج."}catch(e){out.textContent="تعذر البحث حالياً."}}
async function showTafsir(n){const box=$("#tafsir-"+n);if(!box)return;box.textContent="جارٍ تحميل التفسير الميسر…";try{const r=await fetch("https://api.alquran.cloud/v1/ayah/"+n+"/ar.muyassar"),j=await r.json();if(j.code!==200)throw Error("API");box.textContent=j.data.text}catch(e){box.textContent="تعذر جلب التفسير من المصدر حالياً."}}
function updateNextPrayer(){const box=$("#nextPrayer");if(!box||!PT)return;const d=new Date(),cur=d.getHours()*60+d.getMinutes();let next=PN.filter(x=>x[0]!=="Sunrise").map(x=>({k:x[0],n:x[1],m:mins(PT[x[0]])})).find(x=>x.m>cur);if(!next)next={k:"Fajr",n:"الفجر",m:mins(PT.Fajr)};const remain=(next.m-cur+1440)%1440;box.innerHTML="<b>الصلاة القادمة: "+next.n+"</b><p class=m>"+locLabel()+" · "+hm(PT[next.k])+" · متبقي تقريباً "+Math.floor(remain/60)+" س و"+remain%60+" د</p>"}
const QIBLA_COORDS={"Casablanca":[33.5731,-7.5898],"Rabat":[34.0209,-6.8416],"Fes":[34.0181,-5.0078],"Marrakech":[31.6295,-7.9811],"Tangier":[35.7595,-5.834],"Agadir":[30.4278,-9.5981],"Meknes":[33.8935,-5.5473],"Oujda":[34.6814,-1.9086],"Tetouan":[35.5889,-5.3626],"Kenitra":[34.261,-6.5802],"Sale":[34.0531,-6.7985],"Settat":[33.001,-7.6166],"Guelmim":[28.987,-10.0574],"Tan-Tan":[28.438,-11.1032],"Laayoune":[27.1536,-13.2033],"Dakhla":[23.6848,-15.957],"Makkah":[21.3891,39.8579],"Algiers":[36.7538,3.0588],"Tunis":[36.8065,10.1815],"Cairo":[30.0444,31.2357],"Paris":[48.8566,2.3522],"Istanbul":[41.0082,28.9784],"Madrid":[40.4168,-3.7038],"Brussels":[50.8503,4.3517],"Dubai":[25.2048,55.2708],"Amman":[31.9539,35.9106],"Riyadh":[24.7136,46.6753]};
function startQibla(){const out=$("#qiblaResult"),comp=$("#compass"),idx=Number($("#qiblaCity")?.value??S.pc),city=CI[idx],coords=city&&QIBLA_COORDS[city[1]];if(!coords){out.textContent="اختَر مدينة مدعومة من القائمة. لا يتم استخدام GPS.";return}S.qiblaCity=idx;save();const [lat,lon]=coords,rad=Math.PI/180,dLon=(39.8262-lon)*rad,la1=lat*rad,la2=21.4225*rad,y=Math.sin(dLon),x=Math.cos(la1)*Math.tan(la2)-Math.sin(la1)*Math.cos(dLon),bearing=(Math.atan2(y,x)/rad+360)%360;out.textContent="اتجاه القبلة من الشمال: "+bearing.toFixed(1)+"° · "+city[0];const orient=e=>{const heading=typeof e.webkitCompassHeading==="number"?e.webkitCompassHeading:(typeof e.alpha==="number"?(360-e.alpha):null);if(heading===null)return;comp.style.transform="rotate("+((bearing-heading+360)%360)+"deg)";comp.style.transition="transform .15s"};if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==="function"){DeviceOrientationEvent.requestPermission().then(p=>{if(p==="granted")window.addEventListener("deviceorientation",orient,true);else out.textContent+=" · لم تسمح بإذن البوصلة"}).catch(()=>{out.textContent+=" · تعذر تشغيل حساس البوصلة"})}else window.addEventListener("deviceorientation",orient,true)}
function updateDaily(){const p=$("#dailyProgress");if(p)p.textContent=Object.values(S.daily||{}).filter(Boolean).length+" / 6 أعمال مكتملة اليوم"}

function route(){const h=location.hash.slice(1)||'home',[v,p]=h.split('/');S.last=h;save();document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+v));M.innerHTML=(V[v]||V.home)(p);scrollTo(0,0);if(v=='prayer')showPT();initFeatureViews(v)}
document.addEventListener('click',e=>{const t=S.ts;
if(e.target.id=='pxg'){S.px={c:$('#pxc').value.trim(),k:$('#pxk').value.trim()};save();showPT().then(schedAdhan);return}
if(e.target.id=='tb'){t.n++;if(t.v&&navigator.vibrate)navigator.vibrate(t.n%t.t==0?[100,50,100]:25);e.target.textContent=t.n;$('#tp').textContent=t.n>=t.t?'اكتمل الهدف ✓':'الهدف: '+t.t;save();return}
if(e.target.id=='tr'){t.n=0;$('#tb').textContent=0;$('#tp').textContent='الهدف: '+t.t;save();return}
const b=e.target.closest('[data-a]');if(!b)return;const c=b.closest('.card'),it=c&&A.find(x=>x.id==c.dataset.id),a=b.dataset.a;
if(a=='f'){const i=S.fav.indexOf(it.id);i<0?S.fav.push(it.id):S.fav.splice(i,1);save();b.textContent=i<0?'♥ في المفضلة':'♡ أضف للمفضلة';if(location.hash=='#fav')route()}
else if(a=='c')copy(txt(it)).then(()=>toast('تم النسخ'),()=>toast('تعذّر النسخ'));
else if(a=='s')navigator.share?navigator.share({title:'مُؤنسي',text:txt(it)}).catch(()=>{}):copy(txt(it)).then(()=>toast('تم النسخ (المشاركة غير مدعومة)'),()=>{});
else if(a=='k'){let n=+b.dataset.n+1;if(n>it.n)n=0;b.dataset.n=n;b.textContent=`عدّ ${n}/${it.n}`}
else if(a=='go')location.hash=b.dataset.v;
else if(a=='chip'){S.f[b.dataset.ty]=b.dataset.c;save();route()}});
document.addEventListener('input',e=>{const i=e.target.id;
if(i=='q'){const q=nz(e.target.value.trim());$('#res').innerHTML=q?(A.filter(x=>nz([x.t,x.c,x.s,x.r,x.x].join(' ')).includes(q)).slice(0,60).map(card).join('')||'<p class=m>لا نتائج</p>'):''}
if(i=='fs'){S.fs=+e.target.value;theme();save()}});
document.addEventListener('change',e=>{const t=S.ts,i=e.target.id,v=e.target;
if(i=='tz'){t.z=+v.value;t.n=0;$('#tb').textContent=0}
if(i=='tt'){t.t=Math.max(1,+v.value||33);$('#tp').textContent='الهدف: '+t.t}
if(i=='tv')t.v=v.checked?1:0;
if(i=='dk'){S.dark=v.checked?1:0;theme()}
if(i=='rn'){S.rem.on=v.checked?1:0;if(v.checked&&window.Notification)Notification.requestPermission()}
if(i=='pc'){S.pc=v.value==='x'?'x':+v.value;$('#px').style.display=S.pc==='x'?'block':'none';save();showPT().then(schedAdhan)}
if(i=='pn'){S.pn=v.checked?1:0;setTimeout(schedAdhan,300);if(v.checked&&window.Notification)Notification.requestPermission()}
if(v.dataset.prayer){S.prayerEnabled=S.prayerEnabled||{};S.prayerEnabled[v.dataset.prayer]=v.checked?1:0;save();setTimeout(schedAdhan,250)}

if(i=='rm')S.rem.m=v.value;if(i=='re')S.rem.e=v.value;save()});
document.addEventListener("click",e=>{
 const id=e.target.id;
 if(id==="qiblaStart"){startQibla();return}
 if(id==="loadPage"){loadMushafPage($("#mushafPage").value);return}
 if(id==="prevPage"){loadMushafPage(Math.max(1,(S.mushafPage||1)-1));return}
 if(id==="nextPage"){loadMushafPage(Math.min(604,(S.mushafPage||1)+1));return}
 if(id==="resumeMushaf"){loadMushafPage(S.mushafPage||1);return}
 if(id==="nextQuiz"){S.quizIndex=((S.quizIndex||0)+1)%QUIZ.length;save();showQuiz();return}
 if(id==="calcZakat"){const amount=Number($("#zakatAmount").value||0);$("#zakatResult").textContent=$("#zakatEligible").checked&&amount>0?"الزكاة التقديرية: "+(amount*.025).toFixed(2)+" درهم":"تأكد من تحقق النصاب والحول قبل اعتماد الحساب.";return}
 if(e.target.dataset.tafsir){showTafsir(e.target.dataset.tafsir);return}
 if(e.target.dataset.saveayah){S.quranLast={surah:+($("#surah").value||S.quranLast?.surah||1),ayah:+e.target.dataset.saveayah};save();toast("تم حفظ موضع القراءة");return}
 if(e.target.dataset.quiz!==undefined){const q=QUIZ[(S.quizIndex||0)%QUIZ.length],ok=+e.target.dataset.quiz===q.a;$("#quizAnswer").textContent=ok?"إجابة صحيحة ✓":"ليست الإجابة الصحيحة؛ حاول مراجعة المعلومة.";M.querySelectorAll("[data-quiz]").forEach(b=>b.disabled=true);return}
});
document.addEventListener("change",e=>{
 if(e.target.dataset.daily!==undefined){S.daily=S.daily||{};S.daily[e.target.dataset.daily]=e.target.checked?1:0;save();updateDaily()}
 if(e.target.id==="fastReminder"){S.fastReminder=e.target.checked?1:0;save();if(HAS())schedAdhan();toast(e.target.checked?"تم تفعيل تذكير الاثنين والخميس":"تم إيقاف تذكير الصيام")}
});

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
if(!S.pn&&!S.fastReminder){try{await NP('cancelAll')}catch(e){}return}
if(S.pn&&!loc())return;
try{const L=LN();if(L){const p=await L.requestPermissions();if(p.display!='granted'){toast('فعّل إذن الإشعارات للتطبيق');return}}
const now=Date.now(),list=[];let id=1;
if(S.pn){for(const off of [0,1]){const cal=await getCal(off);if(!cal)continue;const t0=new Date(),y=t0.getFullYear(),m=t0.getMonth()+off;
cal.forEach((t,di)=>PN.forEach(([k,n])=>{if(k=='Sunrise'||!t[k]||!(S.prayerEnabled?.[k]??true))return;const[h,mi]=hm(t[k]).split(':').map(Number),at=new Date(y,m,di+1,h,mi,0).getTime();if(at>now)list.push({id:id++,at,name:n,type:'notify'})}))}}
if(S.fastReminder){const d=new Date();for(let off=0;off<14;off++){const day=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off);if(day.getDay()===1||day.getDay()===4){day.setHours(8,0,0,0);if(day.getTime()>now)list.push({id:id++,at:day.getTime(),name:day.getDay()===1?'تذكير بصيام يوم الاثنين':'تذكير بصيام يوم الخميس',type:'notify'})}}}
if(!list.length){try{await NP('cancelAll')}catch(e){}toast('لا توجد تنبيهات مختارة');return}
await TO(NP('schedule',{items:list}),10000);
toast('تمت جدولة '+list.length+' إشعاراً');
}catch(e){toast('تعذّرت جدولة إشعارات الصلاة: '+(e&&e.message||e))}}
let PT=null,PD='';
async function refreshPT(){PT=await today();PD=new Date().toDateString();updateNextPrayer()}
async function showPT(){const e=$('#pt');if(!e)return;if(!loc()){e.innerHTML='<p class=m>اختر مدينتك لعرض المواقيت.</p>';return}
e.innerHTML='<p class=m>جارٍ التحميل…</p>';const t=await today();if(!$('#pt'))return;PT=t||PT;
if(!t){e.innerHTML='<p class=m>تعذّر تحميل المواقيت. اتصل بالإنترنت مرة واحدة ثم أعد المحاولة، وتأكد من اسم المدينة.</p>';return}
const d=new Date(),n=d.getHours()*60+d.getMinutes(),nx=PN.find(p=>p[0]!='Sunrise'&&mins(t[p[0]])>n);
e.innerHTML=`<p class=m>${locLabel()} · اليوم</p>`+PN.map(p=>`<div class="row${nx&&nx[0]==p[0]?' nx':''}"><b>${p[1]}</b><span>${hm(t[p[0]])}</span></div>`).join('')+`<p class=m>${nx?'الصلاة القادمة: '+nx[1]:'انتهت صلوات اليوم، القادمة: الفجر'}</p>`;updateNextPrayer()}
setInterval(()=>{const d=new Date();if(PD!=d.toDateString())refreshPT();if(LN()||!S.pn||!PT)return;const cur=d.toTimeString().slice(0,5);PN.forEach(([k,n])=>{const key=d.toDateString()+k;if(k!='Sunrise'&&(S.prayerEnabled?.[k]??true)&&PT[k]&&hm(PT[k])==cur&&S.pl!=key){S.pl=key;save();notify('حان وقت صلاة '+n)}})},20000);
theme();addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js',{scope:'/'}));

refreshPT().then(()=>{updateNextPrayer();schedAdhan()});

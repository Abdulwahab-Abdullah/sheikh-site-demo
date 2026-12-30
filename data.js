// بيانات مشتركة بين الموقع التجريبي وصفحة الإدارة. تُحفظ التعديلات في متصفح الزائر فقط.
const S='https://www.al-badr.net';
const DB_KEY='albadr-demo-v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TIMES={fajr:{ar:'بعد صلاة الفجر',en:'After Fajr',id:'Setelah Subuh'},asr:{ar:'بعد صلاة العصر',en:'After Asr',id:'Setelah Asar'},maghrib:{ar:'بعد صلاة المغرب',en:'After Maghrib',id:'Setelah Magrib'},isha:{ar:'بعد صلاة العشاء',en:'After Isha',id:'Setelah Isya'}};
const DAYS={ar:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],id:['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu']};
const PLACE={'المسجد النبوي':{en:'The Prophet’s Mosque',id:'Masjid Nabawi'}};
const riyadhDay=()=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'Asia/Riyadh'}).format(new Date()));
const SERIES=[['التعليق على شرح كتاب التوحيد من تقريرات سماحة الشيخ محمد بن إبراهيم',25,'/sub/481'],['شرح تفسير السعدي',491,'/sub/456'],['شرح الإبانة الصغرى لابن بطَّة رحمه الله',5,'/sub/482'],['التعليق على التنبيهات السنية على العقيدة الواسطية',130,'/sub/468'],['شرح مطلع البدرين فيمن يؤتى أجره مرتين',2,'/sub/479'],['شرح رسالة سؤال وجواب في أهم المهمات',8,'/sub/478'],['شرح الأدب المفرد',162,'/sub/33'],['شرح كتاب الداء والدواء لابن القيم',83,'/sub/376'],['فقه الأدعية والأذكار',70,'/sub/446'],['شرح الوابل الصيب لابن القيم',51,'/sub/371'],['شرح الكلم الطيب',48,'/sub/64'],['شرح مختصر صحيح مسلم للمنذري',439,'/sub/419'],['شرح تطريز رياض الصالحين',404,'/sub/431'],['شرح رياض الصالحين',296,'/sub/337'],['شرح كتاب الشريعة للآجري',140,'/sub/341'],['تعليق على فتح المجيد شرح كتاب التوحيد',110,'/sub/323'],['تعليق على معارج القبول للشيخ حافظ الحكمي',280,'/sub/362'],['شرح منهج السالكين',56,'/sub/444'],['شرح كتاب الفصول في سيرة الرسول لابن كثير',50,'/sub/241'],['شرح شمائل النبي صلى الله عليه وسلم',45,'/sub/190']];
function seed(){const it=(type,t,url,x={})=>({id:type+url,type,t:{ar:t},url,status:'pub',...x});return{
 items:[...SERIES.slice(0,6).map(x=>it('lesson',x[0],x[2],{n:x[1]})),
  ...[['الابتلاء بالخير والشر','Kz0Q5vmJBFSX'],['دعوى الجاهلية','kxnMzDyQ9rh3'],['تربية الأولاد','A0bUrcatEz6I'],['صلة الأرحام','SZDxqaGYkhzA'],['إن الله جميل يحب الجمال','CIL8NVQ0rxmy']].map(x=>it('sermon',x[0],'/detail/'+x[1])),
  ...[['غيثان',9593],['تعلم علم الكلام',8270],['التعيير بالذنب',7750],['إكرام ضيوف الرحمن',7507],['التعامل مع المؤمنين والعصاة منهم',7360],['همة ابن تيمية في العلم',7083],['تعظيم المناهي والسلامة منها',6988],['فهم القرآن',6892]].map(x=>it('article',x[0],'/muqolat/'+x[1])),
  ...[['عشر وصايا وتوجيهات في الشدائد والملمات',210],['التلبية معان وهدايات',209],['أخيتي الصابرة',208],['عشر صفات للحج المبرور',207],['شرح تفسير الفاتحة',205]].map(x=>it('book',x[0],'/ebook/'+x[1]))],
 week:[{id:'w1',t:'تفسير السعدي',time:'fajr',days:[0,1,2,3,4,5],place:'المسجد النبوي'},{id:'w2',t:'شرح كتاب التوحيد من تقريرات سماحة الشيخ محمد بن إبراهيم',time:'maghrib',days:[0,1,2,3,4],place:'المسجد النبوي'}],
 msgs:[{id:'m1',from:'زائر (رسالة تجريبية)',body:'هذا مثال لرسالة تصل من صفحة «بريد الموقع».',read:false},{id:'m2',from:'زائر (رسالة تجريبية)',body:'هذا مثال لرسالة سبقت قراءتها.',read:true}]}}
function loadDB(){try{const d=JSON.parse(localStorage.getItem(DB_KEY));if(d&&Array.isArray(d.items)&&Array.isArray(d.week)&&Array.isArray(d.msgs))return d}catch(e){}return seed()}
function saveDB(d){localStorage.setItem(DB_KEY,JSON.stringify(d))}
// علامة الموقع: كتاب مفتوح داخل نجمة ثمانية
const mark=c=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true"><path fill="${c}" fill-rule="evenodd" d="M32 1 41.1 10H54V22.9L63 32 54 41.1V54H41.1L32 63 22.9 54H10V41.1L1 32 10 22.9V10H22.9ZM30.300 24C26 20.500 20 20 15.500 21.500V41.500C20 40 26 40.500 30.300 44ZM33.700 24C38 20.500 44 20 48.500 21.500V41.500C44 40 38 40.500 33.700 44Z"/></svg>`;

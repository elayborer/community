import './style.css';
import './extra.css';
import './v2.css';
import { initializeApp } from 'firebase/app';
import { Capacitor } from '@capacitor/core';
import { getAuth, connectAuthEmulator, GoogleAuthProvider, signInWithCredential, signInWithPopup, signInWithRedirect, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged, signOut, deleteUser } from 'firebase/auth';
import { initializeFirestore, connectFirestoreEmulator, persistentLocalCache, collection, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc, onSnapshot, query, getDocs, orderBy, limit, limitToLast, serverTimestamp, arrayUnion, arrayRemove, increment, getCountFromServer } from 'firebase/firestore';
import { firebaseConfig } from './firebase-config.js';
import { LEGAL } from './legal.js';

const NATIVE = Capacitor.isNativePlatform();
const SITE = NATIVE ? 'https://community-tlv.web.app' : location.origin;
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = initializeFirestore(app, { localCache: persistentLocalCache() });
if (import.meta.env.VITE_EMULATORS) { connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); connectFirestoreEmulator(db, '127.0.0.1', 8080); }

{
const CATCOL={sport:'#FF6B3D',fit:'#8B6CF0',read:'#3D7BE0',food:'#F28C28',sale:'#E5487D',music:'#00A6C0',work:'#D49A00',out:'#C2416B',vol:'#2EAF6B',deliv:'#E5484D',study:'#5B5BD6',party:'#B04FE0',talk:'#7A6CF0',jobs:'#A0643C',startup:'#E5484D'};
const ico=(k,cls='ic')=>`<img class="${cls}" src="/cat/${CATCOL[k]?k:'vol'}.webp" alt="" draggable="false">`;
const CATS=[['sport','ספורט'],['fit','כושר וסטודיו'],['read','תרבות וקריאה'],['talk','מפגשי שיח'],['study','לימודים'],['jobs','דרושים'],['startup','פיתוח ויזמות'],['food','אוכל'],['deliv','משלוחים'],['sale','יד 2 ומכירות'],['music','מוזיקה'],['work','סדנאות'],['out','יציאות'],['party','מסיבות'],['vol','התנדבות']].map(c=>[c[0],c[1],ico(c[0])]);
const C=Object.fromEntries(CATS.map(c=>[c[0],{n:c[1],e:c[2]}]));
const HOODS=['פלורנטין','לב העיר','הצפון הישן','נווה צדק','יפו','רמת אביב','שרונה','כרם התימנים','הנמל'];
const AREAS=[['צפון',['רמת אביב','הצפון הישן']],['מרכז',['לב העיר','שרונה','כרם התימנים','הנמל']],['דרום',['פלורנטין','נווה צדק']],['יפו',['יפו']]];
const DAYS=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
const SLOTS=['בוקר','צהריים','ערב'];
const COLS=['#FF6B3D','#00A6C0','#8B6CF0','#F28C28','#3D7BE0','#E5487D'];
const CATDESC={sport:'מחפשים עוד שחקנים לכדורעף, כדורגל או טניס? פה מוצאים שותפים למשחק.',fit:'יוגה, פילאטיס ואימונים בקבוצה, בגינה, על הגג או בסטודיו ליד הבית.',read:'מועדוני קריאה, הרצאות והצגות. כי תרבות שווה יותר כשחווים אותה ביחד.',talk:'מעגלי שיחה ודיונים פתוחים על מה שמעניין אותנו, בלי שיפוטיות.',study:'קבוצות למידה, תרגול שפות ולמידה משותפת לקראת מבחנים.',jobs:'דרושים עובדים לעבודה. עסקים בעיר מוצאים כאן עובדים מהשכונה.',startup:'שותפים לרעיון, נטוורקינג וחברות סטארטאפ. מוצאים עם מי לבנות את הדבר הבא.',food:'שוב מסעדה רגילה? הפעם בסטייל אחר: ארוחה או ערב בישול בסלון של מישהו מהעיר.',deliv:'נוסעים למקום מסוים ויכולים להביא משהו? או צריכים שיביאו לכם? מתאמים כאן.',sale:'מכירות בדירה, החלפת בגדים ורהיטים. מה שכבר לא צריך אצלך, מישהו בשכונה מחפש.',music:'מנגן/ת כל היום בבית ומחפש/ת אנשים לג׳מג׳ומים? בוא/י להצטרף ללהקה.',work:'קרמיקה, ציור, צילום ובישול. לומדים משהו חדש עם עוד אנשים.',out:'בר, הופעה או סתם בירה בשקיעה. מוצאים חברה ליציאה.',party:'מסיבות גג, מסיבות בית ומסיבות חוף. כי תל אביב לא הולכת לישון מוקדם.',vol:'ניקיון חופים, חלוקת מזון ועזרה לשכנים. עושים טוב ביחד.'};
const CATHOST={sport:'חסרים לך שחקנים? פתח/י משחק קבוע, והקבוצה תתמלא.',fit:'מאמן/ת? פתח/י שיעור קבוע ובנה/י קהילה של מתאמנים מהשכונה.',read:'בחר/י ספר, קבע/י ערב, ותן/י לאחרים להצטרף לשיחה.',talk:'יש נושא שבוער בך? פתח/י מעגל שיח והזמן/י את העיר לדבר עליו.',study:'מתקשה ללמוד לתואר או לקורס? מצא/י שותפים, וביחד תלמדו.',jobs:'יש לך עסק? פרסם/י משרה ומצא/י עובדים שגרים קרוב.',startup:'יש לך רעיון? פתח/י מפגש יזמים ומצא/י שותפים לדרך.',food:'אוהב/ת לבשל? ארח/י ערב אוכל, בחינם או בתשלום.',deliv:'נוסע/ת ממילא? פרסם/י, ועזור/י לשכנים להעביר דברים בדרך.',sale:'הארון מלא? פתח/י מכירה בדירה ותן/י לבגדים חיים חדשים.',music:'מנגן/ת? פתח/י ג׳אם קבוע ומצא/י את הלהקה הבאה שלך.',work:'יודע/ת לעשות משהו טוב? העבר/י סדנה ולמד/י אחרים.',out:'יוצא/ת הערב? פרסם/י, ומי שמתחבר לוייב יצטרף.',party:'מארגן/ת מסיבה? פרסם/י אותה ותמלא/י את הרחבה.',vol:'רוצה לעשות טוב? פתח/י יוזמת התנדבות, ואנשים יצטרפו.'};
const CATPH={talk:'books',jobs:'sky',startup:'gallery',party:'party',deliv:'loft',study:'books',sport:'spike',fit:'yogahome',read:'books',food:'pizza',sale:'clothes',music:'band',work:'paint',out:'party',vol:'volunteer'};
const BRING={talk:['סקרנות','דעה משלך'],jobs:['קורות חיים','שאלות על המשרה'],startup:['לפטופ','הרעיון שלך','כרטיסי ביקור'],party:['מצב רוח טוב','משהו לשתות','תעודה מזהה'],study:['מחברת או לפטופ','חומר הלימוד','מטען'],deliv:['כתובת מדויקת (בצ׳אט)','שקית או ארגז','ביט או מזומן'],sport:['מים','כובע','בגד ים'],fit:['מזרן או מגבת','מים','בגדים נוחים'],read:['את הספר','סקרנות'],sale:['שקית','מזומן או ביט'],food:['מנה אחת','משהו לשתות'],music:['כלי נגינה','קול'],work:['בגדים שלא חבל עליהם'],out:['מצב רוח טוב'],vol:['כובע','קרם הגנה','בקבוק מים']};
const REASONS=['תוכן פוגעני או לא הולם','ספאם או פרסומת','מפגש מסוכן','התחזות','אחר'];

const S={ready:false,user:null,me:null,scr:'welcome',step:0,events:[],evMap:{},cat:null,hoodF:null,ev:null,from:'home',pub:null,toast:'',msgs:[],members:[],stats:{people:null},confirm:null,rep:false,authMode:'up',err:'',busy:false,after:null,admin:{reports:[]},legal:null};
const blankMe=()=>({name:'',cats:[],hoods:[],cost:'any',avail:[],radius:15,age:'',photo:'',saved:[],blocked:[]});
const blk=()=>(S.me&&S.me.blocked)||[];
let unsubEvents=null,unsubMsgs=null;

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>typeof u==='string'&&/^(data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+|https:\/\/[^'"()\s\\]+|\/photos\/[a-z0-9-]+\.webp)$/.test(u)?u:'';
const $=id=>document.getElementById(id);
const isAdmin=()=>!!(S.user&&S.adminOk);
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pday=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const diffDays=s=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((pday(s)-t)/864e5)};
const dateLbl=s=>{const n=diffDays(s);if(n===0)return'היום';if(n===1)return'מחר';const d=pday(s);return n>1&&n<7?'יום '+DAYS[d.getDay()]:d.getDate()+'.'+(d.getMonth()+1)};
const when=e=>e.kind==='rec'?'כל '+(e.rec||[]).map(d=>DAYS[d]).join(' ו')+' · '+e.time:dateLbl(e.date)+' · '+e.time;
const tmOf=e=>{const h=+String(e.time).slice(0,2);if(h<12)return'morn';const ds=e.kind==='rec'?e.rec:[pday(e.date).getDay()];return ds.some(d=>d>=5)?'wknd':'eve'};
const live=e=>e.kind==='rec'||(e.date&&diffDays(e.date)>=0);
const thisWeek=e=>e.kind==='rec'||(e.date&&diffDays(e.date)>=0&&diffDays(e.date)<7);
const price=e=>e.cat==='jobs'?(e.price?e.price+' ₪ לשעה':'שכר בתיאום'):e.price?e.price+' ₪':'חינם';
const evPhoto=e=>safeUrl(e.ph)||'/photos/'+(CATPH[e.cat]||'sky')+'.webp';
const initial=n=>esc((String(n||'?').trim()[0])||'?');
const colorOf=s=>COLS[[...String(s||'')].reduce((a,c)=>a+c.charCodeAt(0),0)%COLS.length];
const avatar=(name,photo,cls='')=>{const u=safeUrl(photo);return u?`<i class="${cls}" style="background-image:url('${u}');background-size:cover;background-position:center"></i>`:`<i class="${cls}" style="background:${colorOf(name)}">${initial(name)}</i>`};

function score(e){const m=S.me||blankMe();let s=0;if(m.cats.includes(e.cat))s+=3;if(m.hoods.includes(e.hood))s+=2;if(myTimes().includes(tmOf(e)))s+=1;if(m.cost==='free'&&e.price&&e.cat!=='jobs')s-=3;return s}
function myTimes(){const t=new Set();((S.me&&S.me.avail)||[]).forEach(k=>{const[d,s]=k.split('-').map(Number);if(s===0)t.add('morn');if(d>=5)t.add('wknd');else if(s===2)t.add('eve')});return[...t]}
function why(e){const m=S.me;if(!m)return'';const r=[];if(m.cats.includes(e.cat))r.push('כי בחרת '+C[e.cat].n);if(m.hoods.includes(e.hood))r.push('קרוב אלייך');if(myTimes().includes(tmOf(e)))r.push('בזמן שנוח לך');return r.slice(0,2).join(' · ')}
const img=(e,cls)=>`<div class="${cls} hasph" style="background:url('${evPhoto(e)}') center/cover"><span class="ce">${C[e.cat]?.e||''}</span>`;
const avs=e=>`<span class="avs">${(e.who||[]).slice(0,4).map((w,k)=>`<i style="background:${COLS[k%6]}">${esc(w)}</i>`).join('')}</span>`;
const dst=e=>`<span class="ds"><b>${e.kind==='rec'?'קבוע':esc(dateLbl(e.date)).replace('יום ','')}</b>${esc(e.time)}</span>`;
const saved=id=>!!(S.me&&S.me.saved&&S.me.saved.includes(id));
const joined=e=>!!(S.user&&(e.members||[]).includes(S.user.uid));

const SV={pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',arrow:'<path d="M15 6l-6 6 6 6"/>'};
const si=(k,c='si')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${SV[k]}</svg>`;
const whenS=e=>e.kind==='rec'?(e.rec||[]).map(d=>DAYS[d]).join(' + ')+' · '+e.time:dateLbl(e.date)+' · '+e.time;
function card(e){const left=e.cap-e.n,hot=left>0&&left<=3,sv=saved(e.id),w=why(e);
 return `<div class="xc" role="button" tabindex="0" data-a="open" data-id="${esc(e.id)}"><div class="xph" style="background-image:url('${evPhoto(e)}')"><span class="xpr">${price(e)}</span>${hot?'<span class="xhot">מתמלא מהר</span>':''}<button class="xhv ${sv?'on':''}" data-a="save" data-id="${esc(e.id)}" aria-label="שמירה">${si('heart')}</button><span class="xdt">${si('clock')}${esc(whenS(e))}</span></div>
 <div class="xb"><div class="xt">${esc(e.t)}</div><div class="xm">${si('pin')}<span>${esc(e.hood)}</span><i></i><span>${C[e.cat]?.n||''}</span><i></i><span>${esc(e.lvl)}</span></div>${w?`<div class="xw">${w}</div>`:''}
 <div class="xf">${e.hostName?`<span class="xhost">${avatar(e.hostName,e.hostPhoto,'xa')}${esc(e.hostName)}</span>`:''}${avs(e)}<span class="xn">${e.n}/${e.cap}</span><span class="xl ${hot||left<=0?'low':''}">${left<=0?'מלא':hot?'נשארו '+left:'יש מקום'}</span></div></div></div>`}
function row(e){const left=e.cap-e.n;return `<button class="row" data-a="open" data-id="${esc(e.id)}">${img(e,'img')}</div><div><div class="t">${esc(e.t)}</div><div class="m">${esc(when(e))} · ${esc(e.hood)}</div><div class="m">${price(e)} · ${left>0?'נשארו '+left+' מקומות':'מלא'}${e.host===S.user?.uid?' · <b style="color:var(--sea)">המפגש שלך</b>':''}</div></div></button>`}
const topBar=back=>back?`<div class="top"><button class="back" data-a="${back}" aria-label="חזרה">→</button></div>`:'';
const HDR=new Set(['home','cat','ev','mine','profile','admin','legal','blocked']);
function header(){const acc=S.user?`<button class="avb" data-a="profile" aria-label="הפרופיל שלי">${avatar(S.me?.name,S.me?.photo,'av')}</button>`:`<button class="xgh hlogin" data-a="login">כניסה</button>`;
 const links=`${S.user?`<button class="xgh" data-a="mine">המפגשים שלי</button>`:`<button class="xlt" data-a="start">הרשמה</button>`}<button class="xgh" data-a="about">ספרו לנו על עצמכם</button>`;
 const hood=S.me?.hoods?.[0];
 return `<header class="xh"><div class="xin"><button class="xlogo" data-a="home" aria-label="community, לדף הבית"><span class="xic">${ICONB}</span><span><span class="hwm">communi<i>ty</i></span><small>מצטרפים, נפגשים, מתחברים.</small></span></button>
 <button class="xloc" ${hood?`data-a="hood" data-v="${esc(hood)}"`:'data-a="about"'}>${si('pin')}<b>${esc(hood||'תל אביב')}</b>${hood?'<small>· תל אביב</small>':''}</button>
 <label class="xs">${si('search')}<input id="xq" type="search" placeholder="מה בא לך לעשות? כדורעף, יוגה, מועדון קריאה…" value="${esc(S.q||'')}" autocomplete="off" enterkeyhint="search"></label>
 <nav class="xlinks">${links}</nav><div class="xend"><button class="hcta" data-a="pub">+ צרו קהילה</button>${acc}<button class="hmenu" data-a="menu" aria-label="תפריט" aria-expanded="${!!S.menu}">${S.menu?'✕':'☰'}</button></div></div>${S.menu?`<nav class="hdrop">${links}${S.user?'':'<button data-a="login">כניסה</button>'}</nav>`:''}</header>`}
const nav=on=>`<div class="nav"><button class="${on==='home'?'on':''}" data-a="home"><span class="i">⌂</span>בית</button><button class="plus" data-a="pub" aria-label="פרסום מפגש">+</button><button class="${on==='mine'?'on':''}" data-a="mine"><span class="i">💬</span>המפגשים שלי</button></div>`;
const chips=(list,sel,key)=>`<div class="chips">${list.map(([v,l])=>`<button class="chip ${sel.includes(v)?'on':''}" data-a="tog" data-k="${key}" data-v="${esc(v)}">${l}</button>`).join('')}</div>`;
const ptiles=(sel,key)=>`<div class="ptiles">${CATS.map(c=>{const on=sel.includes(c[0]);return `<button class="pt ${on?'on':''}" data-a="tog" data-k="${key}" data-v="${c[0]}" style="background-image:linear-gradient(180deg,transparent 35%,rgba(10,30,45,.82)),url('/photos/${CATPH[c[0]]}-s.webp')"><span class="ck">${on?'✓':''}</span><b>${c[2]} ${c[1]}</b></button>`}).join('')}</div>`;
const waveArt=()=>`<svg class="wart" viewBox="0 0 400 260" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><circle cx="78" cy="128" r="40" fill="#FFE15A" opacity=".22"/><circle cx="78" cy="128" r="27" fill="#FFE15A"/><path d="M-10 214 Q40 200 90 214 T190 214 T290 214 T390 214 T490 214" stroke="#fff" stroke-opacity=".28" stroke-width="3" fill="none"/><path d="M-10 236 Q40 222 90 236 T190 236 T290 236 T390 236 T490 236" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none"/><g fill="#06798C" transform="translate(34 112)"><path d="M-2 14 Q6 80 -6 150 L4 150 Q14 80 4 14Z"/><path d="M1 14 C-26 0 -48 8 -58 26 C-38 14 -20 14 1 18Z"/><path d="M1 14 C28 -2 50 6 62 26 C40 12 20 14 1 18Z"/><path d="M1 14 C-12 -16 -32 -22 -44 -16 C-24 -8 -10 0 1 16Z"/><path d="M1 14 C14 -16 34 -22 46 -14 C26 -8 12 0 1 16Z"/><circle cx="-4" cy="22" r="4"/><circle cx="5" cy="23" r="4"/></g></svg>`;
const ICONB='<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#FF6B3D"/><path d="M59.5 37.5A21 21 0 1 0 59.5 66.5" fill="none" stroke="#fff" stroke-width="16.5" stroke-linecap="round"/><circle cx="72.5" cy="63.5" r="8.6" fill="#FFD23F"/></svg>';
const LOCK=(cls='')=>`<div class="lockup ${cls}"><span class="lic">${ICONB}</span><div class="wlogo">communi<i>ty</i></div></div>`;
const GSVG='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

/* ---------- screens ---------- */
function welcome(){return `<div class="welcome"><div class="wph" style="background:url('/photos/sky.webp') center 60%/cover"></div><div class="wbody">${LOCK()}<h2>מצטרפים, נפגשים, מתחברים.</h2><p>כדורעף בחוף, מועדון קריאה, ארוחת שישי, מכירה בדירה. מוצאים מפגש בתל אביב, מצטרפים ונכנסים לצ׳אט עם החבר׳ה.</p><button class="btn" data-a="start">בואו נתחיל</button><button class="btn ghost wl2" data-a="peek">רק להציץ במפגשים</button></div></div>`}

function authV(){const up=S.authMode==='up';return `<div class="auth"><div class="authtop">${waveArt()}<button class="back" data-a="welcome" aria-label="חזרה">→</button>${LOCK()}</div><div class="authb"><h2>${up?'בואו נכיר':'שמחים שחזרת'}</h2><p class="sub">${up?'חשבון אחד לכל המפגשים, הקבוצות והצ׳אטים שלך בעיר.':'נכנסים וממשיכים מאיפה שעצרת.'}</p>
 <button class="sso g" data-a="google" ${S.busy?'disabled':''}>${GSVG}<span>המשך עם Google</span></button>
 <div class="or"><span>או עם מייל</span></div>
 <form id="emf"><input class="in" id="em" type="email" placeholder="name@gmail.com" autocomplete="email" required><input class="in" id="pw" type="password" placeholder="${up?'סיסמה (לפחות 6 תווים)':'סיסמה'}" autocomplete="${up?'new-password':'current-password'}" minlength="6" required style="margin-top:8px">${S.err?`<p class="err">${esc(S.err)}</p>`:''}<button class="btn" style="margin-top:10px" ${S.busy?'disabled':''}>${S.busy?'רגע…':up?'הרשמה':'כניסה'}</button></form>
 ${up?'':'<p class="sub" style="text-align:center;margin:10px 0 0"><b style="color:var(--sea);cursor:pointer" data-a="reset">שכחתי סיסמה</b></p>'}
 <p class="legal">בהרשמה את/ה מאשר/ת את <b data-a="legal" data-v="terms">תנאי השימוש</b> ו<b data-a="legal" data-v="privacy">מדיניות הפרטיות</b>. לא נפרסם כלום בשמך.</p><p class="sub" style="text-align:center;margin:6px 0 0">${up?'כבר יש לך חשבון?':'עוד אין לך חשבון?'} <b style="color:var(--sea);cursor:pointer" data-a="authmode">${up?'כניסה':'הרשמה'}</b></p></div></div>`}

const ONBOK=[()=>1,()=>S.draft.name.trim().length>1,()=>S.draft.cats.length,()=>S.draft.hoods.length,()=>S.draft.avail.length,()=>1];
function obHead(i,n){return `<div class="obh"><button class="back" data-a="fback" aria-label="חזרה">→</button><div class="obp">${Array.from({length:n},(_,j)=>`<i class="${j<i?'on':''}"></i>`).join('')}</div><span class="obn">${i}/${n}</span></div>`}
function onbV(){const st=S.step,m=S.draft,ok=ONBOK[st]();let body='',btn='המשך';
 if(st===1){body=`<h2>נעים להכיר!</h2><p class="sub">ככה יכירו אותך בקבוצות של המפגשים.</p>
 <label class="pfp" style="${safeUrl(m.photo)?`background-image:url('${safeUrl(m.photo)}')`:''}">${safeUrl(m.photo)?'':'<span>📷</span><small>הוספת תמונה</small>'}<input type="file" id="mph" accept="image/*" hidden></label>
 <label class="f" for="nm">שם פרטי</label><input class="in" id="nm" maxlength="30" placeholder="איך קוראים לך?" value="${esc(m.name)}" autocomplete="given-name">
 <label class="f">גיל</label><div class="seg">${['18–24','25–29','30–34','35+'].map(a=>`<button class="${m.age===a?'on':''}" data-a="age" data-v="${a}"><span dir="ltr">${a}</span></button>`).join('')}</div>
 <p class="hint">🔒 רק השם הפרטי והתמונה מוצגים לאחרים.</p>`}
 if(st===2){body=`<h2>מה עושה לך את השבוע?</h2><p class="sub">בחר/י לפחות תחום אחד. ככה נדע מה להציע לך.</p>${ptiles(m.cats,'cats')}`;btn=m.cats.length?`המשך · נבחרו ${m.cats.length}`:'בחר/י לפחות אחד'}
 if(st===3){body=`<h2>איפה את/ה בעיר?</h2><p class="sub">נציג קודם מפגשים קרובים אלייך.</p><div class="srch"><span>⌕</span><input id="hq" placeholder="חיפוש שכונה" autocomplete="off"></div>
 ${AREAS.map(([a,hs])=>`<div class="area"><b>${a}</b><div class="chips">${hs.map(h=>`<button class="chip ${m.hoods.includes(h)?'on':''}" data-a="tog" data-k="hoods" data-v="${h}" data-h="${h}">${m.hoods.includes(h)?'✓ ':''}${h}</button>`).join('')}</div></div>`).join('')}
 <label class="f">כמה רחוק מוכן/ה להגיע? <span class="rv" id="rv">${m.radius} דק׳</span></label><input type="range" id="rad" min="5" max="40" step="5" value="${m.radius}" class="rng"><div class="rl"><span>ליד הבית</span><span>כל העיר</span></div>`}
 if(st===4){body=`<h2>מתי נוח לך?</h2><p class="sub">סמן/י את החלונות שבדרך כלל פנויים. אפשר לשנות אחר כך.</p><div class="grid7"><span></span>${DAYS.map(d=>`<span class="dh">${d}</span>`).join('')}${SLOTS.map((s,si)=>`<span class="sh">${s}</span>`+DAYS.map((d,di)=>{const k=di+'-'+si,on=m.avail.includes(k);return `<button class="cell ${on?'on':''}" data-a="av" data-v="${k}" aria-label="${d} ${s}">${on?'✓':''}</button>`}).join('')).join('')}</div>
 <div class="qk"><button class="chip" data-a="avq" data-v="eve">ערבים באמצע השבוע</button><button class="chip" data-a="avq" data-v="wknd">סופ״ש</button><button class="chip" data-a="avq" data-v="clr">ניקוי</button></div>
 <label class="f">ומה לגבי מחיר?</label><div class="seg">${[['any','לא משנה'],['free','רק מפגשים בחינם']].map(([v,l])=>`<button class="${m.cost===v?'on':''}" data-a="tog" data-k="cost" data-v="${v}">${l}</button>`).join('')}</div>`;btn=S.busy?'שומר…':'סיום'}
 if(st===5){const n=S.events.filter(e=>live(e)&&score(e)>=3).length;
 return `<div class="done">${waveArt()}<div class="dn">${avatar(m.name,m.photo,'dav')}<h2>הפיד שלך מוכן, ${esc(m.name)}!</h2><p>${n?`מצאנו <b>${n}</b> מפגשים שמתאימים לך.`:'עוד מעט יהיו כאן מפגשים בשבילך. אפשר גם לפרסם ראשון/ה.'}</p>
 <div class="sum"><div><small>תחומים</small>${m.cats.map(c=>`<span>${C[c].e} ${C[c].n}</span>`).join('')}</div><div><small>אזור</small>${m.hoods.map(h=>`<span>📍 ${esc(h)}</span>`).join('')}<span>🚶 עד ${m.radius} דק׳</span></div><div><small>זמנים</small><span>🗓️ ${m.avail.length} חלונות בשבוע</span>${m.cost==='free'?'<span>💸 רק חינם</span>':''}</div></div></div></div><div class="foot"><button class="btn" data-a="fnext">לפיד שלי 🌊</button></div>`}
 return obHead(st,4)+`<div class="pad obb">${body}</div><div class="foot"><button class="btn" data-a="fnext" ${ok&&!S.busy?'':'disabled'}>${btn}</button></div>`}

const PUB=[
 ()=>['איזה סוג מפגש?','בחר/י את התחום שהכי מתאים.',ptiles([S.pub.cat],'pcat'),()=>S.pub.cat],
 ()=>['איך קוראים למפגש?','כותרת קצרה שאומרת מה עושים.',`<input class="in" id="pt" maxlength="60" placeholder="למשל: כדורעף חופים בשקיעה" value="${esc(S.pub.t)}"><label class="f">כמה מילים על זה</label><textarea class="in" id="pd" maxlength="500" placeholder="מה עושים, מה להביא, למי זה מתאים">${esc(S.pub.d)}</textarea><label class="f">תמונה (לא חובה, אבל מושך הרבה יותר)</label><label class="up" style="${safeUrl(S.pub.ph)?`background:url('${safeUrl(S.pub.ph)}') center/cover`:''}">${S.pub.ph?'':'📷 הוספת תמונה'}<input type="file" id="pph" accept="image/*" hidden></label>${S.pub.ph?'':'<p class="hint" style="margin-top:8px">בלי תמונה נשים תמונה יפה של התחום.</p>'}`,()=>S.pub.t.trim().length>=3],
 ()=>{const qd=[[0,'היום'],[1,'מחר']];const t=new Date();for(const w of [5,6]){const n=(w-t.getDay()+7)%7;if(n>1)qd.push([n,w===5?'שישי':'שבת'])}
  return ['פעם אחת או קבוע?','מפגש קבוע בונה קהילה.',chips([['once','פעם אחת'],['rec','קבוע, כל שבוע']],[S.pub.kind],'kind')+(S.pub.kind==='rec'?`<label class="f">באילו ימים?</label>`+chips(DAYS.map((d,i)=>[String(i),'יום '+d]),S.pub.rec,'prec'):`<label class="f">מתי?</label><div class="chips">${qd.map(([n,l])=>{const v=ymd(new Date(t.getFullYear(),t.getMonth(),t.getDate()+n));return `<button class="chip ${S.pub.date===v?'on':''}" data-a="tog" data-k="pdate" data-v="${v}">${l}</button>`}).join('')}</div><input class="in" id="pdt" type="date" min="${ymd(t)}" value="${esc(S.pub.date)}" style="margin-top:8px">`)+`<label class="f">באיזו שעה?</label><input class="in" id="ptm" type="time" value="${esc(S.pub.time)}">`,()=>(S.pub.kind==='rec'?S.pub.rec.length:S.pub.date&&diffDays(S.pub.date)>=0)&&/^\d\d:\d\d$/.test(S.pub.time)]},
 ()=>['איפה נפגשים?','',`<label class="f" style="margin-top:0">שכונה</label>`+chips(HOODS.map(h=>[h,h]),[S.pub.hood],'phood')+`<label class="f">נקודת מפגש</label><input class="in" id="psp" maxlength="80" placeholder="למשל: חוף גורדון, ליד המגרשים" value="${esc(S.pub.spot)}"><p class="hint" style="margin-top:8px">מפגש בבית? כתבו רק רחוב. את הכתובת המלאה שולחים בצ׳אט, רק למי שהצטרף.</p>`,()=>S.pub.hood&&S.pub.spot.trim().length>=2],
 ()=>[S.pub.cat==='jobs'?'כמה מועמדים?':'כמה אנשים ולמי?','',`<div class="step"><button data-a="cap" data-v="-1" aria-label="פחות">−</button><b>${S.pub.cap}</b><button data-a="cap" data-v="1" aria-label="יותר">+</button><span class="sub" style="margin:0">${S.pub.cat==='jobs'?'מקומות, כולל אותך':'משתתפים, כולל אותך'}</span></div><label class="f">רמה</label>`+chips([['לכולם','לכולם'],['מתחילים','מתחילים'],['מתקדמים','מתקדמים']],[S.pub.lvl],'plvl'),()=>1],
 ()=>{const J=S.pub.cat==='jobs';return [J?'מה השכר?':'זה בחינם?','',chips(J?[['0','בתיאום'],['1','שכר לשעה']]:[['0','חינם'],['1','בתשלום']],[S.pub.paid],'ppaid')+(S.pub.paid==='1'?`<label class="f">${J?'כמה לשעה, בשקלים?':'כמה למשתתף, בשקלים?'}</label><input class="in" id="ppr" type="number" inputmode="numeric" min="1" max="2000" value="${esc(S.pub.price)}">`:''),()=>S.pub.paid==='0'||(+S.pub.price>0&&+S.pub.price<=2000)]},
 ()=>['ככה זה ייראה','בדוק/בדקי ופרסם/י.',`<div style="pointer-events:none">${card(draftEv())}</div>`,()=>!S.busy]
];
function draftEv(){const p=S.pub;return{id:'draft',ph:p.ph||'',cat:p.cat,t:p.t||'המפגש שלך',d:p.d,kind:p.kind,rec:p.kind==='rec'?p.rec.map(Number).sort():[],date:p.kind==='once'?p.date:'',time:p.time,hood:p.hood,spot:p.spot,cap:p.cap,n:1,price:p.paid==='1'?Math.round(+p.price):0,lvl:p.lvl,who:[(S.me?.name||'?').trim()[0]||'?'],members:[]}}
function formV(){const i=S.step,[h,s,body,ok]=PUB[i]();return obHead(i+1,PUB.length)+`<div class="pad obb"><span class="obt">מפגש חדש</span><h2>${h}</h2>${s?`<p class="sub">${s}</p>`:''}${body}</div><div class="foot"><button class="btn" data-a="pnext" ${ok()?'':'disabled'}>${i===PUB.length-1?(S.busy?'מפרסם…':'פרסום 🎉'):'המשך'}</button></div>`}

const IDEAS=[
 ['fit','pilates','רוצה להתחיל לאמן שיעורי פילאטיס על הגג שלך?','פותחים מפגש קבוע בכושר וסטודיו, בוחרים ימים ושעה, כמה מקומות יש ומחיר לשיעור. מי שמצטרף נכנס לצ׳אט של הקבוצה, ושם שולחים את הכתובת המדויקת.'],
 ['sale','clothes','תקועה עם מלא בגדים ורוצה לפתוח מכירת יד שנייה?','מפרסמים מכירה חד־פעמית ביד 2, מעלים תמונה של הבגדים ובוחרים תאריך ושעה. את הכתובת שולחים בצ׳אט רק למי שמגיע, ושם גם מתאמים מידות ומחירים.'],
 ['sport','run','רוצה להקים קבוצה לריצות בשקיעה?','פותחים קבוצה קבועה בספורט, למשל כל שני וחמישי ב־19:00 מהנמל. כותבים קצב ומרחק, כדי שכל אחד ידע אם זה בשבילו.'],
 ['food','pizza','התחלת לבשל ורוצה להזמין לערבי אוכל בתשלום?','מפרסמים ערב באוכל, כותבים מה בתפריט וקובעים מחיר למשתתף ומספר מקומות. התשלום עובר ישירות ביניכם, למשל בביט.'],
 ['vol','volunteer','רוצה לייצר מקום התנדבות?','מפרסמים בהתנדבות: ניקיון חוף, חלוקת מזון, עזרה לשכנים מבוגרים. מי שמצטרף מקבל את כל הפרטים בצ׳אט של הקבוצה.']];
const ideas=()=>`<section class="ideas"><div class="idh"><span class="kick">יש לך רעיון?</span><h3>פותחים קהילה בדקה</h3></div><div class="idrail">${IDEAS.map(([c,ph,q,x],i)=>{const op=S.idOpen===i;return `<div class="idea ${op?'open':''}"><span class="idimg" style="background-image:url('/photos/${ph}-s.webp')"></span><b>${q}</b>${op?`<p class="idx">${x}</p>`:''}<div class="idf"><button class="idgo" data-a="pub" data-v="${c}">צרו קהילה ←</button><button class="idplus" data-a="idea" data-v="${i}" aria-expanded="${op}" aria-label="${op?'סגירת ההסבר':'הסבר קצר'}">+</button></div></div>`}).join('')}</div></section>`;
const CITY=[['tayelet','הטיילת'],['beach','החוף'],['jaffa','יפו בשקיעה'],['roof','מרפסות וגגות'],['sky','העיר מלמעלה']];
const city=()=>`<section class="city"><h3 class="tagl">העיר שלא נחה, <em>עכשיו כקהילה אחת.</em></h3><div class="mosaic">${CITY.map(([f,c],i)=>`<figure class="m${i}" style="background-image:url('/photos/${f}${innerWidth>760?'':'-s'}.webp')"><figcaption>${c}</figcaption></figure>`).join('')}</div></section>`;
const BANNERS=[['sport','footvolley','שישי בחוף,<br>עם החבר׳ה החדשים','כדורעף, ריצה ויוגה על החול','לכל מפגשי הספורט'],['food','pizza','ארוחה בסלון','שפים ביתיים מארחים בשכונה','לערבי האוכל'],['read','books','מועדוני קריאה','ספר אחד, ערב אחד, אנשים חדשים','למועדונים']];
const HOODPH={'פלורנטין':'loft','לב העיר':'facade','הצפון הישן':'sky','נווה צדק':'roof','יפו':'jaffa','רמת אביב':'yoga','שרונה':'party','כרם התימנים':'beach','הנמל':'tayelet'};
const FILTERS=[['all','הכל'],['today','היום'],['wknd','הסופ״ש'],['free','חינם'],['rec','קבועים'],['near','ליד הבית'],['new','למתחילים']];
const onDay=(e,n)=>{const t=new Date();t.setDate(t.getDate()+n);return e.kind==='rec'?(e.rec||[]).includes(t.getDay()):e.date===ymd(t)};
const FOK={all:()=>1,today:e=>onDay(e,0),wknd:e=>{const ds=e.kind==='rec'?e.rec||[]:(diffDays(e.date)<7?[pday(e.date).getDay()]:[]);return ds.some(d=>d>=5)},free:e=>!e.price,rec:e=>e.kind==='rec',near:e=>!!S.me?.hoods?.includes(e.hood),new:e=>e.lvl!=='מתקדמים'};
const secH=(t,s,id,more)=>`<div class="xsh"><div><h3>${t}</h3>${s?`<small>${s}</small>`:''}</div><div class="xr">${more||''}${id?`<button class="xar" data-a="rs" data-v="${id}:1" aria-label="הקודם">${si('arrow','si flip')}</button><button class="xar" data-a="rs" data-v="${id}:-1" aria-label="הבא">${si('arrow')}</button>`:''}</div></div>`;
const xrail=(id,l)=>`<div class="xrail" id="${id}">${l.map(card).join('')}</div>`;
const cnt=n=>n===1?'מפגש אחד':n+' מפגשים';
function searchV(L){const q=S.q.trim().toLowerCase();const r=L.filter(e=>[e.t,e.d,e.hood,e.spot,C[e.cat]?.n].join(' ').toLowerCase().includes(q));const cs=CATS.filter(c=>c[1].includes(S.q.trim())||(CATDESC[c[0]]||'').includes(S.q.trim()));
 return `<section class="xsec">${secH(`תוצאות עבור „${esc(S.q.trim())}”`,r.length?cnt(r.length):'',null,'<button class="xall" data-a="qclr">ניקוי החיפוש</button>')}${cs.length?`<div class="xqc">${cs.map(c=>`<button class="xchip" data-a="cat" data-v="${c[0]}">${c[2]} ${c[1]}</button>`).join('')}</div>`:''}${r.length?`<div class="xgrid">${r.map(card).join('')}</div>`:`<div class="empty-hero"><b>לא מצאנו מפגש כזה, עדיין</b><p>אולי זה בדיוק המפגש שחסר בעיר? פותחים בדקה, ואנשים מצטרפים.</p><button class="btn" data-a="pub">צרו קהילה</button></div>`}</section>`}
function pickSug(){if(S.scr!=='home'||S.q)return null;let seen=[];try{seen=JSON.parse(sessionStorage.getItem('sugSeen')||'[]')}catch(e){}
 const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),m=S.me,uid=S.user?.uid;
 const c=S.events.filter(e=>live(e)&&onDay(e,0)&&String(e.time)>hm&&e.cap-e.n>0&&e.host!==uid&&!joined(e)&&!seen.includes(e.id));if(!c.length)return null;
 const sc=e=>(m?.cats?.includes(e.cat)?3:0)+(m?.hoods?.includes(e.hood)?2:0);c.sort((a,b)=>sc(b)-sc(a)||String(a.time).localeCompare(b.time));return c[0]}
function sugV(){const e=S.sug;if(!e)return'';const m=S.me,near=m?.hoods?.includes(e.hood),eve=+String(e.time).slice(0,2)>=17,likes=m?.cats?.includes(e.cat);
 return `<div class="xsug" role="dialog" aria-label="הצעה בשבילך"><button class="xsx" data-a="sugx" aria-label="סגירה">✕</button><span class="xsp" style="background-image:url('${evPhoto(e)}')"></span><div class="xst"><small>${near?'באיזור שלך':'ב'+esc(e.hood)}, ${eve?'הערב':'היום'} ב־${esc(e.time)}</small><b>${esc(e.t)}</b><p>${likes?`מתעניין/ת ב${C[e.cat].n}? זה בטוח יסדר לך את ${eve?'הערב':'היום'} 😉`:`עוד ${e.cap-e.n} מקומות פנויים. אולי זה בדיוק מה שיסדר לך את ${eve?'הערב':'היום'}?`}</p><button class="hcta" data-a="sugo" data-id="${esc(e.id)}">לפרטים והצטרפות</button></div></div>`}
function home(){const L=S.events.filter(live);const recs=[...L].sort((a,b)=>score(b)-score(a)||soon(a)-soon(b));const fl=recs.filter(FOK[S.f||'all']);
 const tl=L.filter(e=>onDay(e,0)||onDay(e,1)).sort((a,b)=>(onDay(a,0)?0:1)-(onDay(b,0)?0:1)||String(a.time).localeCompare(b.time)).slice(0,9);
 const rec=L.filter(e=>e.kind==='rec');const later=L.filter(e=>e.kind==='once'&&diffDays(e.date)>1).sort((a,b)=>soon(a)-soon(b));const n=k=>L.filter(e=>e.cat===k).length;const d=new Date();
 const banners=`<div class="xhero" id="xhero">${BANNERS.map(([c,ph,h,p,b],i)=>`<button class="xban ${i?'':'big'}" data-a="cat" data-v="${c}" style="background-image:url('/photos/${ph}.webp')"><span class="xk">${n(c)===1?'מפגש אחד פתוח':n(c)?n(c)+' מפגשים פתוחים':i?'חדש בעיר':'השבוע בעיר'}</span><h2>${h}</h2><p>${p}</p>${i?'':`<span class="xgo">${b}</span>`}</button>`).join('')}</div>`;
 const cats=`<section class="xsec">${secH('מה בא לך לעשות?',CATS.length+' רובריקות, מכושר ועד יזמות','xcats')}<div class="xcats" id="xcats">${CATS.map(c=>`<button class="xcat" data-a="cat" data-v="${c[0]}" style="--c:${CATCOL[c[0]]}"><span class="xci">${c[2]}</span><b>${c[1]}</b><small>${CATDESC[c[0]]||''}</small><span class="xcn">${n(c[0])?cnt(n(c[0])):'היו הראשונים'} ←</span></button>`).join('')}</div></section>`;
 if(S.q&&S.q.trim())return searchV(L)+nav('home');
 const main=L.length?`<section class="xsec">${secH(S.me?'מומלץ בשבילך':'מפגשים קרובים',S.me?'לפי מה שסיפרת לנו':'מה קורה בעיר בימים הקרובים','xr1')}<div class="xfil">${FILTERS.filter(f=>f[0]!=='near'||S.me?.hoods?.length).map(([k,l])=>`<button class="xchip ${(S.f||'all')===k?'on':''}" data-a="filt" data-v="${k}">${l}</button>`).join('')}</div>${fl.length?xrail('xr1',fl.slice(0,12)):'<p class="xnone">אין כרגע מפגשים שמתאימים לסינון הזה. נסו סינון אחר.</p>'}</section>`
  :`<div class="empty-hero"><b>הקהילה רק מתחילה 🌱</b><p>עוד אין מפגשים בעיר. מה בא לך לעשות השבוע עם עוד אנשים? תפרסם/י, והחבר׳ה יצטרפו.</p><button class="btn" data-a="pub">לפרסם את המפגש הראשון</button></div>`;
 const tday=tl.length?`<div class="xband"><section class="xsec">${secH('היום ומחר',`יום ${DAYS[d.getDay()]} · ${d.getDate()}.${d.getMonth()+1}`)}<div class="xtl">${tl.map(e=>`<button class="xrow" data-a="open" data-id="${esc(e.id)}"><span class="xtm">${esc(e.time)}<small>${onDay(e,0)?'היום':'מחר'}</small></span><span class="xrp" style="background-image:url('${evPhoto(e)}')"></span><span class="xrt"><b>${esc(e.t)}</b><small>${esc(e.hood)} · ${price(e)} · ${e.cap-e.n>0?'נשארו '+(e.cap-e.n):'מלא'}</small></span></button>`).join('')}</div></section></div>`:'';
 const hoods=`<section class="xsec">${secH('לפי שכונה','מה קורה ליד הבית','xhd')}<div class="xhoods" id="xhd">${HOODS.map(h=>`<button class="xhood" data-a="hood" data-v="${h}" style="background-image:url('/photos/${HOODPH[h]||'sky'}-s.webp')"><span><b>${h}</b><small>${L.filter(e=>e.hood===h).length?cnt(L.filter(e=>e.hood===h).length):'עוד אין מפגשים'}</small></span></button>`).join('')}</div></section>`;
 const create=`<section class="xcreate"><div class="xcin"><div><h3>יש לך רעיון?<br>יש לו קהילה.</h3><p>חוג, קבוצת ריצה, מכירה בדירה או ערב אוכל. פותחים בדקה, ואנשים מהשכונה מצטרפים.</p><button class="hcta big" data-a="pub">צרו קהילה</button></div><div class="xsteps"><div><i>1</i><b>מספרים מה, מתי ואיפה</b><span>כמה שאלות קצרות, בלי טפסים ארוכים.</span></div><div><i>2</i><b>אנשים מצטרפים</b><span>הפיד מציג את המפגש למי שזה מתאים לו.</span></div><div><i>3</i><b>מתאמים בצ׳אט</b><span>כל מי שהצטרף נכנס לקבוצה של המפגש.</span></div></div></div></section>`;
 return banners+cats+main+tday
  +(rec.length?`<section class="xsec">${secH('קבוצות קבועות','מצטרפים פעם אחת, באים כל שבוע','xr2')}${xrail('xr2',rec)}</section>`:'')
  +(later.length?`<section class="xsec">${secH('בהמשך',cnt(later.length),'xr3')}${xrail('xr3',later)}</section>`:'')
  +hoods+create+`<div class="xsand">${ideas()}${city()}</div>`
  +`<section class="about"><div class="abph" style="background-image:url('/photos/beach.webp')"></div><div class="abtx"><span class="kick">למה community</span><h3>תל אביב היא לא רק עיר.<br>היא קהילה.</h3>
  <p>תל אביב לא עוצרת לרגע: הים, השווקים, הגינות, הסטודיואים והברים, ואנשים מכל העולם, הכל במרחק רכיבה. ודווקא בעיר הכי חיה בארץ, הרבה מאיתנו מרגישים לבד. עברנו דירה, החברים התפזרו, והשגרה לוקחת.</p>
  <p>community נולדה כדי לחבר בין האנשים של העיר. כדורעף בשקיעה בגורדון, מועדון קריאה בפלורנטין, ארוחת שישי ביפו, מכירת בגדים בדירה בלב העיר. כל אחד יכול לפתוח מפגש, וכל אחד יכול להצטרף.</p>
  <p class="big">הכוח של תל אביב הוא לא בבניינים ולא בים. הוא באנשים. וכשהם נפגשים, העיר מרגישה כמו בית.</p>
  <div class="pills"><span>🌊 פתוח לכולם</span><span>📍 קרוב לבית</span><span>💸 חינם להצטרף</span></div>
  <div class="abbtn"><button class="btn" data-a="pub">צרו קהילה</button>${S.user?'':'<button class="btn ghost" data-a="start">הרשמה</button>'}</div></div></section>
 <footer class="xfoot"><div><span class="hwm">communi<i>ty</i></span><span>מצטרפים, נפגשים, מתחברים.</span></div><div><b data-a="legal" data-v="terms">תנאי שימוש</b><b data-a="legal" data-v="privacy">פרטיות</b><span>נבנה בתל אביב, בשביל תל אביב</span></div></footer>`+nav('home')}
const soon=e=>e.kind==='rec'?3:diffDays(e.date);
function catV(){const c=S.hoodF?{e:'📍',n:S.hoodF}:C[S.cat],l=S.events.filter(live).filter(e=>S.hoodF?e.hood===S.hoodF:e.cat===S.cat);return topBar('home')+`<div class="pad" style="padding-top:0"><h2>${c.e} ${esc(c.n)}</h2>${!S.hoodF&&CATDESC[S.cat]?`<p class="catd">${CATDESC[S.cat]}</p>`:''}<p class="sub">${l.length} ${S.cat==='jobs'&&!S.hoodF?'משרות פתוחות':'מפגשים קרובים'}</p></div>${!S.hoodF&&CATHOST[S.cat]?`<div class="hostcta" style="--c:${CATCOL[S.cat]}"><span class="hci">${C[S.cat].e}</span><div><small>רוצה ליצור קהילה?</small><b>${CATHOST[S.cat]}</b></div><button class="btn" data-a="pub" data-v="${S.cat}">צרו קהילה</button></div>`:''}<div class="feed">${l.map(card).join('')||'<p class="empty">עוד אין כאן מפגשים. אולי תהיה/י הראשון/ה?</p>'}</div><div class="pad"><button class="btn ghost" data-a="pub">פרסום מפגש${S.hoodF?' ב'+esc(c.n):''}</button></div>`+nav()}

function evV(){const e=S.evMap[S.ev];if(!e)return topBar('home')+`<p class="empty">המפגש לא נמצא. אולי הוא נמחק.</p><div class="pad"><button class="btn" data-a="home">לפיד</button></div>`;
 const j=joined(e),mine=S.user&&e.host===S.user.uid,left=e.cap-e.n,cf=S.confirm;
 const actions=mine?`<div class="evact"><button class="chip" data-a="share">🔗 שיתוף</button><button class="chip danger" data-a="delev">${cf==='del'?'בטוח? לחצו שוב למחיקה':'🗑️ מחיקת המפגש'}</button></div>`:`<div class="evact"><button class="chip" data-a="share">🔗 שיתוף</button>${j?`<button class="chip" data-a="leave">${cf==='leave'?'בטוח? לחצו שוב':'🚪 ביטול השתתפות'}</button>`:''}<button class="chip" data-a="report">🚩 דיווח</button><button class="chip" data-a="blkask" data-v="${esc(e.host)}" data-n="${esc(e.hostName)}">🚫 חסימת המארגן/ת</button>${isAdmin()?`<button class="chip danger" data-a="delev">${cf==='del'?'בטוח? לחצו שוב':'🗑️ מחיקה (מנהל)'}</button>`:''}</div>`;
 const rep=S.rep?`<div class="repbox"><b>מה הבעיה?</b><div class="chips">${REASONS.map(r=>`<button class="chip" data-a="repsend" data-v="${esc(r)}">${esc(r)}</button>`).join('')}</div></div>`:'';
 const ppl=S.members.length?`<div class="mlist">${S.members.map(p=>`<span>${avatar(p.name,p.photo)}${esc(p.name)}${p.id===e.host?' <small>מארגן/ת</small>':''}</span>`).join('')}</div>`:'';
 return `${img(e,'dimg')}<button class="back" data-a="${S.from||'home'}" aria-label="חזרה">→</button>${S.user?`<button class="heart big ${saved(e.id)?'on':''}" data-a="save" data-id="${esc(e.id)}" aria-label="שמירה">${saved(e.id)?'♥':'♡'}</button>`:''}${dst(e)}</div><div class="pad"><span class="chip" style="font-size:13px;padding:4px 12px;display:inline-block">${C[e.cat]?.n||''}${e.kind==='rec'?' · קבוע':''}</span><h2 style="margin-top:10px">${esc(e.t)}</h2>
 <div class="facts"><div class="fact"><span>🗓️</span><div>${esc(when(e))}<small>${e.kind==='rec'?'מפגש קבוע, מצטרפים פעם אחת':'פעם אחת'}</small></div></div><div class="fact"><span>📍</span><div>${esc(e.hood)}<small>${esc(e.spot)}</small></div></div><div class="fact"><span>💸</span><div>${price(e)}<small>רמה: ${esc(e.lvl)}</small></div></div></div>
 ${e.d?`<p class="desc">${esc(e.d)}</p>`:''}<div class="bring"><b>מה להביא</b><div class="chips">${(BRING[e.cat]||[]).map(x=>`<span class="chip">${x}</span>`).join('')}</div></div>
 <div class="host">${avatar(e.hostName,e.hostPhoto)}<div><b>${esc(e.hostName)}</b><small>${mine?'זה המפגש שלך':'מארגן/ת · '+S.events.filter(x=>x.host===e.host).length+' מפגשים בקהילה'}</small></div><span>${mine?'זה את/ה':'מארגן/ת'}</span></div>
 <div class="people"><div class="a">${(e.who||[]).slice(0,5).map((w,k)=>`<i style="background:${COLS[k%6]}">${esc(w)}</i>`).join('')}</div>${e.n} ${e.n===1?'משתתף/ת':'מצטרפים'} · ${left>0?'נשארו '+left:'מלא'}</div><div class="bar"><i style="width:${Math.min(100,e.n/e.cap*100)}%"></i></div>${j||mine?ppl:''}${actions}${rep}<div style="height:12px"></div></div>
 <div class="foot">${j||mine?`<button class="btn" data-a="chat">💬 הצ׳אט של המפגש</button>`:left>0?`<button class="btn" data-a="join" ${S.busy?'disabled':''}>${S.user?'אני מצטרף/ת':'כניסה והצטרפות'}</button>`:`<button class="btn" disabled>המפגש מלא</button>`}</div>`}

function chatV(){const e=S.evMap[S.ev];if(!e)return evV();const me=S.user.uid;let lastDay='';
 const rows=S.msgs.filter(x=>!blk().includes(x.u)).map(x=>{const t=x.at?.toDate?x.at.toDate():new Date();const dl=ymd(t);const sep=dl!==lastDay?`<div class="msg sys">${dl===ymd(new Date())?'היום':t.getDate()+'.'+(t.getMonth()+1)}</div>`:'';lastDay=dl;const hm=String(t.getHours()).padStart(2,'0')+':'+String(t.getMinutes()).padStart(2,'0');
  if(x.sys)return sep+`<div class="msg sys">${esc(x.n)} ${esc(x.x)}</div>`;
  const mine=x.u===me;return sep+`<div class="msg ${mine?'me':''}">${mine?'':`<b data-a="blkask" data-v="${esc(x.u)}" data-n="${esc(x.n)}" title="אפשרויות">${esc(x.n)}${x.u===e.host?' · מארגן/ת':''}</b>`}${esc(x.x)}<time>${hm}</time></div>`}).join('');
 return `<div class="top" style="border-bottom:1px solid var(--line)"><button class="back" data-a="open" data-id="${esc(e.id)}" aria-label="חזרה">→</button><div style="flex:1;margin-right:12px;min-width:0"><b class="ell">${esc(e.t)}</b><div class="sub" style="margin:0;font-size:13px">${e.n} משתתפים · ${esc(when(e))}</div></div></div><div class="chat">${rows||'<div class="msg sys">כאן מתאמים את המפגש. תגידו שלום 👋</div>'}<div style="height:80px"></div></div><form class="send" id="sendf"><input id="mx" placeholder="הודעה לקבוצה" autocomplete="off" maxlength="1000"><button aria-label="שליחה">↑</button></form>`}

function mineV(){const u=S.user?.uid;const mine=S.events.filter(e=>e.host===u),jn=S.events.filter(e=>e.host!==u&&(e.members||[]).includes(u)),sv=S.events.filter(e=>saved(e.id)&&!(e.members||[]).includes(u));
 const sec=(t,l)=>l.length?`<h3>${t}<small>${l.length}</small></h3><div class="list">${l.map(row).join('')}</div>`:'';
 return topBar()+`<div class="pad" style="padding-top:0"><h2>המפגשים שלי</h2><p class="sub">מפגשים שפרסמת, שהצטרפת אליהם ושמרת.</p></div>${sec('פרסמתי',mine)}${sec('הצטרפתי',jn)}${sec('שמורים ♥',sv)}${mine.length+jn.length+sv.length?'':'<p class="empty">עוד לא הצטרפת לאף מפגש. בחר/י משהו מהפיד.</p><div class="pad"><button class="btn" data-a="home">לפיד</button></div>'}<div style="height:20px"></div>`+nav('mine')}

function profileV(){const m=S.me||blankMe(),cf=S.confirm;return topBar('home')+`<div class="pad" style="padding-top:0;text-align:center">${avatar(m.name,m.photo,'dav')}<h2>${esc(m.name)}</h2><p class="sub">${esc(S.user?.email||'')}</p></div>
 <div class="pad"><div class="sum" style="box-shadow:0 8px 20px -16px rgba(16,50,74,.45)"><div><small>תחומים</small>${m.cats.map(c=>`<span>${C[c].e} ${C[c].n}</span>`).join('')}</div><div><small>אזור</small>${m.hoods.map(h=>`<span>📍 ${esc(h)}</span>`).join('')}</div></div>
 <div class="menu"><button data-a="editprefs">✏️ עריכת הפרופיל וההעדפות</button>${isAdmin()?'<button data-a="admin">🛠️ ניהול</button>':''}<button data-a="legal" data-v="terms">📄 תנאי שימוש</button><button data-a="legal" data-v="privacy">🔒 מדיניות פרטיות</button>${blk().length?`<button data-a="blocked">🚫 משתמשים חסומים (${blk().length})</button>`:''}<button data-a="logout">🚪 יציאה</button><button class="danger" data-a="delacc">${cf==='acc'?'בטוח? כל הפרטים יימחקו. לחצו שוב':'🗑️ מחיקת החשבון'}</button></div></div>`+nav()}

function adminV(){const r=S.admin.reports;return topBar('profile')+`<div class="pad" style="padding-top:0"><h2>ניהול</h2><div class="stats" style="margin:12px 0"><div><b>${S.events.length}</b>מפגשים</div><div><b>${S.stats.people??'…'}</b>משתמשים</div><div><b>${r.length}</b>דיווחים</div></div>
 <h3 style="margin:18px 0 8px">דיווחים</h3>${r.length?r.map(x=>{const e=S.evMap[x.ev];return `<div class="adm"><b>${esc(e?e.t:'מפגש שנמחק')}</b><small>${esc(x.reason)} · ${x.at?.toDate?x.at.toDate().toLocaleString('he-IL'):''}</small><div class="chips">${e?`<button class="chip" data-a="open" data-id="${esc(x.ev)}">פתיחה</button>`:''}<button class="chip" data-a="repdel" data-v="${esc(x.id)}">סגירת הדיווח</button></div></div>`}).join(''):'<p class="sub">אין דיווחים פתוחים 🎉</p>'}
 <h3 style="margin:18px 0 8px">כל המפגשים</h3><div class="list" style="padding:0">${S.events.map(row).join('')||'<p class="sub">אין עדיין</p>'}</div></div><div style="height:30px"></div>`}

function blockedV(){const l=blk();return topBar('profile')+`<div class="pad" style="padding-top:0"><h2>משתמשים חסומים</h2><p class="sub">לא תראה/י את המפגשים וההודעות שלהם. אפשר לבטל חסימה בכל רגע.</p><div class="menu">${l.map(id=>`<button data-a="unblk" data-v="${esc(id)}">${esc(S.bnames?.[id]||'משתמש/ת')} <small style="color:var(--sea);float:left">ביטול חסימה</small></button>`).join('')||'<button disabled>אין משתמשים חסומים</button>'}</div></div><div style="height:30px"></div>`}
function legalV(){const k=S.legal,L=LEGAL[k];return topBar(S.user?(S.prevScr||'home'):'welcome')+`<div class="pad legalp" style="padding-top:0"><h2>${L.title}</h2><p class="sub">עודכן: ${LEGAL.updated}</p>${L.body}<p class="sub">שאלות? ${LEGAL.operator} · ${LEGAL.email}</p></div><div style="height:30px"></div>`}

/* ---------- render ---------- */
function render(){if(!S.ready)return;const _mx=$('mx'),_mv=_mx?_mx.value:'',_mf=_mx&&document.activeElement===_mx;const _q=$('xq'),_qf=_q&&document.activeElement===_q,_qs=_q?_q.selectionStart:0;const v={welcome,auth:authV,home,cat:catV,ev:evV,chat:chatV,mine:mineV,onb:onbV,pub:formV,profile:profileV,admin:adminV,legal:legalV,blocked:blockedV}[S.scr]||home;
 $('scr').className='s-'+S.scr;$('scr').innerHTML=(HDR.has(S.scr)?header():'')+'<div class="wrap">'+v()+'</div>'+(S.scr==='home'&&S.sug?sugV():'')+(S.blk?`<div class="xdlg" role="dialog" aria-label="חסימה"><div><b>לחסום את ${esc(S.blk.n||'המשתמש/ת')}?</b><p>לא תראה/י יותר את המפגשים וההודעות שלו/ה. נעדכן גם את הצוות, כדי שנבדוק אם צריך לטפל.</p><button class="btn" data-a="blkdo">חסימה</button><button class="btn ghost" data-a="blkno">ביטול</button></div></div>`:'')+(S.toast?`<div class="toast">${esc(S.toast)}</div>`:'');$('nav').innerHTML='';
 bindFile('pph',1000,false,u=>{S.pub.ph=u});bindFile('mph',256,true,u=>{S.draft.photo=u});
 const hq=$('hq');if(hq)hq.oninput=()=>{const q=hq.value.trim();document.querySelectorAll('[data-h]').forEach(c=>c.hidden=!!q&&!c.dataset.h.includes(q));document.querySelectorAll('.area').forEach(a=>a.hidden=![...a.querySelectorAll('[data-h]')].some(c=>!c.hidden))};
 const xq=$('xq');if(xq){if(_qf){xq.focus();try{xq.setSelectionRange(_qs,_qs)}catch(e){}}xq.oninput=()=>{S.q=xq.value;if(S.scr!=='home'){S.scr='home';render();$('scr').scrollTop=0}else keep(render)};xq.onkeydown=ev=>{if(ev.key==='Escape'){S.q='';keep(render)}}}
 const rd=$('rad');if(rd)rd.oninput=()=>{S.draft.radius=+rd.value;$('rv').textContent=rd.value+' דק׳'};
 const emf=$('emf');if(emf)emf.onsubmit=ev=>{ev.preventDefault();emailAuth($('em').value.trim(),$('pw').value)};
 const n=$('scr').querySelector('.nav,.foot,.send');if(n)$('nav').appendChild(n);const dl=$('scr').querySelector('.xdlg');if(dl)$('nav').appendChild(dl);
 if(S.scr==='chat'){const sc=$('scr');sc.scrollTop=sc.scrollHeight;if(_mv&&$('mx')){$('mx').value=_mv}if(_mf)$('mx').focus();$('sendf').onsubmit=ev=>{ev.preventDefault();sendMsg()}}
 [['nm',v=>S.draft.name=v],['pt',v=>S.pub.t=v],['pd',v=>S.pub.d=v],['ptm',v=>S.pub.time=v],['psp',v=>S.pub.spot=v],['ppr',v=>S.pub.price=v],['pdt',v=>S.pub.date=v]].forEach(([id,f])=>{const el=$(id);if(el)el.oninput=el.onchange=()=>{f(el.value);const b=$('nav').querySelector('[data-a=fnext],[data-a=pnext]');if(b)b.disabled=!(S.scr==='onb'?ONBOK[S.step]():PUB[S.step]()[3]())}});
}
function bindFile(id,max,square,set){const el=$(id);if(!el)return;el.onchange=()=>{const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const cv=document.createElement('canvas');const x=cv.getContext('2d');
 if(square){const k=max/Math.min(im.width,im.height);cv.width=cv.height=max;x.drawImage(im,(max-im.width*k)/2,(max-im.height*k)/2,im.width*k,im.height*k)}else{const k=Math.min(1,max/Math.max(im.width,im.height));cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);x.drawImage(im,0,0,cv.width,cv.height)}
 let q=.8,u=cv.toDataURL('image/jpeg',q);while(u.length>280000&&q>.35){q-=.1;u=cv.toDataURL('image/jpeg',q)}set(u);keep(render)};im.onerror=()=>flash('לא הצלחנו לקרוא את התמונה');im.src=r.result};r.readAsDataURL(f)}}
function keep(fn){const y=$('scr').scrollTop;fn();$('scr').scrollTop=y}
function startPub(v){S.pub={cat:v||(S.scr==='cat'&&!S.hoodF?S.cat:''),t:'',d:'',kind:'rec',rec:[],date:'',time:'19:00',hood:S.hoodF||'',spot:'',cap:10,lvl:'לכולם',paid:'0',price:'',ph:''};S.step=v?1:0;go('pub')}
let sugT;function sugLater(){if(S.sugDone||S.scr!=='home')return;clearTimeout(sugT);sugT=setTimeout(()=>{if(S.scr!=='home'||S.sugDone)return;const e=pickSug();if(e){S.sug=e;S.sugDone=true;keep(render)}},1600)}
function go(scr,opts={}){S.menu=false;if(scr!==S.scr||scr!=='home'){S.sug=null;S.sugDone=false}if(scr!=='chat'&&unsubMsgs){unsubMsgs();unsubMsgs=null}S.confirm=null;S.rep=false;S.scr=scr;render();if(!opts.keep)$('scr').scrollTop=0;
 if(scr==='ev'){history.replaceState(null,'','#e/'+S.ev);loadMembers()}else if(['home','welcome'].includes(scr))history.replaceState(null,'',location.pathname);if(scr==='home')sugLater()}
let tt;function flash(t){S.toast=t;keep(render);clearTimeout(tt);tt=setTimeout(()=>{S.toast='';keep(render)},2200)}
const fail=(err,t)=>{console.error(err);S.busy=false;flash(t||'משהו השתבש. נסו שוב.')};

/* ---------- data ---------- */
function refilter(){const b=blk();S.events=(S.raw||[]).filter(e=>!b.includes(e.host));S.evMap=Object.fromEntries(S.events.map(e=>[e.id,e]))}
function listenEvents(){if(unsubEvents)return;unsubEvents=onSnapshot(query(collection(db,'events'),orderBy('at','desc'),limit(300)),snap=>{S.raw=snap.docs.map(d=>({id:d.id,...d.data()}));refilter();if(!['onb','pub','auth'].includes(S.scr))keep(render);sugLater()},err=>console.error(err))}
async function loadStats(){try{const c=await getCountFromServer(collection(db,'profiles'));S.stats.people=c.data().count;keep(render)}catch(e){S.stats.people='—'}}
async function loadMembers(){S.members=[];const e=S.evMap[S.ev];if(!e||!S.user||!(joined(e)||e.host===S.user.uid))return;try{const ids=(e.members||[]).slice(0,40);const ps=await Promise.all(ids.map(id=>getDoc(doc(db,'profiles',id)).then(d=>d.exists()?{id,...d.data()}:null).catch(()=>null)));if(S.ev===e.id&&S.scr==='ev'){S.members=ps.filter(Boolean);keep(render)}}catch(err){console.error(err)}}

onAuthStateChanged(auth,async u=>{S.user=u;S.me=null;S.adminOk=false;S.busy=false;S.err="";
 if(u){try{const d=await getDoc(doc(db,'users',u.uid));if(d.exists())S.me={...blankMe(),...d.data()};refilter()}catch(e){console.error(e)}loadStats();if(u.emailVerified)getDocs(query(collection(db,'reports'),limit(1))).then(()=>{S.adminOk=true;keep(render)}).catch(()=>{})}else S.adminOk=false;
 S.ready=true;listenEvents();
 const hash=location.hash.match(/^#e\/([\w-]+)/);
 if(u&&!S.me){S.draft={...blankMe(),name:(u.displayName||'').split(' ')[0]||'',photo:safeUrl(u.photoURL)?u.photoURL:''};S.step=1;return go('onb')}
 if(u&&S.after){const a=S.after;S.after=null;if(a.pub!==undefined){go('home');return startPub(a.pub)}if(a.about){S.draft=JSON.parse(JSON.stringify({...blankMe(),...S.me}));S.step=1;return go('onb')}S.ev=a.ev;S.from='home';return go('ev')}
 if(hash){S.ev=hash[1];S.from='home';if(!S.evMap[S.ev]){try{const d=await getDoc(doc(db,'events',S.ev));if(d.exists()){const e={id:d.id,...d.data()};S.evMap[e.id]=e}}catch(e){}}return go('ev')}
 go(u?'home':S.scr==='auth'?'auth':'welcome')});

async function googleAuth(){S.err='';S.busy=true;render();
 if(NATIVE){try{const {FirebaseAuthentication}=await import('@capacitor-firebase/authentication');const r=await FirebaseAuthentication.signInWithGoogle();const t=r.credential?.idToken;if(!t)throw new Error('no token');await signInWithCredential(auth,GoogleAuthProvider.credential(t))}catch(e){console.error(e);S.busy=false;S.err=/cancel/i.test(String(e?.message||e))?'':'ההתחברות עם Google לא הצליחה. נסו שוב, או היכנסו עם מייל.';render()}return}const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
 try{await signInWithPopup(auth,p)}catch(e){if(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'){await signInWithRedirect(auth,p);return}S.busy=false;S.err=e.code==='auth/popup-closed-by-user'||e.code==='auth/cancelled-popup-request'?'':'ההתחברות עם Google לא הצליחה. נסו שוב.';render()}}
async function emailAuth(em,pw){S.err='';S.busy=true;render();
 try{if(S.authMode==='up')await createUserWithEmailAndPassword(auth,em,pw);else await signInWithEmailAndPassword(auth,em,pw)}
 catch(e){S.busy=false;const c=e.code||'';S.err=c.includes('email-already-in-use')?'המייל הזה כבר רשום. נסו "כניסה".':c.includes('weak-password')?'הסיסמה קצרה מדי (לפחות 6 תווים).':c.includes('invalid-email')?'המייל לא תקין.':c.includes('invalid-credential')||c.includes('wrong-password')||c.includes('user-not-found')?'מייל או סיסמה לא נכונים.':c.includes('too-many-requests')?'יותר מדי ניסיונות. נסו שוב בעוד כמה דקות.':'משהו השתבש. נסו שוב.';render()}}

async function saveProfile(){const m=S.draft,u=S.user;S.busy=true;render();
 const prefs={name:m.name.trim(),cats:m.cats,hoods:m.hoods,cost:m.cost,avail:m.avail,radius:m.radius,age:m.age,photo:m.photo||'',saved:S.me?.saved||[],blocked:S.me?.blocked||[]};
 try{await setDoc(doc(db,'users',u.uid),prefs);await setDoc(doc(db,'profiles',u.uid),{name:prefs.name,photo:prefs.photo,at:serverTimestamp()});S.me={...blankMe(),...prefs};S.busy=false;loadStats();return true}catch(e){fail(e,'השמירה לא הצליחה. נסו שוב.');return false}}

async function publish(){const e=draftEv(),u=S.user;S.busy=true;render();
 const data={cat:e.cat,t:e.t.trim(),d:(e.d||'').trim(),kind:e.kind,rec:e.rec,date:e.date,time:e.time,hood:e.hood,spot:e.spot.trim(),cap:e.cap,price:e.price,lvl:e.lvl,ph:e.ph||'',host:u.uid,hostName:S.me.name,hostPhoto:S.me.photo&&S.me.photo.length<60000?S.me.photo:'',members:[u.uid],n:1,who:e.who,at:serverTimestamp()};
 try{const ref=await addDoc(collection(db,'events'),data);await addDoc(collection(db,'events',ref.id,'msgs'),{u:u.uid,n:S.me.name,x:'פתח/ה את המפגש 🎉',sys:true,at:serverTimestamp()});S.busy=false;S.evMap[ref.id]={id:ref.id,...data};S.ev=ref.id;S.from='home';go('ev');flash('המפגש פורסם 🎉 שתפו אותו עם חברים')}catch(err){fail(err,'הפרסום לא הצליח. נסו שוב.')}}

async function join(){const e=S.evMap[S.ev];if(!S.user){S.after={ev:e.id};S.authMode='up';return go('auth')}if(!S.me)return;S.busy=true;keep(render);
 try{await updateDoc(doc(db,'events',e.id),{members:arrayUnion(S.user.uid),n:increment(1),who:arrayUnion(S.me.name.trim()[0]||'?')});await addDoc(collection(db,'events',e.id,'msgs'),{u:S.user.uid,n:S.me.name,x:'הצטרף/ה לקבוצה 👋',sys:true,at:serverTimestamp()});S.busy=false;openChat()}catch(err){fail(err,'ההצטרפות לא הצליחה. אולי המפגש התמלא.')}}
async function leave(){const e=S.evMap[S.ev];try{await addDoc(collection(db,'events',e.id,'msgs'),{u:S.user.uid,n:S.me.name,x:'עזב/ה את הקבוצה',sys:true,at:serverTimestamp()});await updateDoc(doc(db,'events',e.id),{members:arrayRemove(S.user.uid),n:increment(-1)});flash('ביטלת את ההשתתפות');go('ev')}catch(err){fail(err)}}
async function delEvent(){const e=S.evMap[S.ev];try{await deleteDoc(doc(db,'events',e.id));delete S.evMap[e.id];flash('המפגש נמחק');go('home')}catch(err){fail(err,'המחיקה לא הצליחה.')}}
function openChat(){const e=S.evMap[S.ev];S.msgs=[];go('chat');if(unsubMsgs)unsubMsgs();unsubMsgs=onSnapshot(query(collection(db,'events',e.id,'msgs'),orderBy('at'),limitToLast(300)),snap=>{S.msgs=snap.docs.map(d=>({id:d.id,...d.data({serverTimestamps:'estimate'})}));if(S.scr==='chat')render()},err=>fail(err,'אין גישה לצ׳אט הזה.'))}
async function sendMsg(){const i=$('mx'),x=i.value.trim();if(!x)return;i.value='';try{await addDoc(collection(db,'events',S.ev,'msgs'),{u:S.user.uid,n:S.me.name,x,at:serverTimestamp()})}catch(err){fail(err,'ההודעה לא נשלחה.')}setTimeout(()=>$('mx')?.focus(),0)}
async function toggleSave(id){if(!S.user){S.authMode='up';return go('auth')}const s=S.me.saved||[];const on=s.includes(id);S.me.saved=on?s.filter(x=>x!==id):[...s,id];keep(render);if(!on)flash('נשמר במפגשים שלי');try{await updateDoc(doc(db,'users',S.user.uid),{saved:S.me.saved})}catch(err){console.error(err)}}
async function blockUser(){const x=S.blk;S.blk=null;if(!x||!S.me)return keep(render);S.me.blocked=[...new Set([...blk(),x.u])];refilter();
 try{await updateDoc(doc(db,'users',S.user.uid),{blocked:S.me.blocked});addDoc(collection(db,'reports'),{ev:String(S.ev||'-').slice(0,60),by:S.user.uid,reason:'חסימת משתמש',at:serverTimestamp()}).catch(()=>{});
  if(['ev','chat'].includes(S.scr)&&!S.evMap[S.ev])go('home');flash('החסימה בוצעה')}catch(err){fail(err)}}
async function unblockUser(id){S.me.blocked=blk().filter(x=>x!==id);refilter();keep(render);try{await updateDoc(doc(db,'users',S.user.uid),{blocked:S.me.blocked});flash('החסימה בוטלה')}catch(err){fail(err)}}
async function loadBNames(){S.bnames=S.bnames||{};await Promise.all(blk().map(id=>getDoc(doc(db,'profiles',id)).then(d=>{if(d.exists())S.bnames[id]=d.data().name}).catch(()=>{})));if(S.scr==='blocked')keep(render)}
async function report(reason){try{await addDoc(collection(db,'reports'),{ev:S.ev,by:S.user.uid,reason,at:serverTimestamp()});S.rep=false;flash('תודה, הדיווח נשלח לצוות')}catch(err){fail(err)}}
async function share(){const e=S.evMap[S.ev],url=SITE+'/#e/'+e.id,text=e.t+' · community';try{if(NATIVE){const {Share}=await import('@capacitor/share');await Share.share({title:text,text:'בואו להצטרף: '+e.t,url});return}if(navigator.share){await navigator.share({title:text,text:'בואו להצטרף: '+e.t,url});return}await navigator.clipboard.writeText(url);flash('הקישור הועתק 📋')}catch(err){if(err?.name!=='AbortError')flash(url)}}
async function loadAdmin(){try{const s=await getDocs(query(collection(db,'reports'),orderBy('at','desc'),limit(100)));S.admin.reports=s.docs.map(d=>({id:d.id,...d.data()}));keep(render)}catch(err){fail(err,'אין הרשאת ניהול')}}
async function deleteAccount(){const u=S.user;try{await deleteDoc(doc(db,'profiles',u.uid));await deleteDoc(doc(db,'users',u.uid));await deleteUser(u);flash('החשבון נמחק')}catch(err){if(err.code==='auth/requires-recent-login'){flash('מטעמי אבטחה צריך להתחבר שוב, ואז למחוק');await signOut(auth)}else fail(err)}}

/* ---------- actions ---------- */
$('phone').addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,v=b.dataset.v,k=b.dataset.k;
 if(a!=='menu'&&S.menu)S.menu=false;
 if(a==='rs'){const[id,dir]=v.split(':');const r=$(id);if(r)r.scrollBy({left:(+dir)*Math.max(240,r.clientWidth*.8),behavior:'smooth'})}
 else if(a==='filt'){S.f=v;keep(render)}
 else if(a==='blkask'){if(!S.user){S.authMode='up';return go('auth')}if(v===S.user.uid)return;S.blk={u:v,n:b.dataset.n||''};keep(render)}
 else if(a==='blkno'){S.blk=null;keep(render)}
 else if(a==='blkdo')blockUser();
 else if(a==='unblk')unblockUser(v);
 else if(a==='blocked'){go('blocked');loadBNames()}
 else if(a==='sugx'||a==='sugo'){const id=S.sug?.id;try{const s2=JSON.parse(sessionStorage.getItem('sugSeen')||'[]');s2.push(id);sessionStorage.setItem('sugSeen',JSON.stringify(s2))}catch(e){}S.sug=null;if(a==='sugo'){S.ev=id;S.from='home';go('ev')}else keep(render)}
 else if(a==='qclr'){S.q='';go('home')}
 else if(a==='idea'){S.idOpen=S.idOpen===+v?null:+v;keep(render)}
 else if(a==='menu'){S.menu=!S.menu;keep(render)}
 else if(a==='login'){S.authMode='in';S.err='';go('auth')}
 else if(a==='about'){if(!S.user){S.after={about:true};S.authMode='up';S.err='';return go('auth')}if(!S.me)return;S.draft=JSON.parse(JSON.stringify({...blankMe(),...S.me}));S.step=1;go('onb')}
 else if(a==='start'){S.authMode='up';S.err='';go('auth')}
 else if(a==='welcome')go('welcome');
 else if(a==='peek')go('home');
 else if(a==='authmode'){S.authMode=S.authMode==='up'?'in':'up';S.err='';render()}
 else if(a==='google')googleAuth();
 else if(a==='reset'){const em=$('em')?.value.trim();if(!em){S.err='כתבו את המייל למעלה, ואז לחצו שוב.';return render()}sendPasswordResetEmail(auth,em).then(()=>flash('שלחנו מייל לאיפוס הסיסמה')).catch(()=>flash('לא הצלחנו לשלוח. בדקו את המייל.'))}
 else if(a==='age'){S.draft.age=v;render()}
 else if(a==='av'){const l=S.draft.avail,i=l.indexOf(v);i<0?l.push(v):l.splice(i,1);keep(render)}
 else if(a==='avq'){const l=S.draft.avail;if(v==='clr')l.length=0;else{(v==='eve'?[0,1,2,3,4].map(d=>d+'-2'):['5-0','5-1','6-0','6-1','6-2','4-2']).forEach(x=>{if(!l.includes(x))l.push(x)})}keep(render)}
 else if(a==='tog'){const multi={cats:S.draft?.cats,hoods:S.draft?.hoods,prec:S.pub?.rec}[k];
  if(multi){const i=multi.indexOf(v);i<0?multi.push(v):multi.splice(i,1)}else{const map={cost:['draft','cost'],pcat:['pub','cat'],kind:['pub','kind'],pdate:['pub','date'],phood:['pub','hood'],plvl:['pub','lvl'],ppaid:['pub','paid']}[k];if(map)S[map[0]][map[1]]=v}
  keep(render)}
 else if(a==='fnext'){if(S.step<4){S.step++;go('onb')}else if(S.step===4){saveProfile().then(ok=>{if(ok){S.step=5;go('onb')}})}else{go('home');flash('הפיד מוכן, לפי מה שענית')}}
 else if(a==='fback'){if(S.scr==='onb'){if(S.step>1){S.step--;go('onb')}else if(S.me)go('profile');else signOut(auth)}else{if(S.step>0){S.step--;go('pub')}else go('home')}}
 else if(a==='pnext'){if(S.step<PUB.length-1){S.step++;go('pub')}else publish()}
 else if(a==='home'){S.q='';go('home')}
 else if(a==='mine'){if(!S.user){S.authMode='up';return go('auth')}go('mine')}
 else if(a==='cat'){S.cat=v;S.hoodF=null;S.q='';go('cat')}
 else if(a==='hood'){S.hoodF=v;S.q='';go('cat')}
 else if(a==='save'){ev.stopPropagation();toggleSave(b.dataset.id)}
 else if(a==='open'){S.from=['chat','ev'].includes(S.scr)?(S.from||'home'):S.scr;S.ev=b.dataset.id;go('ev')}
 else if(a==='join')join();
 else if(a==='chat')openChat();
 else if(a==='leave'){if(S.confirm==='leave')leave();else{S.confirm='leave';keep(render)}}
 else if(a==='delev'){if(S.confirm==='del')delEvent();else{S.confirm='del';keep(render)}}
 else if(a==='report'){if(!S.user){S.authMode='up';return go('auth')}S.rep=!S.rep;keep(render)}
 else if(a==='repsend')report(v);
 else if(a==='share')share();
 else if(a==='pub'){if(!S.user){S.after={pub:v||''};S.authMode='up';return go('auth')}if(!S.me)return;startPub(v)}
 else if(a==='cap'){S.pub.cap=Math.max(2,Math.min(100,S.pub.cap+ +v));keep(render)}
 else if(a==='profile')go('profile');
 else if(a==='editprefs'){S.draft=JSON.parse(JSON.stringify({...blankMe(),...S.me}));S.step=1;go('onb')}
 else if(a==='logout'){signOut(auth);if(NATIVE)import('@capacitor-firebase/authentication').then(m=>m.FirebaseAuthentication.signOut()).catch(()=>{});S.scr='welcome'}
 else if(a==='delacc'){if(S.confirm==='acc')deleteAccount();else{S.confirm='acc';keep(render)}}
 else if(a==='admin'){go('admin');loadAdmin()}
 else if(a==='repdel'){deleteDoc(doc(db,'reports',v)).then(loadAdmin).catch(err=>fail(err))}
 else if(a==='legal'){S.prevScr=S.scr;S.legal=v;go('legal')}
});
if(NATIVE){
 import('@capacitor/app').then(({App})=>App.addListener('backButton',()=>{if(S.blk){S.blk=null;return keep(render)}if(S.sug){S.sug=null;return keep(render)}if(S.menu){S.menu=false;return keep(render)}
  const bk=document.querySelector('#scr .back');if(bk){bk.click();return}if(!['home','welcome'].includes(S.scr)){go(S.user?'home':'welcome');return}App.exitApp()}));
 import('@capacitor/status-bar').then(({StatusBar,Style})=>{StatusBar.setStyle({style:Style.Light}).catch(()=>{});StatusBar.setBackgroundColor({color:'#FFFFFF'}).catch(()=>{})}).catch(()=>{});
 document.documentElement.classList.add('native');
}
$('phone').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.matches('.xc[data-a=open]'))ev.target.click()});
}

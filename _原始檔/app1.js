'use strict';
/* ---------- 工具 ---------- */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dnum=s=>{const[a,b,c]=s.split('-').map(Number);return Math.round(Date.UTC(a,b-1,c)/864e5)};
const today=()=>ymd(new Date());
const tnum=()=>dnum(today());
const nday=n=>new Date(n*864e5).toISOString().slice(0,10);
const md=s=>{const[,m,d]=s.split('-').map(Number);return `${m}/${d}`};
const WK='日一二三四五六';
const wk=s=>WK[new Date(dnum(s)*864e5).getUTCDay()];
const mmss=s=>`${Math.floor(s/60)}:${pad(Math.floor(s%60))}`;
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let a=hash(String(seed));return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const shuffle=(arr,seed)=>{const r=seed==null?Math.random:rng(seed),a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pct=(a,b)=>b?Math.round(a/b*100):0;
const IC={play:'<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3l12 7-12 7z"/></svg>',stop:'<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4h12v12H4z"/></svg>',rec:'<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/></svg>',back:'<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 3L14 4.5 8.5 10l5.500 5.500L12.500 17l-7-7z"/></svg>'};
const sayBtn=(t,label='播放發音')=>`<button class="iconbtn" data-a="say" data-t="${esc(t)}" aria-label="${label}">${IC.play}</button>`;
const TICK='✓',CROSS='✕';

/* ---------- 教材 ---------- */
const raw=id=>$('#d-'+id).textContent.replace(/\r/g,'').split('\n');
const V=[],UNITS=[],VMAP=new Map(),FORM=new Map();
raw('vocab').forEach(l=>{
 /* 主題後面可以加「|等級|分類」。等級 1＝中級（沒寫也是），2＝中高級 */
 if(l.startsWith('# ')){const[n,lv,c]=l.slice(2).split('|');UNITS.push({name:n.trim(),ids:[],lv:+(lv||1),c:c||''});return}
 const f=l.split('|');if(f.length<5)return;
 const [w,pos,zh,ex,exz,note]=f,i=V.length;
 const parts=[...ex.matchAll(/\*(.+?)\*/g)].map(m=>m[1]);
 V.push({i,w,pos,zh,ex,plain:ex.replace(/\*/g,''),exz,note:note||'',ans:parts.join(' '),phr:pos==='phr.',u:UNITS.length-1,lv:UNITS[UNITS.length-1].lv});
 UNITS[UNITS.length-1].ids.push(i);VMAP.set(w,i);
});
V.forEach(v=>{if(!v.phr)FORM.set(v.w.toLowerCase(),v.i)});
V.forEach(v=>{if(v.phr)return;const w=v.w.toLowerCase(),a=[v.ans.toLowerCase(),w+'s',w+'es'];
 if(v.pos==='v.'){a.push(w+'ed',w+'ing',w+'d',w.replace(/e$/,'ing'),w.replace(/y$/,'ied'),w.replace(/y$/,'ies'),w+w.slice(-1)+'ed',w+w.slice(-1)+'ing')}
 if(v.pos==='n.')a.push(w.replace(/y$/,'ies'));
 a.forEach(f=>{if(!FORM.has(f))FORM.set(f,v.i)})});

/* found 在文章裡幾乎都是 find 的過去式，不要點出「創立」 */
FORM.delete('found');
/* 基本字典：單字表以外的字，點了也看得到中文。一行是「字,變化形|中文」 */
const DIC=new Map(),DF=new Map(),CAP=new Map();
raw('dict').forEach(l=>{const[a,z]=l.split('|');if(!z)return;const[W0,...f]=a.split(','),w=W0.toLowerCase();DIC.set(w,z);if(w!==W0)CAP.set(w,W0);f.forEach(x=>DF.set(x,w))});
/* 查一個字，會自動還原變化形。回傳 {i}＝單字表的第幾個字，{w,zh}＝字典裡的字，查不到是 null */
const bare=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const look=t=>{const w0=t.toLowerCase(),w=bare(w0).replace(/’/g,"'").replace(/^['-]+|['-]+$/g,''),
 hit=x=>VMAP.has(x)&&FORM.has(x)?{i:FORM.get(x)}:DIC.has(x)?{w:CAP.get(x)||x,zh:DIC.get(x)}:DF.has(x)?{w:CAP.get(DF.get(x))||DF.get(x),zh:DIC.get(DF.get(x))}:FORM.has(x)?{i:FORM.get(x)}:null,c=[w0,w];
 if(/'(s|ll|d|re|ve|m)$/.test(w))c.push(w.replace(/'\w+$/,''));if(/n't$/.test(w))c.push(w.slice(0,-3));
 if(/s$/.test(w))c.push(w.slice(0,-1),w.slice(0,-2),w.replace(/ies$/,'y'));
 if(/ed$/.test(w))c.push(w.slice(0,-1),w.slice(0,-2),w.replace(/ied$/,'y'),w.replace(/(.)\1ed$/,'$1'));
 if(/ing$/.test(w))c.push(w.length>5?w.replace(/ing$/,'e'):'',w.slice(0,-3),w.replace(/(.)\1ing$/,'$1'));
 if(/er$/.test(w))c.push(w.slice(0,-1),w.slice(0,-2),w.replace(/ier$/,'y'),w.replace(/(.)\1er$/,'$1'));
 if(/est$/.test(w))c.push(w.slice(0,-2),w.slice(0,-3),w.replace(/iest$/,'y'),w.replace(/(.)\1est$/,'$1'));
 if(/ly$/.test(w))c.push(w.slice(0,-2),w.replace(/ily$/,'y'),w.replace(/y$/,'e'));
 for(const x of c){const r=x.length&&hit(x);if(r)return r}return null};
const lem=w=>{const r=look(w);return!r?w.toLowerCase():(r.i!=null?V[r.i].w:r.w).toLowerCase()};
/* 點到的字如果在片語裡，連片語一起說明。one's 可以是 my、your、his… */
const PHR=V.filter(v=>v.phr).map(v=>({i:v.i,l:v.w.split(' ').map(x=>x==="one's"?'*':lem(x))})).sort((a,b)=>b.l.length-a.l.length);
const phrAt=(ws,n)=>{const l=ws.map(lem),ok=(a,b)=>a==='*'?/^(my|your|his|her|its|our|their)$/.test(b):a===b;
 return PHR.find(p=>{for(let s=Math.max(0,n-p.l.length+1);s<=n&&s+p.l.length<=l.length;s++)if(p.l.every((x,k)=>ok(x,l[s+k])))return true})};
const VB=V.length,UB=UNITS.length;
/* 常考基本字、做題常見的字插隊先學：每學三個一般的字，就各學一個 */
const JUMP=[['常考基本字',1.5],['做題常見',2.5]].map(([t,x])=>{const u=UNITS.filter(u=>u.name.startsWith(t)&&u.lv<2).flatMap(u=>u.ids);return[new Map(u.map((i,k)=>[i,k])),x]}),turn=v=>{for(const[m,x]of JUMP)if(m.has(v.i))return m.get(v.i)*3+x;return v.i};

/* 重點整理。表頭前面有 * 的欄位可以遮住自己考自己 */
const NOTES=[];
raw('notes').forEach(l=>{if(l.startsWith('@@ ')){const[a,b,c,...h]=l.slice(3).split('|');NOTES.push({id:a,t:b,s:c,lv:/2$|^affix$|^link$/.test(a)?2:1,h:h.map(x=>x.replace('*','')),cv:h.map(x=>x[0]==='*'),r:[]})}else if(l.trim())NOTES[NOTES.length-1].r.push(l.split('|'))});

/* 前 20 課是中級，第 21 課起是中高級 */
const G=[],G1=20;
raw('grammar').forEach(l=>{
 if(l.startsWith('## ')){const[a,b]=l.slice(3).split('|');G.push({i:G.length,h:G.length>=G1,t:a,s:b,R:[],X:[],W:[],T:'',q:[]});return}
 const g=G[G.length-1],k=l.slice(0,2),r=l.slice(3);if(!g||!r)return;
 if(k==='R:')g.R.push(r);else if(k==='X:')g.X.push(r.split('|'));else if(k==='W:')g.W.push(r.split('|'));else if(k==='T:')g.T=r;
 else if(k==='Q:'){const f=r.split('|');g.q.push({id:`g${g.i}.${g.q.length}`,part:'gram',h:g.h,q:f[0],o:f.slice(1,5),e:f[5],g:g.i})}
});

const SETS={},QX={};
const PART={pic:'看圖辨義',qa:'問答',conv:'簡短對話',talk:'簡短談話',voc:'詞彙',clz:'段落填空',rc:'閱讀理解',gram:'文法'};
const LP=['pic','qa','conv','talk'],RP=['voc','clz','rc'],LP2=LP.slice(1);
/* 中高級的題目另外記，代號後面加 2。題組代號 h 開頭＝中高級 */
const pk=q=>q.part+(q.h?'2':''),PN=p=>PART[p.replace('2','')];
const parseSets=(id)=>{let s=null,q=null,ctx=null,fresh=true,tab=null;
 raw(id).forEach(l=>{
  if(l.startsWith('@@ ')){const[a,b,c,d]=l.slice(3).split('|');s={id:a.trim(),h:a[0]==='h',part:b,t:c,use:d,q:[],P:[],H:''};SETS[s.id]=s;q=null;ctx=null;fresh=true;return}
  if(!s||!l.trim())return;
  let m;
  /* D: 是印在題本上的表格，接在後面的那一題用。第一行 =標題，第二行是表頭 */
  if(m=l.match(/^D: ?(.*)/)){(tab=tab||[]).push(m[1].split('|'));return}
  if(m=l.match(/^([WM]): ?(.*)/)){if(fresh||!ctx||!ctx.lines){ctx={lines:[],tab};tab=null;fresh=false}ctx.lines.push([m[1],m[2]]);return}
  if(m=l.match(/^T: ?(.*)/)){ctx={talk:m[1],tab};tab=null;fresh=false;return}
  if(m=l.match(/^G: ?(.*)/)){ctx={pic:m[1].trim()};return}
  if(m=l.match(/^H: ?(.*)/)){s.H=m[1];return}
  if(m=l.match(/^P: ?(.*)/)){s.P.push(m[1]);return}
  if(m=l.match(/^Q: ?(.*)/)){q={id:`${s.id}.${s.q.length}`,part:s.part,h:s.h,set:s.id,q:m[1],o:[],e:'',ctx};s.q.push(q);if(!ctx||!ctx.pic)fresh=true;return}
  if(!q)return;
  if(m=l.match(/^\+ (.*)/)){q.o.unshift(m[1]);return}
  if(m=l.match(/^- (.*)/)){q.o.push(m[1]);return}
  if(m=l.match(/^E: ?(.*)/)){q.e=m[1];return}
  if(m=l.match(/^Z: ?(.*)/)){q.z=m[1];return}
 })};
parseSets('listening');parseSets('reading');
Object.values(SETS).forEach(s=>s.q.forEach(q=>QX[q.id]=q));
G.forEach(g=>g.q.forEach(q=>QX[q.id]=q));
/* 中文對照：文章一段對一段，題目一題一行。作答後才看得到 */
{let s=null,qz=false;raw('zh').forEach(l=>{if(l.startsWith('@@ ')){const k=l.slice(3).trim();qz=k==='q';s=SETS[k];if(s)s.C=[];return}
 if(!l.trim())return;if(!qz)return s?.C.push(l);const i=l.indexOf('|'),q=QX[l.slice(0,i)];if(q)q.tz=l.slice(i+1)})}
const drill=(p,h=false)=>Object.values(SETS).filter(s=>s.use==='drill'&&s.part===p&&s.h===!!h);

const WR=[],SP=[];
{let s=null;raw('writing').forEach(l=>{
 if(l.startsWith('@@ ')){const[a,b,c]=l.slice(3).split('|');s={id:a.trim(),h:a[0]==='h',k:b,t:c,S:[]};WR.push(s);return}
 if(!s||!l.trim())return;const k=l[0],r=l.slice(3);
 if(k==='S')s.S.push(r.split('|'));else s[k]=(k==='K'||k==='O'||k==='U')?r.split('｜'):r});
 s=null;raw('speaking').forEach(l=>{
 if(l.startsWith('@@ ')){const[a,b,c]=l.slice(3).split('|');s={id:a.trim(),h:a[0]==='h',k:b,t:c,Q:[]};SP.push(s);return}
 if(!s||!l.trim())return;const k=l[0],r=l.slice(3);
 if(k==='Q')s.Q.push(r.split('|'));else s[k]=k==='N'||k==='O'?r.split('｜'):r.trim()});
}
/* 口說問答一組太長，拆成 15 秒題和 30 秒題 */
SP.filter(s=>s.k==='ans').forEach(s=>{const i=SP.indexOf(s);SP.splice(i,1,{...s,id:s.id+'a',t:s.t+'（15 秒題）',Q:s.Q.filter(q=>q[0]==='15')},{...s,id:s.id+'b',t:s.t+'（30 秒題）',Q:s.Q.filter(q=>q[0]==='30')})});
const byId=(a,id)=>a.find(x=>x.id===id);

/* ---------- 考試日程(LTTC 2027 報名須知) ---------- */
const LR=[{d:'2027-05-08',a:'2027-02-01',b:'2027-03-12',r:'2027-05-25',sw:0},{d:'2027-08-14',a:'2027-05-10',b:'2027-06-14',r:'2027-09-03',sw:1},{d:'2027-11-06',a:'2027-07-26',b:'2027-09-14',r:'2027-11-26',sw:-1}];
const SW=[{d:'2027-07-17',a:'2027-04-26',b:'2027-05-28',r:'2027-08-24'},{d:'2027-11-13',a:'2027-08-16',b:'2027-09-20',r:'2027-12-23'}];
/* 中高級 */
const LRH=[{d:'2027-05-22',a:'2027-02-22',b:'2027-03-29',r:'2027-06-11',sw:0},{d:'2027-09-25',a:'2027-06-01',b:'2027-07-26',r:'2027-10-22',sw:1}];
const SWH=[{d:'2027-07-31',a:'2027-05-31',b:'2027-06-23',r:'2027-09-01'},{d:'2027-12-18',a:'2027-10-12',b:'2027-11-11',r:'2028-01-18'}];

/* ---------- 紀錄 ---------- */
const KEY='gept_mid_v1';
const blank=()=>({ver:1,start:today(),set:{exam:'2027-09-25',mins:60,rate:.95,theme:'auto',vf:'',vm:'',size:'m',auto:false},v:{},q:{},p:{},e:{},gone:0,g:{},s:{},w:{},sp:{},sm:{},nt:{},my:[],m:[],d:{},diag:null,cur:null,cw:null,rs:null,nh:0,a2:0,sf:[],init:false});
let S=blank(),memOnly=false;
const load=()=>{try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&j.ver===1){const b=blank();S={...b,...j,set:{...b.set,...j.set}}}}catch(e){memOnly=true}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){memOnly=true}};
load();
/* 目標等級：選的考試日期是中高級的場次，就是中高級 */
const hi=()=>LRH.some(x=>x.d===S.set.exam),LVN=()=>hi()?'中高級':'中級',lrs=()=>hi()?LRH:LR,sws=()=>hi()?SWH:SW;
/* 自己加的生字接在教材後面，複習紀錄和其他字一樣用「字」當索引 */
const loadMy=()=>{V.slice(VB).forEach(v=>{VMAP.delete(v.w);if(FORM.get(v.w.toLowerCase())===v.i)FORM.delete(v.w.toLowerCase())});V.length=VB;UNITS.length=UB;
 if(!S.my.length)return;const u={name:'我的生字',ids:[]};UNITS.push(u);
 S.my.forEach(m=>{const i=V.length,phr=m.w.includes(' '),re=new RegExp('\\b('+(m.f||m.w).replace(/[^\w ]/g,'\\$&')+(m.f?')\\b':'[a-z]*)'),'i'),has=re.test(m.ex||''),ex=has?m.ex.replace(re,'*$1*'):`*${m.w}*`;
  V.push({i,w:m.w,pos:phr?'phr.':'',zh:m.zh,ex,plain:ex.replace(/\*/g,''),exz:m.zh,note:'',ans:ex.match(/\*(.+?)\*/)[1],phr,u:UB,lv:1,my:1});u.ids.push(i);VMAP.set(m.w,i);if(!phr)FORM.set(m.w.toLowerCase(),i)})};
loadMy();
/* 做到一半的練習。手機切走 App 時網頁可能被關掉，回來要能接著做。只記最近一組，隔天以後就不接 */
const rsGet=k=>S.rs&&S.rs.k===k&&tnum()-S.rs.d<=1?S.rs:null;
const rsSet=(k,x)=>{S.rs={k,d:tnum(),...x};save()};
/* 做到一半的那一組：名稱、做了幾題、怎麼接回去。模擬考做到一半也算 */
const rsInfo=()=>{const r=S.rs&&tnum()-S.rs.d<=1?S.rs:null;
 if(r){const[k,x]=r.k.split(':'),l=r.q&&k!=='w'?r.q.map(y=>y[2]):r.a||[],n=k==='w'?r.at:l.filter(y=>y!=null).length,m=k==='w'?r.q.length:l.length,go_=h=>`data-a="go" data-h="${h}"`;
  if(n&&n<=m){if(k==='s'&&SETS[x])return{h:(LP.includes(SETS[x].part)?'listen/':'read/')+x,t:SETS[x].t,n,m,b:go_((LP.includes(SETS[x].part)?'listen/':'read/')+x)};
   if(k==='g'){const[i,j]=x.split('.');return G[i]&&{h:'grammar/'+i,t:G[i].t,n,m,b:`data-a="gquiz" data-i="${i}" data-k="${j}"`}}
   if(k==='mix')return{h:'grammar/mix',t:'文法混合 10 題',n,m,b:go_('grammar/mix')};
   if(k==='w')return{h:'vocab/'+x,t:x==='new'?'學新單字':'複習單字',n,m,b:go_('vocab/'+x)}}}
 const c=S.cur||S.cw,X=c&&(EX[c.id]||OX[c.id]);return X?{h:'mock/'+c.id,t:X.t,b:`data-a="go" data-h="mock/${c.id}"`}:null};
/* today：首頁的步驟裡已經看得到的，就不再重複 */
const rsH=today_=>{const r=rsInfo();return!r||(today_&&plan().some(s=>!s.done&&stepHash(s)===r.h))?'':`<div class="notice act go_"><p><b>做到一半</b>　${esc(r.t)}${r.m?`，做了 ${r.n} / ${r.m} 題`:''}</p><button class="btn sm main" ${r.b}>接著做</button></div>`};
const rsEnd=k=>{if(S.rs?.k===k){S.rs=null;save()}};
const day=()=>S.d[today()]||(S.d[today()]={sec:0,plan:null});
/* 今天的累計：n 新學的字、v 複習的字、q 做的題目、c 答對的題目 */
const tally=k=>{const d=day();d[k]=(d[k]||0)+1};
/* 不方便出聲：今天的聽力和口說換成安靜的練習，單字也不自動播放 */
const quiet=()=>!!S.d[today()]?.quiet;
const auto=(l,o)=>quiet()?setTimeout(()=>o?.end?.(),900):speak(l,o);
const daysTo=d=>dnum(d)-tnum();

/* ---------- 語音 ---------- */
const HOSTED=/\.github\.io$|^localhost$/.test(location.hostname);
const PHONE=/Android|iPhone|iPad/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
/* iPhone 會列出一些搞笑或機器人聲音，不要自動選到 */
const ODD=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa/i;
const TTS={F:null,M:null,Z:null,all:[],tok:0,on:false,u:null};
const FN=/zira|aria|jenny|samantha|susan|hazel|ava|emma|michelle|google us english|female/i,MN=/david|mark|guy|george|andrew|brian|christopher|aaron|evan|nathan|reed|eddy|daniel|uk english male/i;
const voices=()=>{if(!('speechSynthesis'in window))return;const zs=speechSynthesis.getVoices().filter(v=>/^zh/i.test(v.lang)&&!/HK|yue/i.test(v.lang));TTS.Z=zs.find(v=>/TW|Hant/i.test(v.lang))||zs[0]||null;const a=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)&&!ODD.test(v.name));if(!a.length)return;
 TTS.all=a;const us=a.filter(v=>/US/i.test(v.lang)),pool=us.length?us:a,by=n=>a.find(v=>v.name===n);
 TTS.F=by(S.set.vf)||pool.find(v=>/google us english/i.test(v.name))||pool.find(v=>FN.test(v.name))||pool[0];
 TTS.M=by(S.set.vm)||a.find(v=>/uk english male/i.test(v.name)&&/google us/i.test(TTS.F.name))||pool.find(v=>MN.test(v.name)&&v!==TTS.F)||pool.find(v=>v!==TTS.F)||a.find(v=>v!==TTS.F)||TTS.F};
if('speechSynthesis'in window){voices();speechSynthesis.onvoiceschanged=voices}
const hush=()=>{TTS.tok++;TTS.on=false;try{speechSynthesis.cancel()}catch(e){}$$('[data-st]').forEach(e=>e.textContent=e.dataset.st)};
const splitS=t=>{const k='\u0001';return t.replace(/\b(Mr|Mrs|Ms|Dr|P\.E|a\.m|p\.m)\./g,'$1'+k).split(/(?<=[.?!])["”]?\s+/).map(x=>x.replaceAll(k,'.')).filter(Boolean)};
/* list: [{t,v:'F'|'M'} 或 {pause:毫秒}] */
const speak=(list,{rate,end}={})=>{
 hush();
 if(!('speechSynthesis'in window)){toast(PHONE?'這個瀏覽器沒有語音功能，請改用 Chrome 或 Safari':'這個瀏覽器沒有語音功能，請改用 Edge');end&&end();return}
 if(!TTS.all.length)voices();
 if(!TTS.all.length&&performance.now()>2500){toast(PHONE?'手機還沒有英文語音。到手機設定搜尋「文字轉語音」，安裝英文':'這個瀏覽器沒有英文語音，請改用 Edge 開啟');TTS.on=true;const k=TTS.tok;setTimeout(()=>{if(k===TTS.tok){TTS.on=false;end&&end()}},900);return}
 const tok=TTS.tok,rt=(rate||1)*S.set.rate,q=[];
 /* Edge 的自然語音每播一段結尾都有空白，所以同一人的話合併播；其他語音太長會中斷，所以逐句播 */
 const nat=/Natural/.test(TTS.F?.name||'')&&/Natural/.test(TTS.M?.name||'');
 list.forEach(x=>{if(x.pause)return q.push(x);if(nat){const l=q[q.length-1];if(l&&!l.pause&&l.v===x.v&&(l.t+x.t).length<600)l.t+=' '+x.t;else q.push({t:x.t,v:x.v})}else splitS(x.t).forEach(t=>q.push({t,v:x.v}))});
 TTS.on=true;let i=0;
 const next=()=>{if(tok!==TTS.tok)return;if(i>=q.length){TTS.on=false;end&&end();return}
  const x=q[i++];if(x.pause){setTimeout(next,x.pause);return}
  const u=new SpeechSynthesisUtterance(x.t),z=x.v==='Z',v=z?TTS.Z:x.v==='M'?TTS.M:TTS.F;u.lang=z?'zh-TW':'en-US';if(v){u.voice=v;u.lang=v.lang}u.rate=z?1:rt;
  if(TTS.F===TTS.M&&!z)u.pitch=x.v==='M'?.75:1.1;
  TTS.u=u;let ok=false;const fin=()=>{if(ok)return;ok=true;clearTimeout(w);setTimeout(next,180)};
  const w=setTimeout(fin,5000+x.t.length*170/rt);u.onend=fin;u.onerror=fin;speechSynthesis.speak(u)};
 setTimeout(next,60);
};

/* ---------- 提示 ---------- */
/* undo：給一顆「復原」按鈕，畫面往下走就收起來 */
let toastT,UNDO=null;const toastOff=()=>{UNDO=null;$('#toast').hidden=true};
const toast=(t,undo)=>{const e=$('#toast');e.textContent=t;UNDO=undo||null;if(undo)e.insertAdjacentHTML('beforeend','<button data-a="undo">復原</button>');e.hidden=false;clearTimeout(toastT);toastT=setTimeout(toastOff,undo?7000:3200)};
const main=()=>$('#main');
const popOff=()=>{$('#pop').hidden=true;$$('.tw.on,.gl.on').forEach(e=>e.classList.remove('on'))};
const show=(html,keep)=>{main().innerHTML=html;popOff();findOff();if(!keep)scrollTo(0,0);nav();
 const on=!!P||!!$('.prog,.exambar,[data-do]',main());document.body.classList.toggle('doing',on);document.body.classList.toggle('home',cx==='today');LEAF=on||!!$('.fin',main());hdFit();awake(on)};
/* 窄畫面：把頁名、等級切換、返回鍵放進頁首那一排，內容早一點出現。放不下就先拿掉旗子，再放不下就照舊（style.css 的 .hd） */
const NAR=matchMedia('(max-width:820px)');
const hdFit=()=>{const b=document.body.classList;b.remove('hd','hdn');if(!NAR.matches||b.contains('doing')||b.contains('home'))return;
 const h=$('#main>.ph h1'),l=h||$('#main>.topn .back,#main>.back'),e=$('#main>.ph .lvs,#main>.topn span:not(:empty)');if(!l)return;
 const w=x=>{const g=document.createRange();g.selectNodeContents(x);return g.getBoundingClientRect()},R=x=>x.getBoundingClientRect(),ok=()=>{const f=R($('#fbtn')).left;return w(l).right+8<=(e?R(e).left:f)&&(!e||R(e.lastElementChild).right<=f+1)};
 b.add('hd');if(!h)b.add('hdn');if(ok())return;b.add('hdn');if(!ok())b.remove('hd','hdn')};
NAR.addEventListener('change',hdFit);addEventListener('resize',hdFit);
/* 做題時不要讓手機螢幕自己關掉，關掉聽力就斷了 */
let WL=null,wlOn=false;
const awake=async on=>{wlOn=on;if(!on){WL?.release().catch(()=>{});WL=null;return}if(WL||!navigator.wakeLock||document.hidden)return;try{const l=await navigator.wakeLock.request('screen');if(!wlOn||WL)return l.release();WL=l;l.addEventListener('release',()=>{if(WL===l)WL=null})}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&wlOn)awake(true)});
/* 第三個參數：這一頁是在練習，手機上收起底部選單 */
const backBtn=(h,t,on)=>`<button class="back" ${on?'data-do':''} data-a="go" data-h="${ORG||h}">${IC.back}${ORG?orgT():t}</button>`;
/* 從哪一頁進來做練習，離開就回那一頁。ORG 是最近看過的主要頁面 */
const MAINP=/^(today|progress|practice|exam|how|vocab(\/my)?|listen|read|grammar|write|speak|errors|mock|notes(\/\w+)?)$/;
let ORG='',LEAF=false;
const orgT=()=>({practice:'練習',notes:'重點',mock:'考試'}[ORG.split('/')[0]]||TT[ORG.split('/')[0]]);
/* 練習和練習之間不留上一頁，手機按「返回」會直接回到原本的頁面，不會又開始同一組 */
const go=h=>{if(location.hash==='#'+h)route();else if(LEAF)location.replace('#'+h);else location.hash=h};
/* 練習上方：離開、進度條、第幾題。fix：一定要回指定的那一頁 */
const progH=(i,n,h,fix)=>`<div class="prog"><button class="back" style="margin:0" data-a="go" data-h="${fix?h:ORG||h}">${IC.back}離開</button><div class="bar"><i style="width:${i/n*100}%"></i></div><span>${i+1} / ${n}</span></div>`;
/* 只在手機出現、只在電腦出現的字 */
const two=(d,m)=>`<span class="de">${d}</span><span class="mo">${m}</span>`;
const boxes=b=>`<span class="boxes" role="img" aria-label="熟悉度 ${b} / 6">${[1,2,3,4,5,6].map(i=>`<i class="${i<=b?'on':''}"></i>`).join('')}</span>`;

/* ---------- 單字排程 ---------- */
const GAP=[0,1,3,7,16,35,60];
const vs=i=>S.v[V[i].w];
/* k＝快篩時說會的字：排在最後，一天最多抽考 10 個 */
const dueWords=()=>{const a=V.filter(v=>{const s=vs(v.i);return s&&s.d<=tnum()}).sort((a,b)=>vs(a.i).d-vs(b.i).d||vs(a.i).b-vs(b.i).b).map(v=>v.i);return[...a.filter(i=>!vs(i).k),...a.filter(i=>vs(i).k).slice(0,10)]};
/* 中高級字的先後：每三個字配一個片語，比較冷門的主題排最後（時間不夠時，沒學到的就是這些） */
const LATE2=['天文地理與災害','製造與工程','戰爭與衝突','地理與天氣二','動物與植物二','物質與力學','烹飪與食物二','居家與工具二','衣著與外表二','藝術與音樂二','文學與語言二','宗教與傳統','運動與比賽二','選舉與政府','犯罪與警察二','照顧與心理','動詞：破壞與衝擊','動詞：手和身體的動作二','動詞：阻止與傷害','動詞：移動與轉動','形容詞：評價與特色三','形容詞與其他：書面用字','名詞：災難與困境','名詞：法律與社會三','名詞：自然與身體三','名詞：人物與職業三'],
 TURN2=(()=>{const g=f=>UNITS.filter(u=>u.lv===2&&f(u)).flatMap(u=>u.ids),ph=u=>u.name.includes('片語：'),lt=u=>LATE2.includes(u.name),p=g(ph),n=g(u=>!ph(u)&&!lt(u)),o=[];while(p.length||n.length)o.push(...n.splice(0,3),...p.splice(0,1));return new Map([...o,...g(lt)].map((i,k)=>[i,k]))})();
/* 還沒學的字，照要學的順序。快篩時說不會的排最前面；目標是中高級時，每兩個中級字配一個中高級字 */
const newWords=()=>{const un=V.filter(v=>!vs(v.i)),sf=new Set(S.sf),a=un.filter(v=>v.lv<2).sort((x,y)=>turn(x)-turn(y)),b=hi()?un.filter(v=>v.lv===2).sort((x,y)=>TURN2.get(x.i)-TURN2.get(y.i)):[],o=[];
 while(a.length||b.length)o.push(...a.splice(0,2),...b.splice(0,1));const i=o.map(v=>v.i);
 return sf.size?[...i.filter(x=>sf.has(V[x].w)),...i.filter(x=>!sf.has(V[x].w))]:i};
/* 目標範圍內的字 */
const goalV=()=>hi()?V:V.filter(v=>v.lv<2||vs(v.i));
/* 下次複習會落在考試之後的字，改排到考前三週，而且分散開，不要全擠在考前兩天 */
const setBox=(i,b)=>{const e=daysTo(S.set.exam);let g=GAP[b];if(e>23&&g>e-2)g=e-2-hash(V[i].w)%21;S.v[V[i].w]={...(vs(i)||{r:0,w:0}),k:undefined,b,d:tnum()+g};if(S.sf.includes(V[i].w))S.sf=S.sf.filter(w=>w!==V[i].w)};
const newQuota=()=>{const n=newWords().length,d=daysTo(S.set.exam)-14;if(!n||d<=0)return 0;const a=Math.ceil(n/d);return Math.min(n,Math.max({30:5,60:8,90:12}[S.set.mins]||6,Math.min(a,(hi()?{30:8,60:15,90:22}:{30:6,60:11,90:18})[S.set.mins]||8)))};
/* 一天最多複習幾個字：跟每天練習時間走，不讓複習吃掉其他練習 */
const rcap=()=>({30:45,60:75,90:100}[S.set.mins]||60);
const dueN=()=>Math.min(dueWords().length,rcap());
/* 一天最多重做幾題錯題 */
const ecap=()=>({30:6,60:8,90:12}[S.set.mins]||8);
const dueErr=()=>Object.keys(S.e).filter(k=>QX[k]&&S.e[k].d<=tnum());

/* ---------- 作答紀錄 ---------- */
const record=(q,ok,o={})=>{
 const r=S.q[q.id]||(S.q[q.id]={n:0,c:0});r.n++;if(ok)r.c++;r.d=tnum();r.ok=ok;tally('q');if(ok)tally('c');
 const p=S.p[pk(q)]||(S.p[pk(q)]={h:''});p.h=(p.h+(ok?1:0)).slice(-40);
 if(o.err==='free'){if(!ok&&S.e[q.id]){S.e[q.id].k=0;S.e[q.id].d=tnum()+1}}
 else if(o.err){const e=S.e[q.id];if(e){if(ok){e.k++;e.d=tnum()+[1,3,7][e.k]||7;if(e.k>=3){delete S.e[q.id];S.gone++}}else{e.k=0;e.d=tnum()+1}}}
 else if(!ok)S.e[q.id]={d:tnum()+1,k:0,y:S.e[q.id]?.y||'',a:today()};
 save()};
const acc=p=>{const h=S.p[p]?.h||'';return{n:h.length,v:pct([...h].filter(x=>x==='1').length,h.length)}};

/* ---------- 每日路徑 ---------- */
/* 看表格、雙篇長文和整句選項是官方例題有的形式，編號在後面也提早排 */
const EARLY={'l-conv9':2.5,'l-talk9':2.5,'l-conv10':5.5,'l-talk10':5.5,'r-rc17':2.5,'r-rc18':4.5,'r-rc19':6.5,'r-rc20':8.5,'r-clz13':3.5,'r-clz14':5.5};
const weakFirst=(sets)=>{ /* 先沒做過的，再輪流；弱的題型優先 */
 const score=s=>{const r=S.s[s.id];const a=acc(pk(s));return (r?r.n*1000+(r.d-tnum()+400)/10:0)+(a.n>=5?a.v/10:6)+(EARLY[s.id]||Number(s.id.match(/\d+$/)?.[0]||1))*2};
 return [...sets].sort((a,b)=>score(a)-score(b))[0]};
const nextIn=(list,rec)=>[...list].sort((a,b)=>(rec[a.id]?rec[a.id].n*1e6+rec[a.id].d:0)-(rec[b.id]?rec[b.id].n*1e6+rec[b.id].d:0))[0];
/* 目標是中高級時，每種題型先做中級：最近答對七成以上，或中級全做過，就換成中高級。中高級都做過一次後，回頭補還沒做的中級題組。中高級沒有看圖辨義 */
const up=p=>{const a=acc(p);return hi()&&((a.n>=10&&a.v>=70)||drill(p).every(s=>S.s[s.id]))};
const lvSets=p=>{const h=drill(p,1);return hi()&&p==='pic'?[]:!up(p)?drill(p):h.every(s=>S.s[s.id])?[...h,...drill(p)]:h};
const OUT2=['ws1','hsq1a','hwp1','hsp1','ws2','hsd1','hsq1b','hwp2','ws3','hsd2','hsq2a','ws4','hsp2','hwp3','hsq2b','ws5','hsd3','hwp4','hsq3a','ws6','hsd4','hsp3','hwp5','hsq3b','ws7','hsd5','hwp6','hsq4a','ws8','hsd6','hsp4','hwp7','hsq4b','ws9','hsd7','hwp8','ws10','hsd8',
 'hws1','hsq5a','hwp9','hsp5','hws2','hsd9','hsq5b','hwp10','hws3','hsd10','hsq6a','hwp11','hsp6','hws4','hsq6b','hwp12','hsd11','hws5','hsq7a','hwp13','hws6','hsd12','hsq7b','hwp14',
 'hws7','hsq8a','hwp15','hsp7','hws8','hsd13','hsq8b','hwp16','hws9','hsd14','hsq9a','hwp17','hsp8','hws10','hsd15','hsq9b','hwp18','hsd16'];
const isW=id=>/^h?w/.test(id),outs=()=>hi()?OUT2:OUT,essays=()=>WR.filter(w=>w.k==='essay'&&(hi()?w.h||/^we[12]$/.test(w.id):!w.h));
const OUT=['ws1','sr1','ws2','sq1a','ws3','sr2','wp1','sp1','ws4','sq1b','sr3','ws5','sq2a','wp2','sr4','ws6','sp2','sq2b','ws7','sr5','wp3','sq3a','ws8','sr6','sp3','wp4','sq3b','sr7','wp5','sq4a','sp4','sr8','wp6','sq4b','ws9','sq5a','wp7','sr9','sq5b','ws10','sr10','wp8','sq6a','sr11','wp9','sq6b','sr12'];
const outItem=id=>{const w=byId(WR,id),s=byId(SP,id);
 return w?{k:'write',id:w.id,t:'寫作：'+w.t,s:{sent:'5 句中翻英，寫完馬上對答案',pass:'一段中翻英',essay:w.h?'150 到 180 字，寫完對範文':'約 120 字，寫完對範文'}[w.k],m:{sent:8,pass:w.h?15:12,essay:w.h?35:25}[w.k]}
  :{k:'speak',id:s.id,t:'口說：'+s.t,s:{read:'聽示範、錄音、對照',ans:'聽題目，限時回答',desc:'30 秒準備，90 秒描述',disc:'準備 90 秒，說出看法和理由 90 秒'}[s.k],m:s.k==='disc'?8:6}};
const outStep=()=>{
 const wd=new Date().getDay(),t=tnum()-dnum(S.start),ess=nextIn(essays(),S.w);
 if((wd===0||(wd===6&&S.set.mins>30))&&t>=7&&(S.w[ess.id]?.d||0)<tnum()-5)return outItem(ess.id);
 return outItem(nextIn(outs().filter(id=>!quiet()||isW(id)).map(id=>({id})),{...S.w,...S.sp}).id)};
const listenStep=t=>{const all=LP.flatMap(lvSets),undone=all.some(s=>!S.s[s.id]);
 if(t%2===1&&Object.keys(S.v).length>=5||(!undone&&t%3))return{k:'dict',id:'dict',t:'聽力：聽寫 5 句',s:'用學過的單字例句，聽一句寫一句',m:8};
 const s=weakFirst(all);return{k:'set',id:s.id,t:'聽力：'+s.t,s:`${s.q.length} 題，先盲聽再看稿`,m:s.q.length*2}};
/* 每做完 4 次文法課，插一次混合練習：不知道考哪一課，才像正式考試 */
const mixStep=()=>({k:'mix',id:'mix',t:'文法：混合 10 題',s:'不同課混在一起，先判斷考什麼',m:8});
const gramStep=()=>{const n=Object.values(S.g).reduce((a,r)=>a+(r.n||0),0);if(Math.floor(n/4)>(S.s.mix?.n||0))return mixStep();
 const g=nextIn(G.filter(g=>hi()||!g.h).map(g=>({id:g.i})),S.g);return{k:'gram',id:g.id,t:'文法：'+G[g.id].t,s:'先看規則，再做 6 題',m:12}};
const readStep=()=>{const s=weakFirst(RP.flatMap(lvSets));return{k:'set',id:s.id,t:'閱讀：'+s.t,s:`${s.q.length} 題`,m:s.part==='voc'?8:s.h&&s.part==='rc'?10:7}};
/* 模擬考哪天做：最後一回在考前兩週。目標是中高級時，先用中級的三回看進度，再做中高級四回；時間不夠就少排幾回 */
const mockDates=()=>{const e=dnum(S.set.exam),s=dnum(S.start),a=Math.max(s+7,e-42),b=Math.max(a+7,e-28),o={};
 if(!hi())return{mock1:nday(a),mock2:nday(b),mock3:nday(Math.max(b+7,e-14))};
 [['mock1',168],['mock2',133],['mock3',98]].forEach(([k,n])=>{if(e-n>=s+14)o[k]=nday(e-n)});
 let d=[70,49,28,14].map(n=>e-n).filter(x=>x>=s+7);if(!d.length)d=[Math.max(s,Math.min(s+7,e-3))];
 d.forEach((x,i)=>o['hm'+(i+1)]=nday(x));return o};
/* 考試前分成幾個階段 */
const phase=()=>{const m=mockDates(),t=tnum(),a=dnum(S.start),e=dnum(S.set.exam),D=dnum,h=hi(),b=D(m[h?'hm1':'mock1']),c=D(h?m.hm4||m.hm3||m.hm2||nday(Math.max(D(m.hm1),e-14)):m.mock3),
 P0=h&&m.mock1?[{t:'打底',a,b:D(m.mock1),s:'先把中級的單字、文法和題型練穩，中高級的字一起開始學'},{t:'升級',a:D(m.mock1),b,s:'答對七成的題型換成中高級，中間用中級模擬考看進度'}]:[{t:h?'升級':'打底',a,b,s:'每天學新字，加上聽力、文法或閱讀，再寫或說一點'}];
 return[...P0,{t:'補弱',a:b,b:c,s:`做完${h?'中高級':''}第 1 回模擬考，優先練最弱的題型`},{t:'衝刺',a:c,b:e,s:'做最後一回模擬考，不學新字，只複習和清錯題'}].map(p=>({...p,st:t>=p.b?'past':t>=p.a?'on':''}))};
const mockDone=id=>S.m.some(m=>m.id===id);
const loud=s=>['dict','speak'].includes(s.k)||(s.k==='out'&&!isW(s.id))||(s.k==='set'&&LP.includes(SETS[s.id]?.part));
/* used：重新排的時候，今天已經花掉的分鐘數 */
const makePlan=(used=0)=>{
 const p=[],t=tnum()-dnum(S.start),M=S.set.mins,due=dueN(),nn=newQuota(),er=dueErr().length;
 /* 聽讀考完之後，改成全力準備說寫 */
 if(daysTo(S.set.exam)<0){const wd=new Date().getDay(),rec={...S.w,...S.sp},pc=c=>outItem(nextIn([...(c==='w'?essays():[]),...outs().filter(x=>isW(x)===(c==='w')).map(id=>({id}))],rec).id);
  if(wd===6||wd===0){const x=nextIn(Object.keys(OX).filter(x=>!!OX[x].h===hi()&&isW(x)===!!wd).map(id=>({id})),S.sm);p.push({k:'out',id:x.id,t:OX[x.id].t,s:OX[x.id].s,m:OX[x.id].m})}
  if(due)p.push({k:'review',id:'review',t:`複習 ${due} 個單字`,s:'寫作和口說也要用到這些字',m:Math.max(2,Math.ceil(due*.25))});
  const o1=p.find(x=>x.k==='out')?.id;if(!o1||!isW(o1))p.push(pc('w'));if(!o1||isW(o1))p.push(pc('s'));return quiet()?p.filter(x=>!loud(x)):p}
 if(!S.diag){p.push({k:'diag',id:'diag',t:'診斷測驗',s:'24 題，找出先補哪裡',m:20});if(nn)p.push({k:'new',id:'new',n:nn,t:`學 ${nn} 個新單字`,s:'看例句記，學完馬上考',m:Math.ceil(nn*.8)});return p}
 if(due)p.push({k:'review',id:'review',t:`複習 ${due} 個單字`,s:'先考快忘記的字',m:Math.max(2,Math.ceil(due*.25))});
 if(nn)p.push({k:'new',id:'new',n:nn,t:`學 ${nn} 個新單字`,s:'看例句記，學完馬上考',m:Math.ceil(nn*.8)});
 if(er)p.push({k:'err',id:'err',t:`重做 ${Math.min(er,ecap())} 題錯題`,s:'連續答對 3 次就移除',m:Math.min(er,ecap())});
 /* 剛做完一回就先休息幾天；中高級模擬考時間到了，就不再補中級的 */
 const md_=mockDates(),dm=Object.keys(md_).filter(x=>md_[x]<=today()),mk=S.m.some(m=>m.id!=='diag'&&tnum()-dnum(m.d)<4)?null:dm.filter(x=>!dm.includes('hm1')||x[0]==='h').find(x=>!mockDone(x));
 if(mk){const n=EX[mk].h?40:35;p.push({k:'mock',id:mk,t:EX[mk].t,s:`聽力 ${n} 題＋閱讀 ${n} 題，照正式時間`,m:EX[mk].h?90:80});return p.filter(x=>x.k==='mock'||x.k==='review').reverse()}
 const qt=quiet(),L=()=>qt?readStep():listenStep(t),study=()=>t%2&&!qt?readStep():gramStep();
 const big=M>60&&!qt?(a=>[{k:'set',id:a.id,t:'聽力：'+a.t,s:`${a.q.length} 題，先盲聽再看稿`,m:a.q.length*2},gramStep(),outStep(),readStep(),{k:'dict',id:'dict',t:'聽力：聽寫 5 句',s:'用學過的單字例句，聽一句寫一句',m:8}])(weakFirst(LP.flatMap(lvSets))):[L(),study(),outStep()];
 /* 聽力、文法或閱讀、寫作或口說，每天換一種先排，排到設定的時間為止。寫作文那天不重做錯題 */
 const k=M>60?t%5:t%3,q=[...big.slice(k),...big.slice(0,k)],es=q.find(x=>x.m>=25);if(es){const i=p.findIndex(x=>x.k==='err');if(i>=0)p.splice(i,1);q.splice(q.indexOf(es),1);q.unshift(es)}
 let sum=used+p.reduce((a,x)=>a+x.m,0),c=0;q.forEach(x=>{if(!c||sum+x.m<=M+4){p.push(x);sum+=x.m;c++}});
 return p};
const plan=()=>{const d=day();if(!d.plan){d.plan=makePlan();save()}return d.plan};
const replan=()=>{const d=day(),done=(d.plan||[]).filter(x=>x.done);d.plan=[...done,...makePlan(done.filter(x=>x.k==='review'||x.k==='err').reduce((a,x)=>a+x.m,0)).filter(x=>!done.some(y=>(y.k===x.k||y.k+x.k==='mixgram'||y.k+x.k==='grammix')&&(y.id===x.id||['write','speak','set','gram','mix','dict'].includes(x.k))))];save()};
const stepHash=s=>({diag:'mock/diag',review:'vocab/review',new:'vocab/new',err:'errors/run',mock:'mock/'+s.id,dict:'listen/dict',gram:'grammar/'+s.id,mix:'grammar/mix',out:'mock/'+s.id,write:'write/'+s.id,speak:'speak/'+s.id,set:(LP.includes(SETS[s.id]?.part)?'listen/':'read/')+s.id}[s.k]);
const markStep=(k,id)=>{const p=plan(),x=p.find(s=>!s.done&&s.k===k&&(id==null||String(s.id)===String(id)));if(x){x.done=1;save()}};
const nextStep=()=>plan().find(s=>!s.done);
/* 每個練習結束都用同一個收尾畫面 */
const finish=({t,big,sub='',body='',back,backT})=>{hush();P=null;const n=nextStep(),p=plan(),dn=p.filter(s=>s.done).length,own=back.includes('/')||!ORG,bh=own?back:ORG,bt=own?backT:'回'+orgT();
 show(`<section class="panel fin"><h1>${t}</h1>${big?`<p class="score">${big}</p>`:''}${sub?`<p class="gray">${sub}</p>`:''}${p.length?`<div class="tdp"><div class="bar"><i class="${n?'':'g1'}" style="width:${dn/p.length*100}%"></i></div><span>${n?`今天做完 ${dn} / ${p.length} 步`:'今天的練習都做完了'}</span></div>`:''}</section>${body}
 <div class="actions">${n?`<button class="btn main big" data-a="go" data-h="${stepHash(n)}" data-primary>下一步：${esc(n.t)}</button>`:`<button class="btn main big" data-a="go" data-h="today" data-primary>回今天</button>`}
 ${!n&&bh==='today'?'':`<button class="btn" data-a="go" data-h="${bh}">${bt}</button>`}</div>`)};

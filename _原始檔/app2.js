/* ---------- 選單 ---------- */
/* 五個主選單：[網址, 名稱, 屬於它的頁面, 標題旁邊的分頁] */
const SEC=[['today','今天',['today','progress'],[['today','今天的練習'],['progress','進度']]],
 ['vocab','單字',['vocab'],[['vocab','依主題'],['vocab/play','邊聽邊記'],['vocab/my','我的生字']]],
 ['practice','練習',['practice','listen','read','grammar','write','speak','errors'],[['listen','聽力'],['read','閱讀'],['grammar','文法'],['write','寫作'],['speak','口說'],['errors','錯題本']]],
 ['notes','重點',['notes'],[]],
 ['mock','考試',['mock','exam','how'],[['mock','模擬考'],['exam','考試資訊'],['how','怎麼學']]]];
const TT={today:'今天',progress:'進度',vocab:'單字',practice:'練習',listen:'聽力',read:'閱讀',grammar:'文法',write:'寫作',speak:'口說',errors:'錯題本',notes:'重點整理',mock:'模擬考',exam:'考試資訊',how:'怎麼學',settings:'設定'};
/* 選單圖示：單色線條，顏色跟著文字走 */
const NI={today:'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',vocab:'M8 4h11a1 1 0 0 1 1 1v11M5 8h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM7.500 17l2.500-6 2.500 6M8.300 15.200h3.400',practice:'M4 20l1-4.500L16 4.500 19.500 8 8.500 19zM13.500 7L17 10.500M13 20h7',grammar:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',listen:'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z',read:'M12 6.500C10 5 7 4.500 3 4.500v13c4 0 7 .5 9 2 2-1.500 5-2 9-2v-13c-4 0-7 .5-9 2zM12 6.500v13',write:'M4 20l1-4.500L16 4.500 19.500 8 8.500 19zM13.500 7L17 10.500',speak:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6',notes:'M6 4h12v16l-6-4-6 4z',errors:'M4 12a8 8 0 1 0 8-8 8.600 8.600 0 0 0-6 2.500L4 8.500M4 4v4.500h4.500',mock:'M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9v4l2.800 1.800M9.500 2h5',settings:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',close:'M6 6l12 12M18 6L6 18',add:'M12 5v14M5 12h14',sift:'M4 5h16l-6 7.500V19l-4-2v-4.500z',find:'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500L20.500 20.500'};
const ni=k=>`<svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="${NI[k]}"/></svg>`;
/* 標誌：牛仔布上縫一個 E */
$('#la').innerHTML=LA;
$('#top').innerHTML=`<div class="tin"><a class="brand" href="#today" aria-label="英檢學習，回今天">${FLAG}<span>英檢學習</span></a><nav id="nav" aria-label="主選單"></nav>
 <form id="sf" data-f="find" role="search">${ni('find')}<input id="vq" placeholder="查單字、文法、重點" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="查詢"></form>
 <button class="hb" id="fbtn" data-a="find" aria-label="查詢">${ni('find')}</button><button class="hb" id="fx" data-a="findx" aria-label="關閉查詢">${ni('close')}</button><a class="hb set" href="#settings" aria-label="設定">${ni('settings')}</a></div>`;
$('#find').innerHTML='<div id="vres" aria-live="polite"></div>';
const secOf=c=>SEC.find(s=>s[2].includes(c));
const nav=()=>{const c=(location.hash.slice(1)||'today').split('/')[0],s=secOf(c),n={vocab:dueN()||''};
 $('#nav').innerHTML=SEC.map(([h,t])=>`<a href="#${h}" ${s?.[0]===h?'aria-current="page"':''}>${ni(h)}<span class="t">${t}</span>${n[h]?`<span class="n" title="今天到期">${n[h]}</span>`:''}</a>`).join('');
 $('.set').toggleAttribute('aria-current',c==='settings');if(c==='settings')$('.set').setAttribute('aria-current','page')};
/* 查詢：在頁首，每一頁都能用，不用離開正在看的地方 */
const findOn=()=>{document.body.classList.add('finding');$('#vq').focus({preventScroll:true});if(PHONE)scrollTo(0,0);findUp()};
const findOff=()=>{document.body.classList.remove('finding');$('#find').hidden=true};
const findUp=()=>{vSearch();$('#find').hidden=!VQ.trim()};

/* ---------- 共用：頁面標題、分頁籤、中英混排、線索標記 ---------- */
const TB={};
/* 標題＋同一類的分頁＋右邊的等級切換 */
const ph=lv=>{const s=secOf(cx)||SEC[0],h=location.hash.slice(1)||'today',e=dueErr().length;
 return`<div class="ph"><h1>${cx==='settings'?'設定':s[1]}</h1>${cx==='practice'||cx==='settings'||!s[3].length?'':`<nav class="sub" aria-label="${s[1]}">${s[3].map(([k,t])=>`<a href="#${k}" ${k===h||(k===cx&&!s[3].some(x=>x[0]===h))?'aria-current="page"':''}>${t}${k==='errors'&&e?`<small>${e}</small>`:''}</a>`).join('')}</nav>`}${lv?lvH():''}</div>`};
/* 長清單切成一段 10 項，一次只看一段 */
const SEG=10;
/* 一段 10 個；最後只多一兩個就併進前一段，不另外開一段 */
const segN=n=>Math.max(1,Math.ceil((n-2)/SEG)),segE=(n,i)=>i+1<segN(n)?(i+1)*SEG:n;
const segH=(key,n,cur,f=()=>'')=>{const k=segN(n),a=[...Array(k)].map((_,i)=>[i,`${i*SEG+1}–${segE(n,i)}`]);return k<2?'':`<div class="seg segs" role="group" aria-label="第幾段">${a.map(([i,t])=>`<button data-a="tab" data-k="${key}" data-v="${i}" aria-pressed="${i===cur}">${t}${f(i)}</button>`).join('')}</div>${k>4?pickH('tab:'+key,cur,a.map(([i,t])=>[i,`第 ${t} 項`,f(i)&&'背好了']),'第幾段'):''}`};
const segCut=(a,cur)=>segN(a.length)<2?a:a.slice(cur*SEG,segE(a.length,cur));
const tabsH=(key,cur,items)=>`<div class="tabs" role="group">${items.map(([v,t,c])=>`<button data-a="tab" data-k="${key}" data-v="${v}" aria-pressed="${String(v)===String(cur)}">${t}${c?`<small>${c}</small>`:''}</button>`).join('')}</div>`;
/* 左邊選分類、右邊看內容。手機上分類排在上面 */
const sideH=(tabs,body)=>`<div class="side">${tabs}<section class="panel">${body}</section></div>`;
/* 分類很多時，手機改用下拉選單，不讓按鈕佔掉半個畫面。p：tab:代號＝同一頁換內容，go:網址＝換頁 */
const pickH=(p,cur,items,label,grp)=>{const o=l=>l.map(([v,t,c])=>`<option value="${v}" ${String(v)===String(cur)?'selected':''}>${t}${c?`（${c}）`:''}</option>`).join('');return`<select class="pk" data-p="${p}" aria-label="${label}">${grp?items.map(([g,l])=>`<optgroup label="${g}">${o(l)}</optgroup>`).join(''):o(items)}</select>`};
/* 題組名稱「中高級問答 3：工作與電話」拆成編號和名稱，清單不用每一列都重複題型 */
const nameOf=(t,d='綜合練習')=>{const m=t.match(/^(.*?) ?(\d+)(?:：(.+))?$/);return m?{no:m[2],t:m[3]||d}:{no:'',t}};
const rowH=(h,no,t,r,nx)=>`<li><a href="#${h}"><b class="no">${no}</b><span class="t">${t}</span>${nx?'<span class="nx">先做</span>':''}<span class="r">${r}</span></a></li>`;
/* 上一課、下一課 */
const topN=(back,a,b,u)=>`<div class="topn">${back}<span>${a?`<a href="#${a}">上一${u}</a>`:''}${b?`<a href="#${b}">下一${u}</a>`:''}</span></div>`;
/* 並排的卡片 */
/* m：手機版的一行說明。to：點標題去哪裡，手機上點整張卡都可以 */
const dk=({ic,t,s,m='',to='',first,body='',btn=''})=>`<section class="dk ${first?'first':''}"><div class="dkh"><span class="bx">${ni(ic)}</span><h2>${to?`<a href="#${to}">${t}</a>`:t}</h2><small>${s}</small></div><p class="dkm mo">${m}</p>${body}${btn}</section>`;
const enH=s=>String(s).split(/([A-Za-z][^\u2e80-\u9fff\uff00-\uffef…＋：；，、（）「」]*)/).map((x,i)=>i%2?`<span class="en">${esc(x)}</span>`:esc(x)).join('');
const clueH=s=>s.split(/\*(.+?)\*/).map((x,i)=>i%2?`<mark>${enH(x)}</mark>`:enH(x)).join('');
const ruleH=r=>{const k=r.indexOf('：');return k<0?`<div class="rule one"><span>${clueH(r)}</span></div>`:`<div class="rule"><b>${enH(r.slice(0,k).replace(/\*/g,''))}</b><span>${clueH(r.slice(k+1))}</span></div>`};
const tipOf=(t,h)=>NOTES.find(n=>n.id===(h?'types2':'types')).r.find(r=>r[0]===t);
/* 中級、中高級的切換。按了就全部頁面一起換；從「今天」打開某一題，只有那一頁跟著那一題的等級 */
const LK=()=>'lv:'+cx,curH=()=>{const o=TB[LK()]||TB.lv;return o?o==='2':hi()},setH=h=>TB[LK()]=h?'2':'1';
const lvH=()=>`<div class="seg lvs" role="group" aria-label="等級">${[['1','中級'],['2','中高級']].map(([v,t])=>`<button data-a="lv" data-v="${v}" aria-pressed="${curH()===(v==='2')}">${t}</button>`).join('')}</div>`;
/* done：做過這種題型，手機上先收起來，要看再點開 */
/* 每種題型先背哪幾張重點表 */
const REL={問答:['','sound2,tone2'],簡短對話:['','scene2,ask2'],簡短談話:['','scene2,ask2'],詞彙:['conf','colo2,fam2'],段落填空:['prep,verb','link,prep2'],閱讀理解:['para','ask2,para2'],中譯英:['wsent','wsent2,werr2'],引導寫作:['','idea2,chk2'],英文作文:['wsent',''],回答問題:['ssent','ssent2,mail2'],看圖敘述:['ssent','pic2'],申述:['','idea2,ssent2']};
const relH=(t,h)=>{const l=(REL[t]?.[h?1:0]||'').split(',').filter(Boolean).map(i=>NOTES.find(n=>n.id===i));return l.length?`<p><b>先背</b><span>${l.map(n=>`<a href="#notes/${n.id}">${n.t}</a>`).join('、')}</span></p>`:''};
const tipH=(t,h,done)=>{const r=tipOf(t,h);return r?`<details class="tip" ${done&&NAR.matches?'':'open'}><summary class="mo">這種題型怎麼做</summary><p><b>先做</b><span>${esc(r[2])}</span></p><p><b class="orange">小心</b><span>${esc(r[3])}</span></p>${relH(t,h)}</details>`:''};
const scoreH=(c,n)=>c==null?'<span>還沒做</span>':`<b class="${c/n>=.8?'green':''}">${c} / ${n}</b>`;

/* ---------- 今天 ---------- */
const weekH=()=>{const t=tnum(),w0=t-(new Date().getDay()+6)%7,ds=[...Array(7)].map((_,i)=>{const d=w0+i;return{d,m:Math.round((S.d[nday(d)]?.sec||0)/60)}}),ok=ds.filter(x=>x.m>=5).length;
 return`<section class="panel"><h2>這週練了 ${ok} 天</h2><ol class="wk7">${ds.map((x,i)=>`<li class="${x.m>=5?'ok':''} ${x.d===t?'on':''}" title="${md(nday(x.d))}：${x.m} 分鐘"><i>${x.m>=5?TICK:''}</i><small>${'一二三四五六日'[i]}</small></li>`).join('')}</ol><p class="gray small">一天練滿 5 分鐘就打勾。這週共 ${ds.reduce((a,x)=>a+x.m,0)} 分鐘。</p></section>`};
const routeH=()=>{const ps=phase(),on=ps.find(p=>p.st==='on'),t=tnum();
 return`<section class="panel"><h2>到考試的路線</h2><ol class="steps">${ps.map(p=>`<li class="${p.st}"><b>${p.st==='past'?TICK+' ':''}${p.t}</b><small>到 ${md(nday(p.b))}</small><div class="bar"><i style="width:${p.st==='past'?100:p.st==='on'?Math.max(4,(t-p.a)/Math.max(1,p.b-p.a)*100):0}%"></i></div></li>`).join('')}</ol>${on?`<p class="gray small">${on.s}。</p>`:''}</section>`};
/* 倒數：直接寫在風景的天空上 */
const cntH=(t,n,d)=>`<div class="cnt"><p>${t}</p><p><b>${n}</b> 天<span><i class="yr">${d.split('-')[0]} 年 </i>${md(d)}（${wk(d)}）</span></p></div>`;
/* 這一步是不是做到一半 */
const half=s=>{const r=rsGet({set:'s:'+s.id,mix:'mix',new:'w:new',review:'w:review',gram:'g:'+s.id+'.'+(s.k==='gram'?gNext(s.id):'')}[s.k]);return r?'<b>做到一半，會接著做</b>':''};
const vToday=()=>{
 if(!S.init)return vWelcome();
 const p=plan(),n=nextStep(),ex=S.set.exam,left=daysTo(ex),done=p.filter(s=>s.done).length,rest=p.filter(s=>!s.done).reduce((a,s)=>a+s.m,0);
 const lr=lrs().find(x=>x.d===ex),SW_=sws(),t=today(),iso=dnum(t);let note='';
 if(lr&&t>=lr.a&&t<=lr.b)note=`<div class="notice"><b>聽讀報名中</b> ${md(lr.b)} 截止，還有 ${dnum(lr.b)-iso} 天。到全民英檢網報名，費用 ${hi()?'1,110':'900'} 元。</div>`;
 else if(lr&&t<lr.a&&dnum(lr.a)-iso<=45)note=`<div class="notice"><b>記得報名</b> ${md(ex)} ${hi()?'中高級':''}聽讀的報名期間是 ${md(lr.a)}–${md(lr.b)}。</div>`;
 if(lr&&t>=lr.r&&lr.sw===0&&t<=SW_[0].b)note=`<div class="notice"><b>趕快報說寫</b> 聽讀成績已公布，${md(SW_[0].d)} 說寫報名只到 ${md(SW_[0].b)}。</div>`;
 const sw=left<0&&SW_.find(x=>x.d>=t);if(sw&&!note&&t<=sw.b)note=`<div class="notice"><b>記得報名說寫</b> ${md(sw.d)} 說寫的報名期間是 ${md(sw.a)}–${md(sw.b)}。沒通過聽讀的話，到<a href="#settings">設定</a>改成下一場聽讀。</div>`;
 note+=goalH(left);
 const bk=S.backup||S.start;if(!note&&tnum()-dnum(bk)>=14)note=`<div class="notice act"><p><b>備份進度</b>　已經 ${tnum()-dnum(bk)} 天沒備份</p><button class="btn sm" data-a="${canShare()?'shareb':'backup'}">現在備份</button></div>`;
 if(!note&&PHONE&&HOSTED&&!S.nh&&!matchMedia('(display-mode:standalone)').matches&&!navigator.standalone)note=`<div class="notice plain"><p><b>放到手機主畫面</b>　點圖示就能練，沒有網路也能開。</p><div class="row"><button class="btn sm main" data-a="inst">怎麼放</button><button class="btn sm" data-a="nohome">不用了</button></div></div>`;
 const loudN=p.some(s=>!s.done&&loud(s)),tm=V.filter(v=>(vs(v.i)?.d??1e9)<=tnum()+1).length,te=Object.keys(S.e).filter(k=>QX[k]&&S.e[k].d<=tnum()+1).length;
 show(`${ph()}${left>=0?cntH(`距離${LVN()}聽讀`,left,ex):sw?cntH(`距離${LVN()}說寫`,daysTo(sw.d),sw.d):''}${note}${rsH(1)}<div class="tdy"><section class="panel now_"><p class="gray" style="margin:0 0 4px">${md(t)}（${wk(t)}）${n?'':`　練了 ${Math.round(day().sec/60)} 分鐘`}</p><h2>${n?`${done?'還有':'今天'} ${p.length-done} 步，約 ${rest} 分鐘`:'今天的練習做完了'}</h2>${n?'':doneH(tm,te)}
 ${done?`<details class="dn"><summary><b>${TICK}</b> 做完 ${done} 步</summary><ul>${p.filter(s=>s.done).map(s=>`<li><a href="#${stepHash(s)}">${esc(s.t)}</a></li>`).join('')}</ul></details>`:''}
 <ol class="path">${p.map((s,i)=>s.done?'':`<li class="${s===n?'now':''}"><span class="dot">${i+1}</span><a href="#${stepHash(s)}"><span><strong>${esc(s.t)}</strong><span class="gray">${half(s)||esc(s.s)}</span></span><span class="m">${s.m} 分鐘</span></a></li>`).join('')}</ol>
 <div class="actions ${n?'go1':''}">${n?`<button class="btn main big" data-a="go" data-h="${stepHash(n)}" data-primary>${done?'繼續練習':'開始練習'}</button>`:`<button class="btn main big" data-a="extra" data-primary>還想練，再排一輪</button><button class="btn big" data-a="go" data-h="vocab/play">邊聽邊記</button>`}</div>${n?`<p class="qt_">${quickN()?`<button class="lnk" data-a="go" data-h="vocab/quick">只有 5 分鐘？先${quickN()}</button>`:''}${loudN||quiet()?`<button class="lnk" data-a="quiet">${quiet()?'可以出聲了，換回聽力和口說':'不方便出聲？換成安靜的練習'}</button>`:''}</p>`:''}</section>
 <div class="stk">${left>=0||sw?'':`<section class="panel"><h2>聽讀 ${md(ex)} 已經考完</h2><p class="gray">到設定選下一場，每天的練習會重新排。</p></section>`}${weekH()}${left>=0?routeH():''}</div></div>`)};
/* 今天的成果：做完才出現 */
const doneH=(tm,te)=>{const d=day(),x=[[d.n,'新學單字','個'],[d.v,'複習單字','個'],[d.q,'做題',`題，對 ${pct(d.c||0,d.q||0)}%`]].filter(y=>y[0]);
 return`${x.length?`<div class="stats">${x.map(([n,t,u])=>`<div><span class="gray">${t}</span><p class="score">${n}<small> ${u}</small></p></div>`).join('')}</div>`:''}${tm||te?`<p class="gray">明天要${[tm?`複習 ${Math.min(tm,rcap())} 個字`:'',te?`重做 ${Math.min(te,ecap())} 題錯題`:''].filter(Boolean).join('、')}。</p>`:''}`};
/* 目標卡片：第一次問要不要挑戰中高級，中級考完再問一次 */
const goalH=left=>{const x=LRH[1],y=LR.find(z=>z.d===S.set.exam);if(hi()||!y||today()>x.b||(S.a2>=(left<0?2:1)))return'';
 return`<section class="panel goal"><h2>要不要把目標改成中高級？</h2><p>已經加入中高級的單字、文法、閱讀、聽力、寫作、口說和模擬考。練習會先從中級開始，答對七成就自動換成中高級。</p><div class="row"><button class="btn main" data-a="goal" data-d="${x.d}">目標改成中高級 ${md(x.d)}</button><button class="btn" data-a="goal">${left<0?'先準備中級說寫':`先考中級 ${md(y.d)}`}</button></div><p class="gray small">選了之後，隨時可以在「設定」更改考試日期。</p></section>`};
const exSel=id=>`<select id="${id}" data-c="exam">${[['中級',LR],['中高級',LRH]].map(([n,l])=>{const o=l.filter(x=>x.d>=today());return o.length?`<optgroup label="${n}">${o.map(x=>`<option value="${x.d}" ${x.d===S.set.exam?'selected':''}>${n} ${md(x.d)}（報名 ${md(x.a)}–${md(x.b)}）</option>`).join('')}</optgroup>`:''}).join('')}</select>`;
const vWelcome=()=>{show(`<div class="cnt"><p>全民英檢</p><p><b>中級、中高級</b></p></div><div class="tdy"><section class="panel now_"><h1>先選考試日期和每天時間</h1><p class="lead">系統會依這兩項排好每天的進度。之後可以在「設定」更改。</p>
 <div class="field"><label for="ex">2027 年聽讀考試</label>${exSel('ex')}<span class="gray small">選中高級的話，練習會先從中級開始，答對率夠了再換成中高級。</span></div>
 <div class="field"><label>每天能練多久</label>${segMins()}</div>
 <div class="actions"><button class="btn main big" data-a="begin" data-primary>排好今天的練習</button></div></section>
 <div class="stk"><section class="panel"><h2>裡面有什麼</h2><ul class="ruleset"><li>單字 ${V.length.toLocaleString()} 個，中級和中高級</li><li>文法 ${G.length} 課、聽力閱讀 ${Object.keys(QX).length-G.reduce((a,g)=>a+g.q.length,0)} 題</li><li>寫作、口說練習和模擬考</li></ul></section></div></div>`)};
const segMins=()=>`<div class="seg" role="group">${[30,60,90].map(m=>`<button data-a="mins" data-m="${m}" aria-pressed="${S.set.mins===m}">${m} 分鐘</button>`).join('')}</div>`;

/* ---------- 練習：六張卡片，今天接下來要做的那張標「先做這個」 ---------- */
const vPrac=()=>{const h=curH(),nx=plan().filter(s=>!s.done).map(stepHash).find(x=>/^(listen|read|grammar|write|speak|errors)/.test(x)),fs=nx?.split('/')[0];
 const sum={},row=(k,v,t,n,all,u='組')=>{const x=sum[k]||(sum[k]=[0,0]);x[0]+=n;x[1]+=all;return`<li><button data-a="tabgo" data-k="${k}" data-v="${v}"><span>${t}</span><span class="bar"><i style="width:${all?n/all*100:0}%"></i></span><span class="v">${n} / ${all} ${u}</span></button></li>`},dn_=(k,w='做過',u='組')=>`${w} ${sum[k][0]} / ${sum[k][1]} ${u}`;
 const st=(k,ps)=>ps.map(p=>{const d=drill(p,h);return row(k,p,PART[p],d.filter(s=>S.s[s.id]).length,d.length)}).join('');
 const ot=(k,all,rec,ks)=>ks.map(([c,t])=>{const l=all.filter(w=>w.h===h&&w.k===c);return row(k,c,t,l.filter(w=>rec[w.id]?.n).length,l.length)}).join('');
 const gs=G.filter(g=>!!g.h===h),gd=gs.filter(g=>S.g[g.i]).length,er=Object.keys(S.e).filter(k=>QX[k]).length,ed=dueErr().length,ls=weakFirst((h?LP2:LP).flatMap(p=>drill(p,h))),rs=weakFirst(RP.flatMap(p=>drill(p,h)));
 const wo=nextIn(WR.filter(w=>w.h===h&&/^(sent|pass|essay)$/.test(w.k)),S.w),so=nextIn(SP.filter(w=>w.h===h&&/^(read|ans|desc|disc)$/.test(w.k)),S.sp),gn=nextIn(gs.map(g=>({id:g.i})),S.g);
 const c=(k,t,s,rows,m,to,bt)=>dk({ic:k,t,s,m,to:k,first:k===fs,body:`<ul class="rows">${rows}</ul>`,btn:to?`<button class="btn ${k===fs?'main':'soft'}" data-a="go" data-h="${k===fs?nx:to}" ${k===fs?'data-primary':''}>${two(k===fs?'做今天的練習':bt,k==='errors'?'重做':'開始')}</button>`:`<button class="btn de" disabled>${bt}</button>`});
 const Rl=st('listen',h?LP2:LP),Rr=st('read',RP),Rg=row('grammar','','學過幾課',gd,gs.length,'課'),Rw=ot('write',WR,S.w,h?[['sent','句型翻譯'],['pass','中譯英'],['essay','引導寫作']]:[['sent','句型翻譯'],['pass','中譯英'],['essay','英文作文']]),Rs=ot('speak',SP,S.sp,h?[['ans','回答問題'],['desc','看圖敘述'],['disc','申述']]:[['read','朗讀短文'],['ans','回答問題'],['desc','看圖敘述']]);
 show(`${ph(1)}${rsH()}<div class="deck">
 ${c('listen','聽力',`正式考 ${h?40:35} 題，約 ${h?35:30} 分鐘`,Rl,dn_('listen'),'listen/'+ls.id,'開始練聽力')}
 ${c('read','閱讀',`正式考 ${h?40:35} 題，${h?50:45} 分鐘`,Rr,dn_('read'),'read/'+rs.id,'開始練閱讀')}
 ${c('grammar','文法',`${gs.length} 課，每課兩組題目`,Rg+`<li><button data-a="go" data-h="grammar/mix"><span>混合 10 題</span><span></span><span class="v">做過 ${S.s.mix?.n||0} 次</span></button></li><li><button data-a="go" data-h="notes/${h?'gram2':'gram'}"><span>一課一句重點</span><span></span><span class="v">查表</span></button></li>`,dn_('grammar','學過','課'),'grammar/'+gn.id,'開始練文法')}
 ${c('write','寫作',`正式考 2 題，${h?50:40} 分鐘`,Rw,dn_('write'),'write/'+wo.id,'開始練寫作')}
 ${c('speak','口說',`正式考 ${h?10:13} 題，約 15 分鐘`,Rs,dn_('speak'),'speak/'+so.id,'開始練口說')}
 ${c('errors','錯題本','答錯的題目自動收進來',`<li><button data-a="go" data-h="errors"><span>還沒弄懂</span><span></span><span class="v">${er} 題</span></button></li><li><button data-a="go" data-h="errors"><span>今天到期</span><span></span><span class="v">${ed} 題</span></button></li><li><button data-a="go" data-h="errors"><span>已經弄懂</span><span></span><span class="v">${S.gone||0} 題</span></button></li>`,er?(ed?`${ed} 題今天到期`:`還有 ${er} 題沒弄懂`):'目前沒有錯題',er?(ed?'errors/run':'errors/free'):'',er?(ed?`重做 ${Math.min(ecap(),ed)} 題`:`隨機練 ${Math.min(12,er)} 題`):'目前沒有錯題')}
 </div>`)};

/* ---------- 單字 ---------- */
let VQ='';
const UC=[['做題常見',[51,54,53,52,55,56]],['生活',[0,1,34,5,33,6,7,4,21,18,41,32]],['工作與學習',[2,3,39,13,38,14,11,30,12]],['旅行與自然',[8,9,37,36,10,15,35]],['社會與科技',[16,42,17,31,20,19,40]],['動作與想法',[22,23,43,44,45,24,26,46]],['形容與連接',[25,47,48,27]],['片語',[28,29,49,50]]].map(x=>[...x,1]);
/* 教材裡有寫分類的主題，自動放進同等級的分類 */
UNITS.forEach((u,i)=>{if(!u.c)return;const x=UC.find(y=>y[0]===u.c&&y[2]===u.lv);x?x[1].push(i):UC.push([u.c,[i],u.lv])});
const swatch=(c,t,n)=>`<span><i class="${c}"></i>${t} <b>${n.toLocaleString()}</b></span>`;
const vVocab=(sub,arg)=>{
 if(sub==='new')return startNew();
 if(sub==='review')return startReview();
 if(sub==='quick')return quickGo();
 if(sub==='u')return vUnit(+arg);
 if(sub==='play')return vPlay(arg);
 if(sub==='sift')return vSift();
 if(sub==='my')return show(`${ph()}<section class="panel">${myH()}</section>`);
 const h=curH(),HL=V.filter(v=>(v.lv===2)===h),lv=[0,0,0,0];HL.forEach(v=>{const s=vs(v.i);lv[!s?0:s.b<=2?1:s.b<=4?2:3]++});
 const due=dueN(),nw=newWords().length,nn=newQuota()||Math.min(6,nw),ns=siftIds().length,f=due?1:nw?2:0;
 const cs=UC.map((x,i)=>[i,x]).filter(([,x])=>(x[2]===2)===h),cat=cs.some(([i])=>String(i)===TB.voc)?TB.voc:String(cs[0][0]),us=UC[+cat][1],len=x=>x.reduce((a,i)=>a+UNITS[i].ids.length,0),dn=x=>x.reduce((a,i)=>a+UNITS[i].ids.filter(vs).length,0),b=(k,x,t,s)=>`<button class="btn ${f===k?'main':'soft'}" data-a="go" data-h="${x}" ${f===k?'data-primary':''}>${two(t,s)}</button>`,no=t=>`<button class="btn de" disabled>${t}</button>`;
 show(`${ph(1)}<div class="deck">
 ${dk({ic:'errors',t:'複習',s:'快忘記時再考一次',m:due?`${due} 個字今天到期`:'今天沒有到期的字',first:f===1,body:`<p><span class="big_">${due}</span> 個字今天到期</p>`,btn:due?b(1,'vocab/review',`複習 ${due} 個字`,'複習'):no('今天沒有到期的字')})}
 ${dk({ic:'add',t:'學新字',s:'看例句記，學完馬上考',m:nw?`${nw.toLocaleString()} 個字還沒學`:'都學過了',first:f===2,body:`<p><span class="big_">${nw.toLocaleString()}</span> 個字還沒學</p>`,btn:nw?b(2,'vocab/new',`學 ${nn} 個新字`,`學 ${nn} 個`):no('都學過了')})}
 ${dk({ic:'sift',t:'快篩',s:'先跳過早就會的字',m:ns?`${ns.toLocaleString()} 個字沒篩過`:'都篩過了',body:`<p><span class="big_">${ns.toLocaleString()}</span> 個${h?'中高級':'中級'}字沒篩過</p>`,btn:ns?b(3,'vocab/sift','一次看 12 個字','開始'):no('都篩過了')})}</div>
 <section><h2>${h?'中高級':'中級'} ${HL.length.toLocaleString()} 個字的進度</h2><div class="stackbar" role="img" aria-label="已經熟 ${lv[3]}、快熟了 ${lv[2]}、剛學 ${lv[1]}、還沒學 ${lv[0]}">${[3,2,1].map(k=>lv[k]?`<i class="l${k}" style="width:${lv[k]/HL.length*100}%"></i>`:'').join('')}</div><div class="lgd">${swatch('l3','已經熟',lv[3])}${swatch('l2','快熟了',lv[2])}${swatch('l1','剛學',lv[1])}${swatch('l0','還沒學',lv[0])}</div></section>
 ${sideH((l=>tabsH('voc',cat,l)+pickH('tab:voc',cat,l,'單字分類'))(cs.map(([i,x])=>[i,x[0],`${dn(x[1])} / ${len(x[1])}`])),`<h2>${UC[+cat][0]}<span class="gray small" style="font-weight:400">　${us.length} 個主題，${len(us)} 個字</span></h2><div class="tiles">${us.map(i=>{const u=UNITS[i],n=u.ids.filter(x=>vs(x)).length;return`<a href="#vocab/u/${i}"><strong>${u.name.replace('做題常見：','')}</strong><small>學過 ${n} / ${u.ids.length}</small><div class="bar"><i class="g1" style="width:${n/u.ids.length*100}%"></i></div></a>`}).join('')}</div>`)}`);
 if(sub==='find')findOn()};
/* cv-en、cv-zh：可以遮起來自己考自己的部分，按一下才看得到 */
const vRow=i=>{const v=V[i],s=vs(i);return`<tr><td style="width:52px">${sayBtn(v.w)}</td><td><span class="w cv-en" data-a="peek">${esc(v.w)}</span> <span class="gray small">${v.pos}</span><br><span class="cv-zh" data-a="peek">${esc(v.zh)}</span></td><td class="en" style="width:50%">${exH(v,' class="cv-en" data-a="peek"')}<br><span class="gray small cv-zh" data-a="peek" style="font-family:var(--zh)">${esc(v.exz)}</span></td><td style="width:78px">${boxes(s?s.b:0)}</td></tr>`};
/* 例句：目標字黃底，其他字點了看得到中文 */
const exH=(v,at='')=>v.ex.split(/\*(.+?)\*/).map((x,i)=>i%2?`<mark${at}>${esc(x)}</mark>`:glossH(x)).join('');
const hl=v=>exH(v);
/* 單字以外也找得到：頁面、文法課、重點整理、題組和寫作口說 */
const PG=[['考試日期、報名、題型','exam','考試資訊 報名 日期 費用 題型 分數 通過 標準'],['模擬考','mock','模擬考 測驗'],['診斷測驗','mock/diag','診斷 測驗 程度'],['設定','settings','設定 語音 聲音 字體 大小 深色 淺色 備份 時間 速度 換手機 換電腦 同步'],['錯題本','errors','錯題 答錯 弱點'],['進度','progress','進度 統計 答對率'],['邊聽邊記','vocab/play','邊聽邊記 聽單字 播放 搭車'],['快篩：跳過早就會的字','vocab/sift','快篩 跳過 會的字'],['我的生字','vocab/my','生字 自己加'],['聽寫 5 句','listen/dict','聽寫'],['文法混合 10 題','grammar/mix','混合 文法'],['怎麼學','how','怎麼學 方法 鍵盤 主畫面 安裝']];
const findMore=q=>{if(q.length<2)return[];const en=/^[a-z]/.test(q),re=en&&new RegExp('(^|[^a-z])'+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),hit=s=>re?re.test(s.toLowerCase()):s.toLowerCase().includes(q),go_=h=>`data-a="go" data-h="${h}"`,top=(a,f)=>[...a.filter(f),...a.filter(x=>!f(x))];
 const pg=en?[]:PG.filter(p=>hit(p[0])||p[2].split(' ').some(k=>k.includes(q)||(k.length>1&&q.includes(k)))).map(p=>({a:go_(p[1]),t:p[0],s:''}));
 const gr=top(G.filter(g=>hit([g.t,g.s,g.T,...g.R].join(' '))),g=>hit(g.t)).map(g=>({a:go_('grammar/'+g.i),t:`第 ${g.i+1} 課　${g.t}`,s:enH(g.s)}));
 const nt=top(NOTES.flatMap(n=>n.r.map((r,i)=>({n,i,r}))).filter(x=>hit(x.r.join(' | '))),x=>hit(x.r[0])).map(x=>({a:`data-a="ngo" data-n="${x.n.id}" data-i="${x.i}"`,t:enH(x.r[0]),s:(j=>`${x.n.h[j]}：${enH(x.r[j])}　<span class="nw">${x.n.t}</span>`)(Math.max(1,hit(x.r[0])?1:x.r.findIndex(hit)))}));
 const st=[...Object.values(SETS).filter(s=>s.use==='drill').map(s=>[s.t,(isL(s)?'listen/':'read/')+s.id]),...WR.filter(w=>/^(sent|pass|essay)$/.test(w.k)).map(w=>[w.t,'write/'+w.id]),...SP.filter(w=>/^(read|ans|desc|disc)$/.test(w.k)).map(w=>[w.t,'speak/'+w.id])].filter(x=>hit(x[0])).map(x=>({a:go_(x[1]),t:x[0],s:''}));
 return[['頁面',pg],['文法',gr],['重點整理',nt],['練習',st]].filter(x=>x[1].length)};
const vSearch=()=>{const e=$('#vres');const q=VQ.trim().toLowerCase();if(!q){e.innerHTML='';return}
 const en=/^[a-z][a-z' .-]*$/.test(q),r=en&&look(q),rank=w=>w===q?0:w.startsWith(q)?1:2,hit=(w,z)=>en?w.includes(q)&&(q.length>1||w===q):z.includes(q),
  a=[...V.filter(v=>v.i===r?.i||hit(v.w.toLowerCase(),v.zh)).map(v=>({w:v.w.toLowerCase(),i:v.i})),...[...DIC].filter(([w,z])=>!VMAP.has(w)&&!VMAP.has(CAP.get(w))&&(w===r?.w?.toLowerCase()||(en?w.startsWith(q):hit(w,z)))).map(([w,z])=>({w,z}))].map(x=>({...x,k:x.i!=null&&x.i===r?.i||x.w===r?.w?.toLowerCase()?-1:rank(x.w)+(x.i==null?.5:0)})).sort((x,y)=>x.k-y.k||x.w.length-y.w.length).slice(0,12);
 const more=findMore(q),wn=more.length?5:12,pg=more.find(x=>x[0]==='頁面'),li=([t,l])=>`<section class="fg"><h2>${t}</h2><ul>${l.slice(0,4).map(x=>`<li><button ${x.a}><b>${x.t}</b>${x.s?`<small>${x.s}</small>`:''}</button></li>`).join('')}</ul>${l.length>4?`<p class="gray small">還有 ${l.length-4} 筆，多打幾個字會更準。</p>`:''}</section>`;
 e.innerHTML=(pg?li(pg):'')+(a.length?`<div class="scroll"><table class="wordgrid">${a.slice(0,wn).map(x=>x.i!=null?vRow(x.i):`<tr><td style="width:52px">${sayBtn(x.w)}</td><td><span class="w">${esc(CAP.get(x.w)||x.w)}</span><br>${esc(x.z)}</td><td></td><td style="width:78px"><button class="btn sm" data-a="addw" data-w="${esc(CAP.get(x.w)||x.w)}">加入複習</button></td></tr>`).join('')}</table></div>`:more.length?'':`<p class="gray">找不到。${en?`<button class="btn" data-a="myadd" data-w="${esc(q)}">加到「我的生字」</button>`:'換個寫法試試。'}</p>`)+more.filter(x=>x!==pg).map(li).join('')};
const coverH=(cur,opts,pre='')=>`<div class="row coverbar">${pre}<div class="seg" role="group">${opts.map(([v,t])=>`<button data-a="cover" data-v="${v}" aria-pressed="${v===cur}">${t}</button>`).join('')}</div><span class="gray small">遮住的地方按一下就會打開</span></div>`;
const vUnit=i=>{const u=UNITS[i];if(!u)return go('vocab');const k=+(TB['u'+i]||0),un=u.ids.filter(x=>!vs(x)),c=UC.findIndex(x=>x[1].includes(i));if(c>=0){TB.voc=String(c);setH(UC[c][2]===2)}
 const sb=c>=0?UC[c][1]:[],at=sb.indexOf(i),un_=x=>x==null?'':'vocab/u/'+x;show(`${topN(backBtn('vocab','單字'),un_(sb[at-1]),un_(sb[at+1]),two('個主題','個'))}<h1>${u.name}</h1><p class="lead">${u.ids.length} 個字。右邊的綠格愈多，代表愈熟。</p>${un.length?`<section class="row"><button class="btn main" data-a="unitnew" data-i="${i}" data-primary>學這個主題的 ${Math.min(10,un.length)} 個新字</button></section>`:''}<section>${coverH('',[['','全部顯示'],['zh','遮中文'],['en','遮英文']],segH('u'+i,u.ids.length,k))}<div class="scroll" id="cover"><table class="wordgrid">${segCut(u.ids,k).map(vRow).join('')}</table></div></section>`)};

let W=null; /* 單字練習階段 */
/* 單字做到一半：記下還沒考的題目。從主題頁開始的不記，因為重開會回到主題頁 */
const wSave=()=>{if(!W||W.unit||W.quick)return;const w=i=>V[i].w;rsSet('w:'+W.mode,{at:W.at+(W.done?1:0),q:W.q.map(x=>[x.c,w(x.i),x.learn||0,x.again||0]),ids:W.ids.map(w),miss:W.miss.map(w),right:W.right,tot:W.tot,n:W.n||0})};
const wBack=m=>{const r=rsGet('w:'+m);if(!r)return false;const f=a=>a.map(w=>VMAP.get(w));if([...r.ids,...r.miss,...r.q.map(x=>x[1])].some(w=>!VMAP.has(w)))return false;
 W={mode:m,ids:f(r.ids),miss:f(r.miss),right:r.right,tot:r.tot,n:r.n,known:0,at:r.at,q:r.q.map(([c,w,l,g])=>({c,i:VMAP.get(w),...(l?{learn:1}:{}),...(g?{again:1}:{})}))};if(r.at)toast('接著上次的地方繼續');wShow();return true};
const startNew=(ids,unit)=>{if(!ids&&wBack('new'))return;ids=ids||newWords().slice(0,plan().find(s=>s.k==='new'&&!s.done)?.n||newQuota()||6);
 if(!ids.length){return finish({t:`${goalV().length} 個字都學過了`,sub:'接下來每天複習到期的字就好。',back:'vocab',backT:'回單字'})}
 W={mode:'new',unit,ids,q:[],n:ids.length,right:0,miss:[],known:0};for(let i=0;i<ids.length;i+=5){const g=ids.slice(i,i+5);g.forEach(x=>W.q.push({c:'card',i:x}));shuffle(g).forEach(x=>W.q.push({c:'pick',i:x,learn:1}))}
 W.tot=W.q.length;W.at=0;wShow()};
/* 只有 5 分鐘：先考快忘記的 12 個字；沒有就重做錯題；再沒有就學 5 個新字 */
const quickN=()=>{const d=dueWords().length;return d?`考 ${Math.min(12,d)} 個快忘記的字`:dueErr().length?`重做 ${Math.min(ecap(),dueErr().length)} 題錯題`:newWords().length?'學 5 個新字':''};
const quickGo=()=>{const d=dueWords();if(d.length)return rsGet('w:review')?go('vocab/review'):startReview(d.slice(0,12),1);if(dueErr().length)return go('errors/run');const n=newWords().slice(0,5);return n.length?startNew(n,'today'):go('today')};
const startReview=(ids,quick)=>{if(!ids&&wBack('review'))return;ids=ids||dueWords().slice(0,rcap());if(!ids.length)markStep('review');
 if(!ids.length)return finish({t:'今天沒有到期的單字',sub:'明天再來，或先學新字。',back:'vocab',backT:'回單字'});
 W={mode:'review',quick,ids,right:0,miss:[],q:shuffle(ids).map(i=>({c:vs(i)?.b<=1?'pick':vs(i)?.b>=4?'hear':'type',i}))};W.tot=W.q.length;W.at=0;wShow()};
const gapHTML=(v,full)=>{let k=0;const ws=v.ans.split(' ');return esc(v.ex).replace(/\*(.+?)\*/g,(m,a)=>`<span class="gap">${full?esc(a):a.split(' ').map(w=>v.hintOff?'＿＿＿':w[0]+' '+'_ '.repeat(Math.max(1,w.length-1)).trim()).join('&nbsp; ')}</span>`)};
const similar=v=>{const same=V.filter(x=>x.i!==v.i&&!x.my&&x.lv===v.lv&&(v.my&&!v.phr?!x.phr:x.pos===v.pos)&&x.zh!==v.zh&&!v.zh.split(/[；;（(]/)[0].includes(x.zh.split(/[；;（(]/)[0])&&!x.zh.includes(v.zh.split(/[；;（(]/)[0]));
 const end=v.ans.match(/(ing|ed|s)$/)?.[0]||'';const pool=same.filter(x=>(x.ans.match(/(ing|ed|s)$/)?.[0]||'')===end&&!x.ans.includes(' '))
 return shuffle(pool.length>=3?pool:same).slice(0,3)};
const wShow=()=>{const x=W.q[W.at];if(!x)return wEnd();const v=V[x.i];W.done=false;W.first=true;
 const bar=progH(W.at,W.q.length,W.unit?W.unit:nextStep()?'today':'vocab',W.unit);
 if(x.c==='card'){show(`${bar}<div class="panel"><div class="row between"><div class="word">${esc(v.w)}</div>${sayBtn(v.w)}</div><p class="zh-big">${esc(v.zh)} <span class="gray" style="font-size:var(--s1);font-weight:400">${v.pos}</span></p>
  <div style="margin-top:22px" class="row" ><div style="flex:1;min-width:240px"><p class="sent">${hl(v)}</p><p class="gray" style="margin:0">${esc(v.exz)}</p></div>${sayBtn(v.plain,'播放例句')}</div>${v.note?`<p class="trap"><b>注意</b>　${esc(v.note)}</p>`:''}</div>
  <div class="actions"><button class="btn main big" data-a="wnext" data-primary>記住了，下一個</button><button class="btn" data-a="wknown">早就會了，跳過</button><span class="keys"><kbd>Enter</kbd> 下一個　<kbd>空白鍵</kbd> 再聽一次</span></div>`);
  W.say=v.w;auto([{t:v.w,v:'F'},{pause:400},{t:v.plain,v:'F'}]);return}
 W.say=v.plain;
 if(x.c==='pick'){x.o=x.o||shuffle([v,...similar(v)]);
  show(`${bar}<p class="gray">選出空格裡的字</p><p class="sent">${esc(v.ex).replace(/\*(.+?)\*/g,'<span class="gap">?</span>')}</p><p class="gray" style="margin-bottom:20px">${esc(v.exz)}</p>
  <div class="opts">${x.o.map((o,k)=>`<button class="opt" data-a="wpick" data-k="${k}"><span class="k">${k+1}</span><span class="tx">${esc(o.ans)}</span></button>`).join('')}</div><div id="fb"></div>`);return}
 const hear=x.c==='hear'&&!quiet();v.hintOff=hear;
 show(`${bar}<p class="gray">${hear?'聽句子，寫出空格裡的字':'看中文，寫出空格裡的字（字首是提示）'}</p>${hear?`<div class="player slim"><button class="btn" data-a="say" data-t="${esc(v.plain)}">${IC.play}播放句子</button><button class="btn" data-a="say" data-t="${esc(v.plain)}" data-r=".7">慢速</button></div>`:''}
 <p class="sent">${gapHTML(v)}</p><p class="gray" style="margin-bottom:18px">${esc(v.exz)}</p>
 <form data-f="wtype" class="tf"><div class="tr_"><input class="typein" id="ti" autocomplete="off" autocapitalize="off" autocorrect="off" enterkeyhint="go" spellcheck="false" aria-label="輸入單字"><button class="btn main" data-primary>檢查</button></div><p id="tn" class="orange" hidden></p><button type="button" class="btn sm" data-a="wgive">想不起來，看答案</button></form><div id="fb" style="margin-top:18px"></div>`);
 $('#ti').focus({preventScroll:true});if(hear)speak([{t:v.plain,v:'F'}])};
const norm=s=>bare(s.toLowerCase()).replace(/[’`]/g,"'").replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ').trim();
/* 逐字母比對：黃底是漏掉的，紅色刪除線是多寫的 */
const spellH=(a,b)=>lcs([...a],[...b]).reduce((o,[k,c])=>{const l=o[o.length-1];l&&l[0]===k?l[1]+=c:o.push([k,c]);return o},[]).map(([k,c])=>k==='='?esc(c):k==='-'?`<span class="miss">${esc(c)}</span>`:`<span class="extra">${esc(c)}</span>`).join('');
/* 只差一個字母（或兩個字母寫反） */
const near1=(a,b)=>{if(a.length<5||Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))};
const wResult=(ok,typed,half)=>{const x=W.q[W.at],v=V[x.i],s=vs(x.i);if(W.done)return;W.done=true;
 const again=x.again;if(!again)tally(x.learn?'n':'v');
 if(ok&&!again){if(x.learn)setBox(x.i,1);else setBox(x.i,Math.min(6,(s?.b||0)+(half?0:1))||1);S.v[v.w].r++;W.right++}
 else if(!ok){setBox(x.i,Math.max(1,(s?.b||1)-2));S.v[v.w].w++;if(!W.miss.includes(x.i))W.miss.push(x.i);W.q.push({c:x.c==='hear'?'type':x.c,i:x.i,again:1})}
 save();
 $('#fb').innerHTML=`<div class="fb"><p class="verdict ${ok?'green':'red'}">${ok?(half===2?'第二次拼對了':half?'字對了，留意字形':'答對'):'答錯，等一下再考一次'}</p>${typed&&(!ok||half===true)?`<p>你寫的是 <span class="en diff spl">${!ok&&typed.length<24?spellH(v.ans.toLowerCase(),typed.trim().toLowerCase()):esc(typed)}</span></p>`:''}
 <div class="row"><div style="flex:1;min-width:240px"><p class="sent">${hl(v)}</p><p style="margin:0"><b class="en">${esc(v.w)}</b>　${esc(v.zh)} <span class="gray">${v.pos}</span></p></div>${sayBtn(v.plain,'播放例句')}</div>${v.note?`<p class="trap"><b>注意</b>　${esc(v.note)}</p>`:''}</div>
 <div class="actions"><button class="btn main big" data-a="wnext" data-primary>下一題</button>${ok?`<button class="btn tog" data-a="wauto" aria-pressed="${S.set.auto}">答對自動下一題</button>`:''}<span class="keys"><kbd>Enter</kbd> 下一題</span></div>`;
 const fm=$('form[data-f=wtype]');if(fm){fm.classList.add('done');$('#ti').disabled=true}
 wSave();const w0=W,at=W.at;auto([{t:v.plain,v:'F'}],{end:()=>{if(ok&&S.set.auto)setTimeout(()=>{if(W===w0&&W.at===at&&W.done&&!TTS.on&&$('#pop').hidden)A.wnext()},500)}});const b=$('#fb');if(b.getBoundingClientRect().bottom>innerHeight)b.scrollIntoView({block:'end'})};
const wEnd=()=>{const m=W.mode;if(W.quick){if(!dueWords().length)markStep('review')}else if(!W.unit){rsEnd('w:'+m);markStep(m==='new'?'new':'review')}const list=W.miss.length?`<section><h2>這幾個字還不熟，明天會再考</h2><div class="scroll"><table class="wordgrid">${W.miss.map(vRow).join('')}</table></div></section>`:'';
 finish(m==='new'?{t:`學完 ${W.n} 個新字`,sub:'明天系統會自動排複習，這時候回想一次最有效。',body:list,back:'vocab',backT:'回單字'}:{t:'複習完成',big:`${W.right}<small> / ${W.tot} 個一次答對</small>`,sub:W.miss.length?'':'全部答對，下次會隔更久再考。',body:list,back:'vocab',backT:'回單字'})};

/* ---------- 快篩：先看英文點出不會的，再看中文確認 ---------- */
let SF=null;
const siftIds=()=>{const h=curH(),sf=new Set(S.sf);return V.filter(v=>!v.my&&(v.lv===2)===h&&!vs(v.i)&&!sf.has(v.w)).sort((a,b)=>turn(a)-turn(b)).map(v=>v.i)};
const vSift=()=>{const l=siftIds();SF={ids:l.slice(0,12),left:l.length,no:new Set(),open:false,ok:SF?.ok||0,bad:SF?.bad||0};sfShow()};
const sfShow=()=>{const{ids,left,no,open,ok,bad}=SF;
 if(!ids.length)return show(`${backBtn('vocab','單字')}<h1>${curH()?'中高級':'中級'}的字都篩過了</h1><p class="lead">會的 ${ok} 個隔一陣子會抽考，不會的會優先排進每天的新字。</p><div class="actions"><button class="btn main big" data-a="go" data-h="vocab/new" data-primary>開始學不會的字</button></div>`);
 show(`${backBtn('vocab','單字',1)}<div class="row between"><h1>${open?'對一下中文':'哪些字你不會？'}</h1><span class="gray">還有 ${left} 個沒篩</span></div><p class="lead">${open?'以為會、其實意思不對的，也點一下。':'點出不會或不確定的字。都會就直接對答案。'}</p>
 <div class="sift ${open?'open':''}">${ids.map(i=>{const v=V[i];return`<button data-a="sfpick" data-i="${i}" aria-pressed="${no.has(i)}"><b class="en">${esc(v.w)}</b>${open?`<span>${esc(v.zh)}</span>`:''}<small>${no.has(i)?'不會':open?'會':''}</small></button>`}).join('')}</div>
 <div class="actions"><button class="btn main big" data-a="${open?'sfnext':'sfopen'}" data-primary>${open?(left>12?'下一批':'完成'):'對答案'}</button>${ok+bad&&!open?`<button class="btn" data-a="go" data-h="vocab">先到這裡</button><span class="gray small">這次篩過 ${ok+bad} 個，會 ${ok} 個</span>`:''}</div>`,open)};
/* 會的字直接算熟，分散在之後兩三個月抽考；不會的排到新字的最前面 */
const sfNext=()=>{const e=daysTo(S.set.exam),span=Math.min(75,Math.max(10,e-30));
 SF.ids.forEach(i=>{const w=V[i].w;if(SF.no.has(i)){S.sf.push(w);SF.bad++}else{S.v[w]={b:5,r:0,w:0,k:1,d:tnum()+10+hash(w)%span};SF.ok++}});save();vSift()};

/* ---------- 邊聽邊記：不用動手，自動唸英文 → 中文 → 例句 ---------- */
let LS=null;
const LSK={new:['最近學的','剛學、還不熟的字'],bad:['常寫錯的','答錯過、還沒記牢的字'],all:['學過的全部','每次順序不同']};
const lsIds=k=>{const l=V.filter(v=>vs(v.i));return k==='bad'?l.filter(v=>vs(v.i).w>0&&vs(v.i).b<5).sort((a,b)=>vs(b.i).w-vs(a.i).w).slice(0,30).map(v=>v.i):k==='all'?shuffle(l.map(v=>v.i)):shuffle(l.filter(v=>vs(v.i).b<=2).sort((a,b)=>vs(b.i).d-vs(a.i).d).slice(0,30).map(v=>v.i))};
const vPlay=()=>{const n=Object.fromEntries(Object.keys(LSK).map(k=>[k,lsIds(k)])),k=TB.play&&n[TB.play].length?TB.play:Object.keys(LSK).find(k=>n[k].length),none=!k,ids=none?newWords().slice(0,20):n[k];
 LS={ids,i:0,on:false};
 show(`${backBtn('vocab','單字',1)}<h1>邊聽邊記</h1><p class="lead">自動唸英文、中文和例句，不用動手。</p>${none?'<p class="gray">還沒有學過的字，先聽接下來要學的 20 個。</p>':tabsH('play',k,Object.entries(LSK).filter(([x])=>n[x].length).map(([x,[t]])=>[x,t,n[x].length]))}
 <div class="panel lsp" id="lsw"></div>
 <div class="actions lsa"><button class="btn big" data-a="lsgo" data-v="-1" aria-label="上一個">${IC.back}</button><button class="btn main big" data-a="lsplay" data-primary><span id="lsb">開始播放</span></button><button class="btn big" data-a="lsgo" data-v="1" aria-label="下一個"><span class="flip">${IC.back}</span></button><span class="keys"><kbd>空白鍵</kbd> 播放、暫停</span></div>
 <p class="gray small">螢幕要開著，鎖定螢幕聲音就會停。${TTS.Z?'':'這台裝置沒有中文語音，中文請看畫面。'}</p>`);lsShow()};
const lsShow=()=>{const v=V[LS.ids[LS.i]];$('#lsw').innerHTML=`<p class="gray small">${LS.i+1} / ${LS.ids.length}</p><div class="word">${esc(v.w)}</div><p class="zh-big">${esc(v.zh)} <span class="gray" style="font-size:var(--s1);font-weight:400">${v.pos}</span></p>${v.plain===v.w?'':`<p class="sent">${hl(v)}</p>${v.my?'':`<p class="gray">${esc(v.exz)}</p>`}`}`};
const lsRun=()=>{const me=LS,v=V[LS.ids[LS.i]];speak([{t:v.w,v:'F'},{pause:700},{t:v.w,v:'M'},{pause:500},...(TTS.Z?[{t:v.zh.replace(/（.*?）|\(.*?\)/g,'').replace(/[；;]/g,'，'),v:'Z'}]:[]),{pause:600},...(v.plain===v.w?[]:[{t:v.plain,v:'F'}]),{pause:1300}],{end:()=>{if(LS!==me||!LS.on)return;LS.i=(LS.i+1)%LS.ids.length;lsShow();lsRun()}})};
const lsPlay=on=>{LS.on=on;$('#lsb').textContent=on?'暫停':'繼續播放';if(on&&!TTS.all.length){voices();if(!TTS.all.length){LS.on=false;$('#lsb').textContent='開始播放'}}on?lsRun():hush()};

/* ---------- 文法 ---------- */
const vGram=(i,go_)=>{
 if(i==='mix')return startMix();
 if(i==null||i===''){const h=curH(),ls=G.filter(g=>!!g.h===h),n=(x=>x.k==='mix'||G[x.id].h===h?x:{k:'gram',...(g=>({id:g.id,t:'文法：'+G[g.id].t}))(nextIn(ls.map(g=>({id:g.i})),S.g))})(gramStep()),dn=ls.filter(g=>S.g[g.i]).length,k=Math.min(segN(ls.length)-1,+(TB.gram??(n.k==='gram'&&n.id-ls[0].i>=SEG?1:0)));return show(`${ph(1)}${sideH(tabsH('gram',k,[...Array(segN(ls.length))].map((_,i)=>{const c=segCut(ls,i);return[i,`第 ${c[0].i+1}–${c[c.length-1].i+1} 課`,`${c.filter(g=>S.g[g.i]).length} / ${c.length}`]})),`<div class="row between lh"><h2>學過 ${dn} / ${ls.length} 課</h2><div class="row"><button class="btn main" data-a="go" data-h="grammar/${n.id}" data-primary>${n.k==='mix'?'開始混合 10 題':`開始第 ${n.id+1} 課`}</button>${n.k==='mix'?'':'<button class="btn" data-a="go" data-h="grammar/mix">混合 10 題</button>'}</div></div><p class="gray small">每課先看重點，再做 6 題。隔一段時間再做第 2 組。右邊是兩組的成績。</p>
 <ul class="les">${segCut(ls,k).map(g=>{const a=gScore(g.i);return`<li><a href="#grammar/${g.i}"><b>${g.i+1}</b><span><strong>${g.t}</strong>${n.k!=='mix'&&g.i===n.id?' <span class="nx">先做</span>':''}<small>${enH(g.s)}</small></span><span class="r">${a[0]==null?'還沒做':a.filter(x=>x!=null).map(x=>scoreH(x,6)).join('<br>')}</span></a></li>`}).join('')}</ul>`)}`)}
 const g=G[+i];if(!g)return go('grammar');setH(g.h);const sc=gScore(g.i),nx=gNext(g.i);
 show(`${topN(backBtn('grammar','文法'),G[g.i-1]&&'grammar/'+(g.i-1),G[g.i+1]&&'grammar/'+(g.i+1),'課')}<h1><span class="gray">第 ${g.i+1} 課</span>　${g.t}</h1><section style="margin-top:14px"><p style="font-size:var(--s3)"><mark>${enH(g.s)}</mark></p><div class="tip"><p><b>考試怎麼判斷</b><span>${enH(g.T)}</span></p></div></section>
 <div class="g2c"><section><h2>規則</h2><p class="gray small">黃底是題目裡的線索，看到就能判斷。</p><div class="rules">${g.R.map(ruleH).join('')}</div></section>
 <div class="stk"><section class="panel"><h2>例句</h2>${g.X.map(x=>`<div class="row" style="margin-bottom:12px;flex-wrap:nowrap">${sayBtn(x[0].replace(/["“”]/g,''))}<div><span class="en">${glossH(x[0])}</span><br><span class="gray">${esc(x[1])}</span></div></div>`).join('')}</section>
 <section class="panel"><h2>最常寫錯</h2>${g.W.map(w=>`<div class="wr"><b class="red">${CROSS} 錯</b><span class="en">${esc(w[0])}</span><b class="green">${TICK} 對</b><span class="en">${esc(w[1])}</span></div><p class="gray" style="margin-top:8px">${enH(w[2])}</p>`).join('')}</section></div></div>
 <div class="actions"><button class="btn main big" data-a="gquiz" data-i="${g.i}" data-k="${nx}" data-primary>${rsGet('g:'+g.i+'.'+nx)?`接著做第 ${nx+1} 組`:`做第 ${nx+1} 組 6 題`}</button><button class="btn" data-a="gquiz" data-i="${g.i}" data-k="${1-nx}">做第 ${2-nx} 組</button>${sc.some(x=>x!=null)?`<span class="gray small">上次：${sc.map((x,j)=>x==null?'':`第 ${j+1} 組 ${x} / 6`).filter(Boolean).join('、')}</span>`:''}</div>`)};
/* 每課兩組題目。舊紀錄只有 s（最近一次），那一定是第 1 組 */
const gScore=i=>{const r=S.g[i];return r?r.a||[r.s,null]:[null,null]};
const gNext=i=>{const a=gScore(i);return a[0]==null?0:a[1]==null?1:(S.g[i].k===1?0:1)};

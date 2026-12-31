/* ---------- 共用:題目 ---------- */
const AB='ABCD';
const isL=q=>LP.includes(q.part);
/* 單字表裡的字有虛線；其他字沒有虛線，但一樣點得開 */
const wordH=w=>{const v=look(w);if(!v&&w.includes('-'))return w.split('-').map(x=>x?wordH(x):x).join('-');return v?.i!=null?`<button class="gl" data-a="gloss">${w}</button>`:`<span class="tw" data-a="gloss">${w}</span>`};
const glossH=t=>esc(t).replace(/&(?:amp|lt|gt|quot);|\b[ap]\.m\.|[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F'’-]*/g,m=>m[0]==='&'?m:wordH(m));
/* 選項都很短就排成兩欄，不用往下捲 */
const g2=(q,n=14)=>q.o.every(o=>o.length<=n)?'g2':'';
/* 聽力題印在題本上的東西：圖片或表格 */
const ctxH=q=>{const c=q.ctx;if(!c)return'';if(c.pic)return PIC(c.pic);if(!c.tab)return'';const[t,h,...r]=c.tab,row=(x,g)=>`<tr>${x.map(y=>`<${g}>${esc(y)}</${g}>`).join('')}</tr>`;
 return`<div class="qt"><table><caption>${esc(t[0].slice(1))}</caption><thead>${row(h,'th')}</thead><tbody>${r.map(x=>row(x,'td')).join('')}</tbody></table></div>`};
/* 同一段對話或談話接著問下一題 */
const sameCtx=(p,q)=>!!p&&!!q&&p.set===q.set&&!!q.ctx&&(!!q.ctx.lines||!!q.ctx.talk)&&p.ctx===q.ctx;
/* 一題聽力要唸的內容。only：這段剛剛播過，只唸題目 */
const audioOf=(q,ord,only)=>{const a=[],c=q.ctx;
 if(only)return[{t:'Question. '+q.q,v:'M'}];
 if(q.part==='pic'){a.push({t:q.q,v:'M'},{pause:500});ord.forEach((o,k)=>a.push({t:AB[k]+'.',v:'F'},{t:q.o[o],v:'F'},{pause:450}));return a}
 if(q.part==='qa')return[{t:q.q,v:hash(q.id)%2?'M':'F'}];
 if(c.lines)c.lines.forEach(([w,t])=>a.push({t,v:w},{pause:200}));else a.push({t:c.talk,v:vOf(c)});
 a.push({pause:600},{t:'Question. '+q.q,v:'M'});return a};
const vOf=c=>hash(c.talk)%2?'M':'F';
const scriptH=q=>{const ln=(who,t,v)=>`<div class="ln"><button class="iconbtn" data-a="say" data-t="${esc(t)}" data-v="${v||'F'}" aria-label="播放這一句">${IC.play}</button>${who?`<span class="who">${who}</span>`:''}<span class="en">${glossH(t)}</span></div>`;
 const c=q.ctx;let h='';
 if(q.part==='qa')h=ln('',q.q);
 else if(c?.lines)h=c.lines.map(([w,t])=>ln(w==='W'?'女':'男',t,w)).join('')+ln('問',q.q,'M');
 else if(c?.talk)h=splitS(c.talk).map(t=>ln('',t,vOf(c))).join('')+ln('問',q.q,'M');
 else h=ln('問',q.q,'M');
 return`<div class="script">${h}</div>${q.z||q.tz?`<p class="gray">${esc(q.z||q.tz)}</p>`:''}`};
/* 一題的完整解說，模擬考結果和錯題本共用。a＝當時選的，-1＝沒作答，不給就不列 */
const qFull=(q,a)=>`${ctxH(q)}${isL(q)?scriptH(q):`<p class="en"><b>${SETS[q.set]?.part==='clz'?`(${q.q})`:fillH(q)}</b></p>`}<p class="en"><b class="green">${TICK} ${esc(q.o[0])}</b>${a>0?`<br><span class="red">${CROSS} ${esc(q.o[a])}</span>`:a===-1?'<br><span class="gray" style="font-family:var(--zh)">沒有作答</span>':''}</p><p>${esc(q.e)}</p>${tzH(q)}`;
/* 答案填回句子。有兩個空格的題目，答案用「 … 」分開 */
const fillH=q=>{const a=q.o[0].split(' … ');let i=0;return q.q.split('___').map(glossH).reduce((x,y)=>`${x}<span class="blank fill">${esc(a[i++]??a[0])}</span>${y}`)};
const tzH=q=>!isL(q)&&q.tz?`<p class="gray">${esc(q.tz)}</p>`:'';
const optsH=(q,ord,a,{shown,letters,act='pick',id=''}={})=>`<div class="opts ${letters?'letters':''}" role="group">${ord.map((o,k)=>{const cls=shown?(o===0?'ok':a===k?'no':''):(a===k?'sel':'');
 return`${shown?`<div class="opt ${cls}">`:`<button class="opt ${cls}" data-a="${act}" data-k="${k}" ${id!==""?`data-q="${id}"`:''} aria-pressed="${a===k}">`}<span class="k">${AB[k]}</span>${letters?'':`<span class="tx">${shown?glossH(q.o[o]):esc(q.o[o])}</span>`}${shown&&(o===0||a===k)?`<span class="st">${o===0?TICK+' 正解':CROSS+' 你選的'}</span>`:''}${shown?'</div>':'</button>'}`}).join('')}</div>`;
const WHY=['單字不懂','文法不會','沒聽清楚','看太快','用猜的'];
const whyH=id=>`<div class="why" data-why="${id}"><span class="gray small">為什麼錯？</span>${WHY.filter(w=>w!=='沒聽清楚'||isL(QX[id])).map(w=>`<button data-a="why" data-q="${id}" data-w="${w}" aria-pressed="${S.e[id]?.y===w}">${w}</button>`).join('')}</div>`;
/* zh：作答後才給，文章每段下面有中文，按「看中文」才打開 */
/* 猜對的題目不會自己進錯題本，讓使用者收進去 */
const guessH=id=>S.e[id]&&S.e[id].y!=='用猜的'?'':`<div class="why"><button data-a="guess" data-q="${id}" aria-pressed="${!!S.e[id]}">${S.e[id]?'已放進錯題本':'其實是猜的，明天再考'}</button></div>`;
const passageH=(s,{fill,gloss,zh}={})=>{const f=gloss?glossH:esc,z=zh&&s.C?.length===s.P.length;return`<div class="passage">${z?'<button class="btn sm pzb" data-a="pz" aria-pressed="false">看中文</button>':''}${s.H?`<p class="hd">${esc(s.H)}</p>`:''}${s.P.map((p,i)=>(p.startsWith('## ')?`<h3 class="doc">${esc(p.slice(3))}</h3>`:`<p>${f(p).replace(/\[(\d)\]/g,(m,n)=>{const q=s.q[n-1];return fill?`<span class="blank fill">(${n}) ${esc(q.o[0])}</span>`:`<span class="blank">(${n})</span>`})}</p>`)+(z?`<p class="pz">${esc(s.C[i])}</p>`:'')).join('')}</div>`};
const stage=(names,i)=>`<ol class="stage">${names.map((n,k)=>`<li class="${k<i?'past':k===i?'on':''}">${k<i?TICK+' ':''}${n}</li>`).join('')}</ol>`;

/* ---------- 一次一題 ---------- */
let Q=null;
const startQ=(items,o)=>{const r=o.key&&rsGet(o.key),old=r&&r.q.every(x=>QX[x[0]]);
 const it=old?r.q.map(([id,ord,a])=>({q:QX[id],ord,a})):items.map(q=>({q,ord:shuffle([0,1,2,3]),a:null})),k=it.findIndex(x=>x.a==null);
 Q={items:it,i:k<0?it.length:k,ok:it.filter(x=>x.a!=null&&x.ord[x.a]===0).length,...o};if(old&&k>0)toast(`接著上次，從第 ${k+1} 題繼續`);qShow()};
const qSave=()=>{if(Q.key)rsSet(Q.key,{q:Q.items.map(x=>[x.q.id,x.ord,x.a])})};
const qShow=()=>{const x=Q.items[Q.i];if(!x){if(Q.key)rsEnd(Q.key);return Q.end(Q)}const q=x.q,L=isL(q),s=q.set&&SETS[q.set],cont=sameCtx(Q.items[Q.i-1]?.q,q),n=Q.items.filter((y,k)=>k>=Q.i&&sameCtx(q,y.q)).length;
 const bar=progH(Q.i,Q.items.length,Q.back,Q.back.includes('/'));
 x.t=0;let h=bar;
 if(L){h+=`<div id="stg">${stage(['盲聽','作答','看稿找線索','跟讀'],0)}</div>${L&&(cont||n>1)?`<p class="gray">${cont?'同一段錄音，這題只播題目。想再聽整段就按「再聽一次」。':`這段錄音有 ${n} 題，稿子在最後一題做完後才會出現。`}</p>`:''}${ctxH(q)}
  <div class="player"><button class="btn main" data-a="qplay">${IC.play}再聽一次</button><button class="btn" data-a="qplay" data-r=".72">慢速</button><span class="st" id="pst">播放中</span></div>
  <div id="ob" class="${q.ctx?.tab?g2(q,30):''}">${optsH(q,x.ord,null,{letters:q.part==='pic'})}</div><div id="fb"></div>`}
 else{const ctx=s&&s.P.length?passageH(s):'';h+=ctx+(Q.tag?`<p class="gray">${PART[q.part]}</p>`:'')+`<p class="stem en">${s&&s.part==='clz'?`第 (${q.q}) 格該填哪一個？`:esc(q.q).replace(/_{3}/g,'<span class="blank">　　</span>')}</p><div id="ob">${optsH(q,x.ord,null)}</div><div id="fb"></div>`}
 show(h);if(L)qPlay(0,cont)};
const qPlay=(r,only)=>{const x=Q.items[Q.i],p=$('#pst');if(p)p.textContent='播放中';x.t++;speak(audioOf(x.q,x.ord,only),{rate:r||1,end:()=>{const e=$('#pst');if(e)e.textContent='播放完畢';if(x.a==null){const g=$('#stg');if(g)g.innerHTML=stage(['盲聽','作答','看稿找線索','跟讀'],1)}}})};
const qPick=k=>{const x=Q.items[Q.i];if(!x||x.a!=null)return;x.a=k;const q=x.q,ok=x.ord[k]===0,more=sameCtx(q,Q.items[Q.i+1]?.q);if(ok)Q.ok++;record(q,ok,{err:Q.err});qSave();
 if(isL(q))hush();
 /* 作答後，選項和題目裡的字也可以點開看中文 */
 $('#ob').innerHTML=optsH(q,x.ord,k,{shown:1});if(!isL(q)&&!SETS[q.set]?.P.length){const st=$('.stem');if(st)st.innerHTML=fillH(q)}const pg=$('.passage');if(pg&&SETS[q.set]?.P.length)pg.outerHTML=passageH(SETS[q.set],{gloss:1,zh:1});const p=$('#pst');if(p)p.textContent=isL(q)&&!more?'看著稿再聽一次，然後跟著唸':'';const g=$('#stg');if(g)g.innerHTML=stage(['盲聽','作答','看稿找線索','跟讀'],more?1:2);
 $('#fb').innerHTML=`<div class="fb"><p class="verdict ${ok?'green':'red'}">${ok?'答對':'答錯'}</p><p>${esc(q.e)}</p>${tzH(q)}${Q.lesson?`<p class="gray small">這題考的是第 ${q.g+1} 課「${G[q.g].t}」</p>`:''}${isL(q)?(more?'<p class="gray">先做下一題，做完再看整段的稿。</p>':scriptH(q)):''}${ok?(Q.err?'':guessH(q.id)):whyH(q.id)}</div>
 <div class="actions"><button class="btn main big" data-a="qnext" data-primary>${Q.i+1<Q.items.length?'下一題':'看結果'}</button>${isL(q)&&!more?`<button class="btn" data-a="shadow">跟讀一遍</button>`:''}<span class="keys"><kbd>Enter</kbd> 下一題${isL(q)?'　<kbd>空白鍵</kbd> 再聽':''}</span></div>`;
 /* 捲到解說都看得到，但「答對／答錯」不能跑出畫面上緣 */
 const need=()=>{const f=$('#fb .fb').getBoundingClientRect();return Math.max(0,Math.min(f.bottom+$('#fb .actions').offsetHeight-innerHeight,f.top-12))},top=document.body.classList.contains('doing')&&NAR.matches?0:$('#top').offsetHeight;
 if(!ok&&$('#ob .ok').getBoundingClientRect().top-need()<top-4)$('#fb .verdict').insertAdjacentHTML('afterend',`<p class="ans_"><b class="green">${TICK} 正解 ${'ABCD'[x.ord.indexOf(0)]}</b>　<span class="en">${esc(q.o[0])}</span></p>`);
 const n=need();if(n>0)scrollBy(0,n)};
/* 跟讀:逐句播放,每句後面留時間給人唸 */
const shadow=()=>{const q=Q.items[Q.i].q,c=q.ctx,ls=q.part==='qa'?[['F',q.q]]:c?.lines?c.lines:c?.talk?splitS(c.talk).map(t=>['F',t]):[['F',q.o[0]]],a=[];
 ls.forEach(([v,t])=>splitS(t).forEach(z=>a.push({t:z,v},{pause:900+z.length*75})));
 const g=$('#stg');if(g)g.innerHTML=stage(['盲聽','作答','看稿找線索','跟讀'],3);toast('每句播完會停一下，換你大聲唸');speak(a,{rate:.9})};
/* 題目的第一句，清單用 */
const stemT=q=>esc((q.part==='clz'?`${SETS[q.set].t} 第 (${q.q}) 格`:q.q.replace(/^.*Question \d\.\s*/,'').replace(/^Look at the picture( again)?\.\s*/,'').replace(/_{3}/g,'＿＿')).slice(0,90));
/* 做完一組：答錯的一題一列，點開看解說。答對的收在下面 */
const wrongBody=items=>{const w=items.filter(x=>x.a!=null&&x.ord[x.a]!==0),k=items.filter(x=>x.a!=null&&x.ord[x.a]===0),li=x=>`<li><details class="ed"><summary class="it"><span class="t"><b class="${x.ord[x.a]?'red':'green'}">${x.ord[x.a]?CROSS:TICK}</b> <span class="en">${stemT(x.q)}</span></span><span class="r"></span></summary><div class="edx">${qFull(x.q,x.ord[x.a])}</div></details></li>`;
 return`${w.length?`<section><h2>答錯的 ${w.length} 題</h2><p class="gray">點開看解說。已放進錯題本，明天會再考。</p><ul class="list one">${w.map(li).join('')}</ul></section>`:''}${k.length?`<section><details class="okd"><summary>答對的 ${k.length} 題</summary><ul class="list one">${k.map(li).join('')}</ul></details></section>`:''}`};
const setDone=(id,c,n)=>{const r=S.s[id]||(S.s[id]={n:0});r.n++;r.c=c;r.t=n;r.d=tnum();save();markStep('set',id)};
const runSet=id=>{const s=SETS[id];if(!s||s.use!=='drill')return go('today');const b=isL(s)?'listen':'read';
 if(s.part==='clz'||s.part==='rc')return gStart(s);
 startQ(s.q,{key:'s:'+id,back:b,end:x=>{setDone(id,x.ok,s.q.length);finish({t:s.t,big:`${x.ok}<small> / ${s.q.length} 題答對</small>`,sub:x.ok/s.q.length>=.8?'已達練習目標 80%。':'練習目標是答對 80%，之後會再排到這一組。',body:wrongBody(x.items),back:b,backT:b==='listen'?'回聽力':'回閱讀'})}})};
const startG=(i,k)=>{const g=G[i];startQ(g.q.slice(k*6,k*6+6),{key:`g:${i}.${k}`,back:'grammar/'+i,end:x=>{const a=gScore(i),r=S.g[i]||(S.g[i]={n:0});a[k]=x.ok;r.a=a;r.k=k;r.n++;r.s=x.ok;r.d=tnum();save();markStep('gram',i);finish({t:`${g.t}，第 ${k+1} 組`,big:`${x.ok}<small> / 6 題答對</small>`,sub:x.ok>=5?'這一組過關。':'建議再看一次規則和「最常寫錯」。',body:wrongBody(x.items),back:'grammar/'+i,backT:'回這一課'})}})};
/* 混合練習：從學過的課各抽一題，上次答錯的優先，再來是沒做過的 */
const startMix=()=>{const ls=G.filter(g=>S.g[g.i]),pool=ls.length>=4?ls:G,w=q=>{const r=S.q[q.id];return(!r?1:r.ok?2+r.n*.1+r.d/1e6:0)+Math.random()*.5};
 let qs=[];for(let r=0;qs.length<10&&r<4;r++)shuffle(pool).forEach(g=>{const q=[...g.q].filter(q=>!qs.includes(q)).sort((a,b)=>w(a)-w(b))[0];if(q&&qs.length<10)qs.push(q)});
 startQ(shuffle(qs),{key:'mix',back:'grammar',lesson:1,end:x=>{const r=S.s.mix||(S.s.mix={n:0});r.n++;r.d=tnum();save();markStep('mix');const bad=[...new Set(x.items.filter(y=>y.ord[y.a]!==0).map(y=>y.q.g))];
  finish({t:'混合練習完成',big:`${x.ok}<small> / ${x.items.length} 題答對</small>`,body:wrongBody(x.items)+(bad.length?`<section><h2>該回去看的課</h2><ul class="list">${bad.map(g=>`<li><a href="#grammar/${g}"><span class="t">${g+1}. ${G[g].t}<small>${enH(G[g].s)}</small></span></a></li>`).join('')}</ul></section>`:''),back:'grammar',backT:'回文法'})}})};

/* ---------- 一篇文章多題 ---------- */
let P=null;
const gStart=s=>{const r=rsGet('s:'+s.id),old=r?.ord?.length===s.q.length;P={s,v:'p',y:{},ord:old?r.ord:s.q.map(()=>shuffle([0,1,2,3])),a:old?[...r.a]:s.q.map(()=>null),shown:false,cur:0};
 if(old){P.cur=Math.max(0,P.a.indexOf(null));toast('上次選的答案還在，接著做')}else P.t0=Date.now();gShow()};
/* 從打開到對答案的時間。接著上次做的不算 */
const gLim=s=>s.h?(s.part==='clz'?5:8):s.part==='clz'?4:s.H.includes('長文')?7:5;
const gTime=()=>P.sec!=null&&P.sec<1800?`<span class="gray">用了 <b class="${P.sec<=gLim(P.s)*60?'green':'orange'}">${mmss(P.sec)}</b>，建議 ${gLim(P.s)} 分鐘內</span>`:'';
const gSave=()=>rsSet('s:'+P.s.id,{ord:P.ord,a:P.a});
/* 段落填空：文章在左邊，右邊只放目前這一格的選項。選了就填進文章，跳到下一個空格 */
const czPass=()=>`<div class="passage">${P.s.P.map(p=>`<p>${esc(p).replace(/\[(\d)\]/g,(m,n)=>{const i=n-1,a=P.a[i];return`<button class="cz ${i===P.cur?'on':''}" data-a="czgo" data-i="${i}" aria-label="第 ${n} 格${a==null?'，還沒填':''}">(${n})${a==null?'':' '+esc(P.s.q[i].o[P.ord[i][a]])}</button>`})}</p>`).join('')}</div>`;
const czPick=k=>{P.a[P.cur]=k;gSave();const n=P.a.length;for(let j=1;j<n;j++){const i=(P.cur+j)%n;if(P.a[i]==null){P.cur=i;break}}gShow(true)};
const czShow=keep=>{const s=P.s,i=P.cur,q=s.q[i],left=P.a.filter(a=>a==null).length;
 show(`${backBtn('read','閱讀')}<h1>${s.t}</h1><p class="lead">先把整篇讀過一遍，再一格一格選。想改哪一格，就按文章裡的那一格。</p><div class="split"><div class="lft">${czPass()}</div><div class="czo"><p class="stem"><b>第 (${i+1}) 格</b></p><div id="ob" class="${g2(q)}">${optsH(q,P.ord[i],P.a[i],{act:'czpick'})}</div></div></div>
 <div class="actions"><button class="btn big ${left?'':'main'}" data-a="gcheck" data-primary>對答案</button><span class="gray">${left?`還有 ${left} 格沒填`:'都填好了'}</span><span class="keys"><kbd>1</kbd>–<kbd>4</kbd> 選答案</span></div>`,keep);
 if(keep&&innerWidth<1080){const r=$('.cz.on').getBoundingClientRect();if(r.top<0||r.bottom>$('.czo').getBoundingClientRect().top-8)scrollBy(0,r.top-90)}};
const czDone=()=>{const s=P.s;show(`${backBtn('read','閱讀')}<h1>${s.t}</h1><p class="lead">每個英文字都可以點開看意思，看不懂整句就按文章右上角的「看中文」。</p><div class="split"><div class="lft">${passageH(s,{fill:1,gloss:1,zh:1})}</div><div class="czr">${s.q.map((q,i)=>{const a=P.ord[i][P.a[i]];return`<section><p><b>(${i+1})</b> <b class="en green">${TICK} ${esc(q.o[0])}</b>${a?`　<span class="red">${CROSS} 你選 <span class="en">${esc(q.o[a])}</span></span>`:''}</p><p>${esc(q.e)}</p>${a?whyH(q.id):guessH(q.id)}</section>`}).join('')}</div></div>
 <div class="actions"><button class="btn main big" data-a="gend" data-primary>看完解說，繼續</button><b>${P.c} / ${s.q.length} 題答對</b>${gTime()}</div>`,true)};
const gShow=keep=>{const s=P.s,sh=P.shown;if(s.part==='clz')return sh?czDone():czShow(keep);
 const left=P.a.filter(a=>a==null).length;
 show(`${backBtn('read','閱讀')}<h1>${s.t}</h1><p class="lead">${sh?'每個英文字都可以點開看意思，看不懂整句就按文章右上角的「看中文」。':`先看題目再讀文章，建議 ${gLim(s)} 分鐘內完成。`}</p>
 <div class="seg vt" role="group" aria-label="看文章或題目">${[['p','文章'],['q',`題目 <span id="gn">${sh?P.c:s.q.length-left} / ${s.q.length}</span>`]].map(([v,t])=>`<button data-a="gview" data-v="${v}" aria-pressed="${P.v===v}">${t}</button>`).join('')}</div>
 <div class="split vs" data-v="${P.v}"><div class="lft">${passageH(s,{gloss:sh,zh:sh})}</div><div class="qs">
 ${s.q.map((q,i)=>`<section id="q${i}"><p class="stem en"><b>${i+1}.</b> ${sh?glossH(q.q):esc(q.q)}</p>${optsH(q,P.ord[i],P.a[i],{shown:sh,act:'gpick',id:i})}${sh?`<p>${P.ord[i][P.a[i]]===0?`<b class="green">${TICK} 答對</b>`:`<b class="red">${CROSS} 答錯</b>`}　${esc(q.e)}</p>${P.ord[i][P.a[i]]===0?guessH(q.id):whyH(q.id)}`:''}</section>`).join('')}</div></div>
 <div class="actions">${sh?`<button class="btn main big" data-a="gend" data-primary>看完解說，繼續</button><b>${P.c} / ${s.q.length} 題答對</b>${gTime()}`:`<button class="btn main big toq" data-a="gview" data-v="q">讀完了，看題目</button><button class="btn big ${left?'':'main'} chk" data-a="gcheck" data-primary>對答案</button><span class="gray chk" id="gleft">${left?`還有 ${left} 題沒答`:'都答完了'}</span>`}</div>`,sh)};
/* 窄畫面：文章和題目分開看，各自記住看到哪裡 */
const gView=v=>{if(!P||P.v===v)return;P.y[P.v]=scrollY;P.v=v;$('.split').dataset.v=v;$$('.vt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
 const t=$('.vt').offsetParent?$('.split').getBoundingClientRect().top+scrollY-$('.vt').offsetHeight-12:0;scrollTo(0,P.y[v]??Math.min(scrollY,t))};
const gCheck=()=>{const m=P.a.findIndex(a=>a==null);if(m>=0){toast(`第 ${m+1} 題還沒答`);if(P.s.part==='clz'){P.cur=m;return gShow(true)}gView('q');$('#q'+m).scrollIntoView({block:'center'});return}
 P.shown=true;P.v='q';P.y={};if(P.t0)P.sec=Math.round((Date.now()-P.t0)/1000);rsEnd('s:'+P.s.id);P.s.q.forEach((q,i)=>record(q,P.ord[i][P.a[i]]===0));P.c=P.a.filter((a,i)=>P.ord[i][a]===0).length;setDone(P.s.id,P.c,P.s.q.length);gShow();scrollTo(0,0)};

/* ---------- 聽力、閱讀清單 ---------- */
const lens=a=>{const l=a.map(s=>s.q.length),x=Math.min(...l),y=Math.max(...l);return x===y?x:`${x} 到 ${y}`};
/* 一次只看一種題型：分頁籤 → 怎麼做 → 題組 */
const setList=(key,parts,rec,h)=>{const p=parts.includes(TB[key])?TB[key]:rec.part,a=acc(p+(h?'2':'')),ss=drill(p,h),r=tipOf(PART[p],h),s=p===rec.part?rec:weakFirst(ss);
 return sideH(tabsH(key,p,parts.map(x=>{const d=drill(x,h);return[x,PART[x],`${d.filter(s=>S.s[s.id]).length} / ${d.length}`]})),`<div class="row between lh"><h2><span class="de">${PART[p]}</span><span class="gray small">正式考 ${r[1]} 題，這裡每組 ${lens(ss)} 題${a.n?`。最近 ${a.n} 題答對 <b class="${a.v>=80?'green':''}">${a.v}%</b>`:''}</span></h2><div class="row"><button class="btn main" data-a="go" data-h="${key}/${s.id}" data-primary>開始第 ${nameOf(s.t).no} 組</button>${key==='listen'?'<button class="btn" data-a="go" data-h="listen/dict">聽寫 5 句</button>':''}</div></div>${tipH(PART[p],h,ss.some(x=>S.s[x.id]))}
 <ul class="list">${ss.map(x=>{const r=S.s[x.id],n=nameOf(x.t);return rowH(key+'/'+x.id,n.no,n.t,rsGet('s:'+x.id)?'<b>做到一半</b>':r?scoreH(r.c,r.t):'還沒做',x===s)}).join('')}</ul>`)};
const opened=(key,id)=>{const s=SETS[id];if(s){TB[key]=s.part;setH(s.h)}return runSet(id)};
const vListen=(id)=>{if(id==='dict')return startDict();if(id)return opened('listen',id);
 const h=curH(),ps=h?LP2:LP,s=weakFirst(ps.flatMap(p=>drill(p,h)));
 show(`${ph(1)}${setList('listen',ps,s,h)}`)};
const vRead=(id)=>{if(id)return opened('read',id);const h=curH(),s=weakFirst(RP.flatMap(p=>drill(p,h)));
 show(`${ph(1)}${setList('read',RP,s,h)}`)};

/* ---------- 對照(逐字比對) ---------- */
const expand=s=>norm(s).replace(/\bcan't\b/g,'can not').replace(/\bcannot\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/-/g,' ').replace(/(^|\s)'|'(\s|$)/g,' ').split(/\s+/).filter(Boolean);
const lcs=(a,b)=>{const m=a.length,n=b.length,t=Array.from({length:m+1},()=>new Uint16Array(n+1));for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)t[i][j]=a[i]===b[j]?t[i+1][j+1]+1:Math.max(t[i+1][j],t[i][j+1]);
 const o=[];let i=0,j=0;while(i<m&&j<n){if(a[i]===b[j]){o.push(['=',a[i]]);i++;j++}else if(t[i+1][j]>=t[i][j+1])o.push(['-',a[i++]]);else o.push(['+',b[j++]])}while(i<m)o.push(['-',a[i++]]);while(j<n)o.push(['+',b[j++]]);return o};
/* 把範文逐字列出,標出沒寫到(黃底)的字;另外列出多寫的字 */
/* swap：句型翻譯用。前後子句對調也是對的，挑和使用者寫法最接近的那個順序來比 */
const turns=s=>{const w=expand(s),o=[];s.split(',').slice(0,-1).reduce((a,x)=>{a+=expand(x).length;o.push(a);return a},0);
 w.forEach((x,i)=>{if(i>1&&(/^(because|when|while|if|unless|until|before|after|since|although|though|despite|whenever|once)$/.test(x)&&w[i-1]!=='even'||x==='even'&&/^(if|though)$/.test(w[i+1])||x==='as'&&/^(soon|long)$/.test(w[i+1])))o.push(i)});return[...new Set(o)].map(i=>[...w.slice(i),...w.slice(0,i)])};
const diffH=(model,user,swap)=>{const u=expand(user),m=expand(model),all=m.length,run=w=>{const d=lcs(w,u);return{d,hit:d.filter(x=>x[0]==='=').length}};let b=run(m),sw=false;
 if(swap)turns(model).forEach(w=>{const x=run(w);if(x.hit>b.hit+1){b=x;sw=true}});
 const{d,hit}=b,cap={i:'I'};model.split(/(?<=[.?!])\s+/).forEach(s=>s.split(/\s+/).slice(1).forEach(x=>{const y=x.replace(/[^A-Za-z']/g,'');if(/^[A-Z]/.test(y))cap[y.toLowerCase()]=y}));
 return{sw,rate:all?hit/Math.max(all,expand(user).length):0,html:`<span class="en diff">${d.map(([k,w],i)=>[k,cap[w]||(i?w:w[0].toUpperCase()+w.slice(1))]).map(([k,w])=>k==='='?esc(w):k==='-'?`<span class="miss">${esc(w)}</span>`:`<span class="extra">${esc(w)}</span>`).join(' ')}</span>`}};
const DLEG='<p class="gray small"><span class="diff"><span class="miss">黃底</span></span> 是範例有、你沒寫到的；<span class="diff"><span class="extra">紅色刪除線</span></span> 是你多寫的。</p>';

/* ---------- 聽寫 ---------- */
let D=null;
const startDict=()=>{const k=V.filter(v=>vs(v.i)&&v.plain.split(' ').length<=11),pool=k.length>=5?k:V.slice(0,40).filter(v=>v.plain.split(' ').length<=9);D={q:shuffle(pool).slice(0,5),i:0,r:[]};dShow()};
const dShow=()=>{const v=D.q[D.i];if(!v){S.s.dict={n:(S.s.dict?.n||0)+1,d:tnum()};save();markStep('dict');const a=Math.round(D.r.reduce((x,y)=>x+y,0)/D.r.length*100);return finish({t:'聽寫完成',big:`${a}<small>% 的字寫對</small>`,sub:'聽不出來的多半是連音和弱讀的小字（a、the、to、of）。',back:'listen',backT:'回聽力'})}
 D.done=false;show(`${progH(D.i,5,'listen')}<h1>聽一句，寫一句</h1><p class="lead">可以重播幾次，標點和大小寫不用在意。</p>
 <div class="player"><button class="btn main" data-a="say" data-t="${esc(v.plain)}">${IC.play}再聽一次</button><button class="btn" data-a="say" data-t="${esc(v.plain)}" data-r=".7">慢速</button></div>
 <textarea id="dt" aria-label="寫下聽到的句子" spellcheck="false" autocapitalize="off"></textarea><div id="fb" style="margin-top:16px"></div><div class="actions" id="da"><button class="btn main big" data-a="dcheck" data-primary>對答案</button><span class="keys"><kbd>Enter</kbd> 對答案</span></div>`);
 $('#dt').focus({preventScroll:true});speak([{t:v.plain,v:D.i%2?'M':'F'}])};
const dCheck=()=>{if(D.done)return;const v=D.q[D.i],u=$('#dt').value;if(!u.trim()){toast('先寫下你聽到的字，聽到幾個寫幾個');return}D.done=true;const r=diffH(v.plain,u);D.r.push(r.rate);$('#dt').disabled=true;
 $('#fb').innerHTML=`<div class="fb"><p class="verdict ${r.rate===1?'green':''}">${r.rate===1?'全對':`寫對 ${Math.round(r.rate*100)}%`}</p><p>${r.html}</p><p class="en"><b>${esc(v.plain)}</b></p><p class="gray">${esc(v.exz)}</p>${r.rate<1?DLEG:''}</div>`;
 $('#da').innerHTML=`<button class="btn main big" data-a="dnext" data-primary>${D.i<4?'下一句':'看結果'}</button>`;speak([{t:v.plain,v:'F'}])};

/* 清單頁的主要按鈕：先做還沒練過的，都練過就挑最久沒練的 */
const nextOf=(all,st)=>all.find(x=>!st[x.id]?.n)||[...all].sort((a,b)=>st[a.id].d-st[b.id].d)[0];
/* 寫作和口說的清單頁。ks：[代號, 名稱, 說明, 對應的題型攻略] */
const outList=(key,ks,all_,st,right,foot,sub=()=>'')=>{const h=curH(),all=all_.filter(w=>w.h===h),cur=ks.some(x=>x[0]===TB[key])?TB[key]:ks[0][0],k=ks.find(x=>x[0]===cur),ls=all.filter(w=>w.k===cur),s=nextOf(ls,st);
 return sideH(tabsH(key,cur,ks.map(([c,t])=>{const l=all.filter(w=>w.k===c);return[c,t,`${l.filter(w=>st[w.id]?.n).length} / ${l.length}`]})),`<div class="row between lh"><h2 class="de">${k[1]}</h2><div class="row"><button class="btn main" data-a="go" data-h="${key}/${s.id}" data-primary>開始第 ${ls.indexOf(s)+1} 組</button></div></div><p class="gray">${k[2]}</p>${k[3]?tipH(k[3],h,ls.some(x=>st[x.id]?.n)):''}
 <ul class="list">${ls.map((w,i)=>{const n=nameOf(w.t,'');return rowH(key+'/'+w.id,i+1,n.t+sub(w),right(st[w.id]),w===s)}).join('')}</ul><p class="gray small foot">${foot}</p>`)};

/* ---------- 寫作 ---------- */
let WS=null;
const doneW=(id,x={})=>{const r=S.w[id]||(S.w[id]={n:0});r.n++;r.d=tnum();Object.assign(r,x);save();markStep('write',id)};
const vWrite=id=>{
 if(!id){const h=curH();return show(`${ph(1)}${outList('write',h?[['sent','句型翻譯','先練單句。每組一個重點句型，5 句。'],['pass','中譯英','考試第一部分，佔 40%。','中譯英'],['essay','引導寫作','考試第二部分，佔 60%，150 到 180 字。題目給兩個重點，兩點都要回答。','引導寫作']]:[['sent','句型翻譯','先練單句。每組一個重點句型，5 句。'],['pass','中譯英','考試第一部分，佔 40%。','中譯英'],['essay','英文作文','考試第二部分，佔 60%，約 120 字（8 至 12 句）。','英文作文']],WR,S.w,r=>r?.n?`練過 ${r.n} 次`:r?.x?'<b>有草稿</b>':'還沒做',`正式考試 ${h?50:40} 分鐘、2 題，80 分通過。寫之前可以先看<a href="#notes/${h?'wsent2':'wsent'}">寫作句型</a>。`)}`)}
 const w=byId(WR,id);if(!w||!['sent','pass','essay'].includes(w.k))return go('write');TB.write=w.k;setH(w.h);
 if(w.k==='sent'){WS={w,i:0,ok:0};return wsShow()}
 const r=S.w[id]||{},es=w.k==='essay';
 show(`${backBtn('write','寫作',1)}<h1>${w.t}</h1>${es?'<div class="split"><div class="lft">':''}<div class="panel" style="font-size:var(--s3)">${esc(w.C)}</div>
 ${es?`<section><h2>先照這個順序想內容</h2><ul class="ruleset">${w.O.map(o=>`<li>${esc(o)}</li>`).join('')}</ul></section><section><h2>可以用的句子</h2><ul class="ruleset">${w.U.map(o=>`<li class="en">${esc(o)}</li>`).join('')}</ul></section></div><div>`:''}
 <section><h2>你的${es?'作文':'翻譯'}</h2><textarea id="wt" class="${es?'tall':''}" data-id="${id}" spellcheck="false" aria-label="輸入英文">${esc(r.x||'')}</textarea><p class="gray num" id="wc" style="margin-top:6px"></p></section>${es?'</div></div>':''}
 <div id="fb"></div><div class="actions" id="wa"><button class="btn main big" data-a="wmodel" data-id="${id}" data-primary>寫完了，看範例</button></div>`);wcount()};
/* 目標字數、檢查重點：中級和中高級不同 */
const goalW=w=>w.h?'（目標 150 到 180 字，分成三到四段）':'（目標約 120 字、8 至 12 句）';
const ckW=w=>w.h?['(1) 和 (2) 兩點都寫到，篇幅差不多','分成三到四段，一段只講一個重點','用了三種以上的連接詞，沒有重複','有一兩句比較長的句子（關係子句、分詞構句、If …）','主詞和動詞一致，前後時態一致','150 到 180 字']:['內容有回答題目的每一點','有開頭、經過、結尾','用了連接詞（However、Therefore、First）','過去的事都用過去式','主詞和動詞一致（he goes、they go）','約 120 字，8 到 12 句'];
/* 範文用「｜」分段 */
const paraH=t=>t.split('｜').map(p=>`<p>${glossH(p)}</p>`).join(''),flat=t=>t.replaceAll('｜',' ');
const wcount=()=>{const t=$('#wt');if(!t)return;const n=(t.value.match(/[A-Za-z0-9'’-]+/g)||[]).length,s=(t.value.match(/[.!?](\s|$)/g)||[]).length,w=byId(WR,t.dataset.id);$('#wc').textContent=`${n} 字、${s} 句${w.k==='essay'?goalW(w):''}　草稿會自動保存`};
const wModel=id=>{const w=byId(WR,id),t=$('#wt').value.trim();if(t.split(/\s+/).length<8){toast('先自己寫，寫不完整也沒關係');$('#wt').focus();return}
 const es=w.k==='essay',ck=es?ckW(w):w.K;
 $('#fb').innerHTML=`<div class="fb"><h2>${es?'範文':'參考翻譯'}</h2><div class="passage">${paraH(w.A)}</div><p>${sayBtn(flat(w.A),'朗讀範例')}</p><h2>${es?'自己檢查這幾點':'這段的關鍵寫法'}</h2><ul class="ruleset">${ck.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>${es?'<p class="gray">官方評分 0 到 5 級分。4 級分的標準是：內容符合題目、組織大致完整、字彙句型正確，小錯不影響理解。</p>':'<p class="gray">翻譯不只一種寫法，意思完整、文法正確就可以。</p>'}</div>`;
 $('#wa').innerHTML=`<button class="btn main big" data-a="wfin" data-id="${id}" data-primary>完成</button><button class="btn" data-a="wcopy" data-id="${id}">複製去請 Claude 批改</button>`;$('#fb').scrollIntoView()};
const wCopy=id=>{const w=byId(WR,id),t=(S.w[id]?.x||'').trim();if(!t){toast('還沒有內容可以複製');return}
 const s=`請依全民英檢${w.h?'中高級':'中級'}寫作的評分標準（0 到 5 級分，看內容、組織、文法、用字、拼字標點），用繁體中文批改我的${w.k==='essay'||w.k==='me'?(w.h?'引導寫作（150 到 180 字）':'英文作文'):'中譯英'}。\n\n請給我：\n1. 估計幾級分，以及理由\n2. 逐句列出錯誤：原句 → 改法 → 為什麼\n3. 最該先改進的 2 件事\n4. 保留我的原意，改寫成 4 到 5 級分的版本\n\n題目：${w.C}\n\n我的答案：\n${t}`;
 navigator.clipboard?.writeText(s).then(()=>toast('已複製，貼到 Claude 對話就可以批改'),()=>toast('複製失敗，請手動選取文字'))};
const wsShow=()=>{const s=WS.w.S[WS.i];if(!s){doneW(WS.w.id,{c:WS.ok});return finish({t:WS.w.t,big:`${WS.ok}<small> / 5 句自評寫對</small>`,sub:'寫錯的句型，過幾天會再排到。',back:'write',backT:'回寫作'})}
 show(`${progH(WS.i,5,'write')}<p class="gray">翻成英文</p><h1 style="margin-bottom:14px">${esc(s[0])}</h1><p><span class="gray">用這個句型：</span><b>${esc(s[2])}</b></p>
 <textarea id="st" spellcheck="false" aria-label="輸入英文句子"></textarea><div id="fb" style="margin-top:16px"></div><div class="actions" id="sa"><button class="btn main big" data-a="wscheck" data-primary>對答案</button><span class="keys"><kbd>Enter</kbd> 對答案</span></div>`);$('#st').focus({preventScroll:true})};
const wsCheck=()=>{const s=WS.w.S[WS.i],u=$('#st').value;if(!u.trim()){toast('先試著寫，寫一半也可以');return}const r=diffH(s[1],u,true);$('#st').disabled=true;
 $('#fb').innerHTML=`<div class="fb">${r.rate===1&&expand(u).length===expand(s[1]).length?`<p class="verdict green">${r.sw?'寫對了，和範例只差前後對調':'和範例完全一樣'}</p>`:`<p>${r.html}</p>${DLEG}${r.sw?'<p class="gray small">你把前後兩段對調了，這樣也對，所以用你的順序來比。</p>':''}`}<div class="row" style="flex-wrap:nowrap;margin-bottom:10px">${sayBtn(s[1])}<b class="en">${esc(s[1])}</b></div><p class="gray">寫法不只一種。重點看句型和時態有沒有對。</p></div>`;
 $('#sa').innerHTML=`<button class="btn main big" data-a="wsok" data-v="1" data-primary>句型寫對了</button><button class="btn big" data-a="wsok" data-v="0">有寫錯</button>`};

/* ---------- 口說 ---------- */
const REC={mr:null,st:null,url:null,ch:[]};
const recStart=async()=>{recStop(true);REC.url=null;try{const st=await navigator.mediaDevices.getUserMedia({audio:true});REC.st=st;REC.ch=[];const mr=new MediaRecorder(st);REC.mr=mr;mr.ondataavailable=e=>e.data.size&&REC.ch.push(e.data);
  mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(REC.drop)return;REC.url=URL.createObjectURL(new Blob(REC.ch,{type:mr.mimeType}));const e=$('#mine');if(e)e.innerHTML=`<p style="margin:0 0 6px"><b>你的錄音</b></p><audio controls src="${REC.url}"></audio>`};REC.drop=false;mr.start();return true}
 catch(e){const m=$('#mine');if(m)m.innerHTML='<p class="gray">麥克風沒有開啟，所以沒有錄音。仍可照時間開口練習。要錄音的話，請在瀏覽器詢問時選「允許」。</p>';return false}};
const recStop=drop=>{if(REC.mr&&REC.mr.state!=='inactive'){REC.drop=!!drop;REC.mr.stop()}};
let CD=null;const countdown=(sec,el,end)=>{clearInterval(CD);const t=Date.now()+sec*1000;const f=()=>{const l=Math.max(0,Math.ceil((t-Date.now())/1000)),e=$(el);if(!e){clearInterval(CD);return}e.textContent=mmss(l);if(l<=0){clearInterval(CD);end()}};f();CD=setInterval(f,250)};
const doneS=id=>{const r=S.sp[id]||(S.sp[id]={n:0});r.n++;r.d=tnum();save();markStep('speak',id)};
let K=null;
const vSpeak=id=>{
 if(!id){const h=curH();return show(`${ph(1)}${outList('speak',h?[['ans','回答問題','考試第一部分，8 題。前 4 題各 15 秒，後 4 題各 30 秒。','回答問題'],['desc','看圖敘述','考試第二部分，1 題。看圖 30 秒，回答 90 秒。','看圖敘述'],['disc','申述','考試第三部分，1 題。準備 90 秒，說出看法和理由 90 秒，準備時可以寫筆記。','申述']]:[['read','朗讀短文','考試第一部分，2 篇。看 1 分鐘，2 分鐘內唸完。','朗讀短文'],['ans','回答問題','考試第二部分，10 題。題目播兩次，第 1–5 題各 15 秒，第 6–10 題各 30 秒。','回答問題'],['desc','看圖敘述','考試第三部分，1 題。看圖 30 秒，回答 90 秒。','看圖敘述']],SP,S.sp,r=>r?`練過 ${r.n} 次`:'還沒做',`正式考試約 15 分鐘、${h?10:13} 題，對著麥克風錄音，80 分通過。這裡的錄音離開畫面就清除。說之前可以先看<a href="#notes/${h?'ssent2':'ssent'}">口說句型</a>。`,w=>w.k==='read'?`<span class="en">${esc(w.P.split(' ').slice(0,7).join(' '))} …</span>`:w.k==='disc'?`<small>${esc(w.Z)}</small>`:'')}`)}
 const s=byId(SP,id);if(!s||!['read','ans','desc','disc'].includes(s.k))return go('speak');TB.speak=s.k;setH(s.h);K={s,i:0};
 if(s.k==='read')return show(`${backBtn('speak','口說',1)}<h1>${s.t}</h1>${stage(['聽示範','錄自己的','比較'],0)}
  <div class="player top"><button class="btn" data-a="say" data-t="${esc(s.P)}">${IC.play}聽示範</button><button class="btn" data-a="say" data-t="${esc(s.P)}" data-r=".75">慢速</button><button class="btn" data-a="rrec">${IC.rec}<span>開始錄音</span></button><span class="clock" id="rt"></span></div><div id="mine" style="margin-bottom:16px"></div><div class="passage big">${glossH(s.P)}</div><p class="trap" style="border:0;padding:0"><b>發音重點</b>　${esc(s.T)}</p><div id="asr"></div>
  <div class="actions"><button class="btn main big" data-a="spdone" data-primary>練完了</button>${'webkitSpeechRecognition'in window?'<button class="btn" data-a="asr">檢查發音（語音辨識）</button>':''}</div>`);
 if(s.k==='desc')return show(`${backBtn('speak','口說',1)}<h1>${s.t}</h1><div class="player top"><span id="kst">順序：地點 → 人物 → 動作 → 物品 → 自己的經驗</span><span class="clock" id="rt"></span></div>${PIC(s.G)}<ul class="ruleset" style="margin-bottom:20px">${s.N.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><div id="mine" style="margin-bottom:16px"></div><div id="fb"></div><div class="actions" id="ka"><button class="btn main big" data-a="dstart" data-primary>開始計時</button><button class="btn" data-a="kans">直接看範例</button></div>`);
 if(s.k==='disc')return show(`${backBtn('speak','口說',1)}<h1>${s.t}</h1><div class="player top"><span id="kst">先花 90 秒想：立場 → 兩個理由 → 一個例子 → 結論</span><span class="clock" id="rt"></span></div><div class="passage big"><p>${glossH(s.C)}</p><details><summary>看中文</summary><p>${esc(s.Z)}</p></details></div>
  <section><h2>筆記</h2><textarea id="dn" spellcheck="false" aria-label="筆記" placeholder="只寫關鍵字，不要寫整句"></textarea></section><div id="mine" style="margin-bottom:16px"></div><div id="fb"></div><div class="actions" id="ka"><button class="btn main big" data-a="dstart" data-primary>開始計時</button><button class="btn" data-a="kans">直接看範例</button></div>`);
 kShow()};
const kShow=()=>{const s=K.s,q=s.Q[K.i];if(!q){doneS(s.id);return finish({t:s.t,sub:'講不順的題目，把範例大聲唸三遍，再換成自己的內容。',back:'speak',backT:'回口說'})}
 K.on=false;show(`${progH(K.i,s.Q.length,'speak')}<h1 id="kq">仔細聽題目</h1><p class="lead">題目播兩次，播完有 ${q[0]} 秒回答。不必每句都完整，但要一直說。</p><div class="player"><span class="clock" id="rt">${mmss(+q[0])}</span><span class="st" id="kst">按開始後播放題目</span></div><div id="mine" style="margin-bottom:16px"></div><div id="fb"></div>
 <div class="actions" id="ka"><button class="btn main big" data-a="kgo" data-primary>開始</button><button class="btn" data-a="kans">直接看範例</button></div>`)};
const kGo=()=>{const q=K.s.Q[K.i];$('#ka').innerHTML=`<button class="btn" data-a="kans" data-primary>提早結束</button>`;$('#kst').textContent='播放題目';
 speak([{t:q[1],v:'M'},{pause:1200},{t:q[1],v:'M'}],{end:async()=>{if(!$('#kst'))return;$('#kst').textContent='換你說';K.on=true;recStart();countdown(+q[0],'#rt',kAns)}})};
const kAns=()=>{clearInterval(CD);hush();recStop();const s=K.s,d=s.k!=='ans',a=d?s.A:s.Q[K.i][2];
 if(!d)$('#kq').textContent=s.Q[K.i][1];$('#kst').textContent='時間到，對照範例';
 $('#fb').innerHTML=`<div class="fb">${s.O?`<h2>可以這樣安排</h2><ul class="ruleset">${s.O.map(o=>`<li>${enH(o)}</li>`).join('')}</ul>`:''}<h2>範例回答</h2><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${sayBtn(a,'播放範例')}<p class="en">${glossH(a)}</p></div></div>`;
 $('#ka').innerHTML=d?`<button class="btn main big" data-a="spdone" data-primary>練完了</button><button class="btn" data-a="go" data-h="speak/${s.id}">再說一次</button>`:`<button class="btn main big" data-a="knext" data-primary>${K.i+1<s.Q.length?'下一題':'完成'}</button><button class="btn" data-a="kretry">這題再說一次</button>`};
const dStart=()=>{$('#ka').innerHTML='<button class="btn main" data-a="dsay" data-primary>準備好了，開始說</button>';const x=K.s.k==='disc';$('#kst').textContent=x?'準備中，寫下關鍵字':'看圖準備';if(x)$('#dn').focus({preventScroll:true});countdown(x?90:30,'#rt',dSay)};
const dSay=()=>{clearInterval(CD);$('#kst').textContent='換你說，說滿 90 秒';$('#ka').innerHTML='<button class="btn" data-a="kans" data-primary>說完了</button>';recStart();countdown(90,'#rt',kAns)};
let asrOn=null;
const asr=()=>{const R=window.webkitSpeechRecognition;if(asrOn){asrOn.stop();return}hush();recStop();const r=new R(),tgt=K.s.P;let txt='';asrOn=r;r.lang='en-US';r.continuous=true;r.interimResults=false;const b=$('[data-a=asr]');b.textContent='唸完了，停止辨識';$('#asr').innerHTML='<p>請開始朗讀整段。聲音會傳到瀏覽器廠商的雲端服務做辨識。</p>';
 r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)txt+=' '+e.results[i][0].transcript};
 r.onerror=e=>{const x=$('#asr');if(x&&e.error!=='no-speech')x.innerHTML='<p class="gray">語音辨識無法使用。需要連上網路，並允許使用麥克風。</p>'};
 r.onend=()=>{asrOn=null;const x=$('#asr'),bb=$('[data-a=asr]');if(bb)bb.textContent='檢查發音（語音辨識）';if(!x||!txt.trim())return;const d=diffH(tgt,txt);x.innerHTML=`<div class="fb"><p class="verdict">辨識出 ${Math.round(d.rate*100)}% 的字</p><p>${d.html}</p><p class="gray small">黃底是沒辨識出來的字，多聽幾次示範再唸。語音辨識由瀏覽器廠商的雲端服務處理，結果僅供參考。</p></div>`};
 try{r.start()}catch(e){asrOn=null}};

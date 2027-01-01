/* ---------- 模擬考與診斷 ---------- */
const EX={
 diag:{t:'診斷測驗',L:['d-pic','d-qa','d-conv','d-talk'],R:['d-voc','d-clz','d-rc'],min:15},
 mock1:{t:'模擬考 第 1 回',L:['m1-pic','m1-qa','m1-conv','m1-talk'],R:['m1-voc','m1-clz1','m1-clz2','m1-rc1','m1-rc2','m1-rc3','m1-rc4','m1-rc5'],min:45},
 mock2:{t:'模擬考 第 2 回',L:['m2-pic','m2-qa','m2-conv','m2-talk'],R:['m2-voc','m2-clz1','m2-clz2','m2-rc1','m2-rc2','m2-rc3','m2-rc4','m2-rc5'],min:45},
 mock3:{t:'模擬考 第 3 回',L:['m3-pic','m3-qa','m3-conv','m3-talk'],R:['m3-voc','m3-clz1','m3-clz2','m3-rc1','m3-rc2','m3-rc3','m3-rc4','m3-rc5'],min:45},
 hm1:{h:1,t:'中高級模擬考 第 1 回',L:['hm1-qa','hm1-conv','hm1-talk'],R:['hm1-voc','hm1-clz1','hm1-clz2','hm1-rc1','hm1-rc2','hm1-rc3','hm1-rc4'],min:50},
 hm2:{h:1,t:'中高級模擬考 第 2 回',L:['hm2-qa','hm2-conv','hm2-talk'],R:['hm2-voc','hm2-clz1','hm2-clz2','hm2-rc1','hm2-rc2','hm2-rc3','hm2-rc4'],min:50},
 hm3:{h:1,t:'中高級模擬考 第 3 回',L:['hm3-qa','hm3-conv','hm3-talk'],R:['hm3-voc','hm3-clz1','hm3-clz2','hm3-rc1','hm3-rc2','hm3-rc3','hm3-rc4'],min:50},
 hm4:{h:1,t:'中高級模擬考 第 4 回',L:['hm4-qa','hm4-conv','hm4-talk'],R:['hm4-voc','hm4-clz1','hm4-clz2','hm4-rc1','hm4-rc2','hm4-rc3','hm4-rc4'],min:50}};
const exQ=(id,k)=>EX[id][k].flatMap(s=>SETS[s].q);
const exOrd=q=>shuffle([0,1,2,3],q.id+S.cur.seed);
let exT=null;
const vMock=(id,sub)=>{
 if(id==='r')return vResult(+sub);
 if(OX[id])return vOut(id);
 const HH=curH();if(!id)return show(`${ph(1)}<section><h2>聽力、閱讀</h2><p class="gray">題數照正式考試：聽力 ${HH?'40 題約 35':'35 題約 30'} 分鐘（含說明），閱讀 ${HH?'40 題 50':'35 題 45'} 分鐘。兩段可以分開做。</p>
 <div class="exs">${Object.entries(EX).filter(([,x])=>!!x.h===HH).map(([k,x])=>{const r=[...S.m].reverse().find(m=>m.id===k),cur=S.cur?.id===k,sug=mockDates()[k];return`<a href="#mock/${k}" class="${r&&!cur?'done':''}"><strong>${x.t.replace(/^中高級/,'')}</strong><small>${cur?'做到一半，可以接著做':r?`${md(r.d)} 做過：聽力 ${pct(...r.L)}%、閱讀 ${pct(...r.R)}%`:k==='diag'?'24 題，約 20 分鐘':sug?`建議 ${md(sug)} 左右做，先不要偷看`:x.h&&!hi()?'目標改成中高級後，會排進每日練習':'想多練一回時再做'}</small><span class="r">${cur?'繼續':r?'再做一次':'開始'}</span></a>`}).join('')}</div></section>
 ${oxList(HH)}${S.m.length?`<section><h2>成績紀錄</h2><ul class="list">${S.m.map((m,i)=>({m,i})).reverse().map(({m,i})=>`<li><a href="#mock/r/${i}"><span class="t">${EX[m.id].t}<small>${m.d}</small></span><span class="r">聽力 ${m.L[0]}/${m.L[1]}　閱讀 ${m.R[0]}/${m.R[1]}</span></a></li>`).join('')}</ul></section>`:''}
 <p class="gray">都做完後，可以到<a href="https://www.gept.org.tw/" target="_blank" rel="noopener">全民英檢網</a>找官方提供的練習題。</p>`);
 const x=EX[id];if(!x)return go('mock');setH(!!x.h);const c=S.cur?.id===id?S.cur:null,nl=exQ(id,'L').length,nr=exQ(id,'R').length;
 show(`${backBtn(id==='diag'&&!S.diag?'today':'mock',id==='diag'&&!S.diag?'今天':'模擬考')}<h1>${x.t}</h1><p class="lead">${id==='diag'?'不會的題目直接猜，不要查。目的是找出先補哪裡，分數高低不重要。':'找一段不會被打斷的時間，戴上耳機，中途不要查單字。'}</p>
 <section class="fin"><ol class="path"><li class="${c?.sec==='R'?'done':'now'}"><span class="dot">${c?.sec==='R'?TICK:1}</span><a href="#" data-a="exgo"><span><strong>聽力 ${nl} 題</strong><span class="gray">每題只播一次，播完有 10 秒作答，會自動跳下一題</span></span><span class="m">約 ${id==='diag'?5:25} 分鐘</span></a></li><li class="${c?.sec==='R'?'now':''}"><span class="dot">2</span><a href="#" data-a="exgo"><span><strong>閱讀 ${nr} 題</strong><span class="gray">時間到自動交卷</span></span><span class="m">${x.min} 分鐘</span></a></li></ol></section>
 <div class="actions"><button class="btn main big" data-a="exstart" data-id="${id}" data-primary>${c?(c.sec==='R'?'開始閱讀':`從聽力第 ${c.i+1} 題繼續`):'開始聽力'}</button>${c?`<button class="btn" data-a="exreset" data-id="${id}">重新開始</button>`:''}</div>`)};
const exStart=id=>{if(S.cur?.id!==id)S.cur={id,sec:'L',i:0,a:{},seed:Date.now()%1e6,left:EX[id].min*60};save();S.cur.sec==='L'?exL():exR()};
const exL=()=>{const c=S.cur,qs=exQ(c.id,'L'),q=qs[c.i];clearInterval(CD);
 if(!q){c.sec='R';save();hush();return show(`<section class="fin"><h1>聽力結束</h1><p class="gray">作答已保存。可以休息一下再做閱讀，也可以改天接著做。</p></section><div class="actions"><button class="btn main big" data-a="exstart" data-id="${c.id}" data-primary>開始閱讀（${EX[c.id].min} 分鐘）</button><button class="btn" data-a="go" data-h="today">先離開</button></div>`)}
 /* 同一段錄音的題目放在同一頁，錄音只播一次，接著一題一題問 */
 const gr=[q];while(sameCtx(q,qs[c.i+gr.length]))gr.push(qs[c.i+gr.length]);
 const first=!c.i||qs[c.i-1].part!==q.part,m=gr.length,no=c.i+1,h=EX[c.id].h;
 show(`<div class="exambar"><span><b>聽力</b>　第 ${no}${m>1?`–${no+m-1}`:''} / ${qs.length} 題　<span class="gray">${PART[q.part]}</span></span><span class="row"><span class="st gray" id="pst">播放中，只播一次</span><span class="clock" id="rt"></span></span></div>${ctxH(q)}${m>1?gr.map((x,i)=>`<section class="exg"><p class="stem"><b>${no+i}.</b></p>${optsH(x,exOrd(x),c.a[x.id]??null,{act:'expick',id:x.id})}</section>`).join(''):`<div id="ob" class="${q.ctx?.tab?g2(q,30):''}">${optsH(q,exOrd(q),c.a[q.id]??null,{letters:q.part==='pic',act:'expick'})}</div>`}<div class="actions"><button class="btn" data-a="exnext" data-n="${m}" data-primary>${m>1?'下一段':'下一題'}</button><button class="btn" data-a="go" data-h="mock/${c.id}">暫停離開</button></div>`);
 const P_=h?{qa:'Part one. Listen to the question or statement, and choose the best response.',conv:'Part two. Listen to the short conversations. You will hear one or two questions after each conversation.',talk:'Part three. Listen to the short talks. You will hear two or three questions after each talk.'}:{pic:'Part one. Look at the pictures and choose the best answer.',qa:'Part two. Listen to the question or statement, and choose the best response.',conv:'Part three. Listen to the short conversations.',talk:'Part four. Listen to the short talks.'};
 const a=first?[{t:P_[q.part],v:'M'},{pause:900}]:[];
 if(m>1){a.push({t:`Questions number ${no} ${m>2?'to':'and'} ${no+m-1}.`,v:'M'},{pause:500},...audioOf(q,[]).slice(0,-1));gr.forEach((x,i)=>a.push({t:`Question ${no+i}. ${x.q}`,v:'M'},...(i<m-1?[{pause:9000}]:[])))}
 else a.push({t:`Number ${no}.`,v:'M'},{pause:350},...audioOf(q,exOrd(q)));
 speak(a,{end:()=>{const e=$('#pst');if(!e)return;e.textContent='作答';countdown(10,'#rt',()=>exNext(m))}})};
const exNext=(n=1)=>{clearInterval(CD);hush();S.cur.i+=n;save();exL()};
const exR=()=>{const c=S.cur;let n=0;
 show(`<div class="exambar"><span><b>閱讀</b>　已答 <span id="exn">0</span> / ${exQ(c.id,'R').length} 題</span><span class="clock" id="rt" aria-label="剩餘時間"></span></div>
 ${EX[c.id].R.map(sid=>{const s=SETS[sid];return`<section><h2>${s.t.replace('診斷：','')}</h2>${s.P.length?`<div class="split"><div class="lft">${passageH({...s,H:s.H.replace(/^Questions.*/,'')})}</div><div>`:''}${s.q.map(q=>{n++;return`<div id="n${n}" style="margin-bottom:30px"><p class="stem ${s.part==='clz'?'':'en'}"><b>${n}.</b> ${s.part==='clz'?`第 (${q.q}) 格`:esc(q.q).replace(/_{3}/g,'<span class="blank">　　</span>')}</p>${optsH(q,exOrd(q),c.a[q.id]??null,{act:'expick',id:q.id})}</div>`}).join('')}${s.P.length?'</div></div>':''}</section>`}).join('')}
 <section><h2>作答檢查</h2><div class="qnav">${exQ(c.id,'R').map((q,i)=>`<button data-a="jump" data-n="n${i+1}" data-q="${q.id}" class="${c.a[q.id]!=null?'a':''}" aria-label="第 ${i+1} 題">${i+1}</button>`).join('')}</div></section>
 <div class="actions"><button class="btn main big" data-a="exsubmit">交卷</button><button class="btn" data-a="go" data-h="mock/${c.id}">暫停離開</button></div>`);
 exCount();clearInterval(exT);let last=Date.now();exT=setInterval(()=>{const e=$('#rt');if(!e||!S.cur){clearInterval(exT);return}const now=Date.now();c.left-=(now-last)/1000;last=now;e.textContent=mmss(Math.max(0,c.left));e.classList.toggle('hot',c.left<300);if(Math.floor(c.left)%5===0)save();if(c.left<=0){clearInterval(exT);toast('時間到，已自動交卷');exScore()}},500)};
const exCount=()=>{const e=$('#exn');if(e)e.textContent=exQ(S.cur.id,'R').filter(q=>S.cur.a[q.id]!=null).length};
const exPick=(k,qid)=>{const c=S.cur;if(!c)return;const q=qid?QX[qid]:exQ(c.id,'L')[c.i];if(!q)return;c.a[q.id]=k;save();
 const wrap=qid?$(`[data-a=expick][data-q="${qid}"]`).closest('.opts'):$('#ob .opts');$$('.opt',wrap).forEach((b,i)=>{b.classList.toggle('sel',i===k);b.setAttribute('aria-pressed',i===k)});
 if(qid){exCount();$(`.qnav [data-q="${qid}"]`)?.classList.add('a')}};
const exSubmit=()=>{const m=exQ(S.cur.id,'R').findIndex(q=>S.cur.a[q.id]==null);if(m>=0&&!exSubmit.ok){exSubmit.ok=true;toast(`第 ${m+1} 題還沒答。要直接交卷就再按一次`);$('#n'+(m+1)).scrollIntoView({block:'center'});setTimeout(()=>exSubmit.ok=false,6000);return}exSubmit.ok=false;exScore()};
const exScore=()=>{clearInterval(exT);const c=S.cur,parts={},wr=[];const f=k=>{let n=0;const qs=exQ(c.id,k);qs.forEach(q=>{const a=c.a[q.id],ok=a!=null&&exOrd(q)[a]===0;if(ok)n++;else wr.push([q.id,a==null?-1:exOrd(q)[a]]);const p=parts[pk(q)]||(parts[pk(q)]=[0,0]);p[1]++;if(ok)p[0]++;record(q,ok)});return[n,qs.length]};
 const L=f('L'),R=f('R');S.m.push({id:c.id,d:today(),L,R,parts,wr});if(c.id==='diag')S.diag={d:today()};S.cur=null;markStep(c.id==='diag'?'diag':'mock',c.id);save();go('mock/r/'+(S.m.length-1))};
const meter=(t,c,n)=>{const v=pct(c,n);return`<div class="meter"><span>${t}</span><div class="bar" title="${v}%"><i style="width:${v}%"></i><span class="tick" style="left:80%"></span></div><span class="v">${c} / ${n}　<b>${v}%</b></span></div>`};
const vResult=i=>{const m=S.m[i];if(!m)return go('mock');const l=pct(...m.L),r=pct(...m.R),lo=Math.min(l,r),av=(l+r)/2,dg=m.id==='diag',nx=LR.find(x=>x.d>S.set.exam&&x.d>today());
 const weak=Object.entries(m.parts).map(([p,[c,n]])=>({p,v:c/n})).sort((a,b)=>a.v-b.v).slice(0,2).filter(x=>x.v<.8);
 let msg;if(dg)msg=hi()?(av>=65?'中級基礎不錯，很快就會換成中高級的題目。':av>=45?'先把中級題型練到七成，系統會自動換成中高級。':'中級的單字和文法還要打底。也可以先報中級，再考中高級。'):av>=65?`基礎不錯，照 ${md(S.set.exam)} 的進度練就可以。`:av>=45?`${md(S.set.exam)} 有機會，每天至少要練 60 分鐘。`:nx?`建議目標改成 ${md(nx.d)} 聽讀，先把單字和文法打穩。可以到「設定」更改日期。`:'先把單字和文法打穩，每天至少練 60 分鐘。';
 else msg=lo>=80?'兩項都達到練習目標，維持手感就好。':lo>=65?'接近了。把下面最弱的兩個題型補起來。':'先不要急著做下一回，回到單字、文法和分項練習。';
 const n=nextStep();
 const sets=[...new Set(m.wr.map(w=>QX[w[0]]?.set))].filter(Boolean);
 show(`${backBtn('mock','模擬考')}<h1>${EX[m.id].t}結果</h1><div class="stats"><div><span class="gray">聽力</span><p class="score" style="margin:0">${m.L[0]}<small> / ${m.L[1]}</small></p></div><div><span class="gray">閱讀</span><p class="score" style="margin:0">${m.R[0]}<small> / ${m.R[1]}</small></p></div></div>
 <p style="font-size:var(--s3)"><b>${msg}</b></p><p class="gray">${dg?'題數少，只能粗略看出方向。':'正式成績是換算過的量尺分數（每項滿分 120），不能用答對題數直接推算。這裡用答對 80% 當練習目標。'}</p>
 <section><h2>各題型答對率</h2>${Object.entries(m.parts).map(([p,[c,n]])=>meter(PN(p),c,n)).join('')}<p class="gray small">直線是 80% 目標。${weak.length?`先補：<b style="color:var(--ink)">${weak.map(w=>PN(w.p)).join('、')}</b>，之後的每日練習會優先排到。`:''}</p></section>
 ${m.wr.length?`<section><h2>答錯的 ${m.wr.length} 題</h2><p class="gray">已放進錯題本。想現在看解說，點開題目。</p>${sets.map(sid=>{const s=SETS[sid];return`<details class="panel" style="padding:12px 18px"><summary style="cursor:pointer;min-height:32px"><b>${s.t}</b>　<span class="gray">${m.wr.filter(w=>QX[w[0]].set===sid).length} 題</span></summary><div style="margin-top:14px">${s.P.length?passageH(s,{fill:s.part==='clz',gloss:1,zh:1}):''}${m.wr.filter(w=>QX[w[0]].set===sid).map(([id,a])=>{return`<div style="border-top:1px solid var(--line);padding:14px 0">${qFull(QX[id],a)}${whyH(id)}</div>`}).join('')}</div></details>`}).join('')}</section>`:''}
 <div class="actions"><button class="btn main big" data-a="go" data-h="${n?stepHash(n):'today'}" data-primary>${n?'下一步：'+esc(n.t):'回今天'}</button></div>`)};

/* ---------- 錯題本 ---------- */
const vErr=sub=>{const all=Object.keys(S.e).filter(k=>QX[k]),due=dueErr();
 if(sub==='run'||sub==='free'){const ids=(sub==='run'?due.slice(0,ecap()):shuffle(all).slice(0,12));if(!ids.length)return go('errors');
  return startQ(ids.map(k=>QX[k]),{back:'errors',err:sub==='run'?true:'free',tag:1,end:x=>{markStep('err');finish({t:'錯題練習完成',big:`${x.ok}<small> / ${x.items.length} 題答對</small>`,sub:'答對的題目過幾天再考，連續答對 3 次就從錯題本移除。',body:wrongBody(x.items),back:'errors',backT:'回錯題本'})}})}
 const sg=Math.min(+(TB.err||0),segN(all.length)-1),by={};all.forEach(k=>{const y=S.e[k].y||'還沒標原因';by[y]=(by[y]||0)+1});
 const tip={單字不懂:'看解說時點不會的字，按「加入複習」。',文法不會:'回到文法課，重看「考試怎麼判斷」。',沒聽清楚:'做「跟讀一遍」，重點放在連音。',看太快:'先圈出題目問什麼，再回文章找。',用猜的:'看完解說後，用自己的話說一次為什麼。'};
 show(`${ph()}<p class="lead">錯過的題目隔 1、3、7 天再考，連續答對 3 次就移除。${S.gone?`已移除 ${S.gone} 題。`:''}</p>
 ${all.length?`<section class="row">${due.length?`<button class="btn main big" data-a="go" data-h="errors/run" data-primary>重做 ${Math.min(ecap(),due.length)} 題到期的錯題</button>`:`<button class="btn big" data-a="go" data-h="errors/free">今天沒有到期的，先隨機練 ${Math.min(12,all.length)} 題</button>`}</section>
 <section><h2>為什麼錯</h2>${Object.keys(by).length===1&&by['還沒標原因']?'<p class="gray">答錯時，順手按一下「為什麼錯」，這裡就會告訴你該怎麼補。</p>':Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([y,n])=>`<div class="meter"><span>${y}</span><div class="bar"><i style="width:${n/all.length*100}%"></i></div><span class="v">${n} 題</span></div>${tip[y]?`<p class="gray small" style="margin:-4px 0 8px">${tip[y]}</p>`:''}`).join('')}</section>
 <section><h2>全部 ${all.length} 題</h2><p class="gray">點開可以看正解和解說。</p>${segH('err',all.length,sg)}<ul class="list one" style="margin-top:14px">${segCut(all.sort((a,b)=>S.e[a].d-S.e[b].d),sg).map(k=>{const q=QX[k],e=S.e[k],w=e.d-tnum();return`<li><details class="ed"><summary class="it"><span class="t"><span class="en">${stemT(q)}</span><small>${q.h?'中高級':''}${PART[q.part]}${e.y?'・'+e.y:''}・連續答對 ${e.k} / 3</small></span><span class="r">${w<=0?'今天':w+' 天後'}</span></summary><div class="edx">${SETS[q.set]?.P.length?passageH(SETS[q.set],{gloss:1,zh:1}):''}${qFull(q)}</div></details></li>`}).join('')}</ul></section>`
 :`<section><h2>目前沒有錯題</h2><p>做完聽力、閱讀或文法後，答錯的題目會自動收進來。</p></section>`}`)};

/* ---------- 進度 ---------- */
/* 用最近的答對率，照正式考試的題數推算會對幾題。做不到 5 題的題型先不算 */
const EQ={L:{pic:5,qa:10,conv:10,talk:10},R:{voc:10,clz:10,rc:15}},EQ2={L:{qa2:10,conv2:15,talk2:15},R:{voc2:10,clz2:10,rc2:20}};
const est=(k,h)=>{let s=0;const no=[];Object.entries((h?EQ2:EQ)[k]).forEach(([p,n])=>{const a=acc(p);a.n<5?no.push(p):s+=a.v/100*n});return{v:Math.round(s),no}};
const estH=h=>{const N_=h?40:35,L=est('L',h),R=est('R',h),row=(t,x)=>meter(t,x.v,N_),no=[...L.no,...R.no],
 ws=(h?[...LP2,...RP].map(p=>p+'2'):[...LP,...RP]).filter(p=>acc(p).n>=5&&acc(p).v<80).sort((a,b)=>acc(a).v-acc(b).v),p=no[0]||ws[0],s=p&&weakFirst(drill(p.replace('2',''),h));
 const all=h?[...LP2,...RP].map(p=>p+'2'):[...LP,...RP];
 return`<section><h2>如果今天考${h?'中高級':'中級'}，大概會對幾題</h2>${no.length?`<p>每種題型做滿 5 題，這裡就會估出來。按一下就去練：</p><div class="nd">${all.map(p=>{const q=p.replace('2',''),n=Math.min(5,acc(p).n);return`<button data-a="tabgo" data-k="${LP.includes(q)?'listen':'read'}" data-v="${q}" class="${n>4?'ok':''}">${n>4?TICK+' ':''}${PART[q]}<small>${n} / 5</small></button>`}).join('')}</div>`:`${row('聽力',L)}${row('閱讀',R)}<p class="gray small">用最近的答對率推算，直線是 ${N_*.8} 題（80%）的練習目標。正式成績會換算，不能直接當分數。</p>`}${s?`<button class="btn main" data-a="go" data-h="${isL(s)?'listen':'read'}/${s.id}">${no.length?'先做':'補最弱的'}：${PN(p)}</button>`:'<p><b class="green">每一種題型都達到 80%。</b></p>'}</section>`};
const paceH=()=>{const t=tnum(),d0=dnum(S.start),e=daysTo(S.set.exam)-14;if(e<1)return'';
 const gv=goalV().filter(v=>!v.my),gs=G.filter(g=>hi()||!g.h),ss=Object.values(SETS).filter(s=>s.use==='drill'&&(hi()||!s.h)),nd=day().n?t:t-1,k=Math.min(14,nd-d0+1),all=Math.max(1,nd-d0+1);
 let n=0;for(let i=0;i<k;i++)n+=S.d[nday(nd-i)]?.n||0;
 const rows=[['單字',gv.filter(v=>vs(v.i)).length,gv.length,n/Math.max(1,k),'個'],['文法',gs.filter(g=>S.g[g.i]).length,gs.length,0,'課'],['聽力、閱讀',ss.filter(s=>S.s[s.id]).length,ss.length,0,'組']].map(x=>{if(!x[3]&&x[4]!=='個')x[3]=x[1]/all;return x});
 let late=false;const say=([t_,a,b,p,u])=>{const l=b-a;if(!l)return'全部做過了';if(k<3)return'';if(!p)return`最近沒有進度。每${u==='個'?'天':'週'} ${Math.ceil(l/e*(u==='個'?1:7))} ${u}就做得完`;const x=l/p,z=Math.floor(p*e);if(x<=e)return`照這樣 ${md(nday(t+Math.ceil(x)))} 做完`;if(l-z<=b*.02)return'照這樣，考前剛好做完';late=true;if(u==='個'&&p>=newQuota()*.9)return`照每天的份量，考前學得到約 ${(a+z).toLocaleString()} 個。常考的字和片語先學，排在最後的是比較冷門的主題`;const wd=u==='個'?1:7,f=v=>(v*wd).toFixed(v*wd<3?1:0);return`<b class="orange">考前會差 ${(l-z).toLocaleString()} ${u}</b>。每${wd>1?'週':'天'}要 ${f(l/e)} ${u}，現在是 ${f(p)} ${u}`};
 const h=rows.map(r=>`<div class="meter"><span>${r[0]}</span><div class="bar"><i style="width:${pct(r[1],r[2])}%"></i></div><span class="v"><b>${r[1].toLocaleString()}</b> / ${r[2].toLocaleString()} ${r[4]}</span></div><p class="gray small pc_">${say(r)}</p>`).join('');
 return`<section><h2>考前做得完嗎</h2>${h}<p class="gray small">${k<3?'練滿 3 天，就會估出什麼時候做完。':`用最近的速度估，算到考前兩週為止。${late?'趕不上的話，先用<a href="#vocab/sift">快篩</a>跳過早就會的字，或到<a href="#settings">設定</a>調高每天的時間。題組不用全部做完，先補弱的題型就好。':''}`}</p></section>`};
/* 這 7 天和前 7 天比 */
const wkCmp=()=>{const t=tnum(),s=o=>[...Array(7)].map((_,i)=>S.d[nday(t-o-i)]||{}).reduce((a,x)=>{['sec','n','v','q','c'].forEach(k=>a[k]+=x[k]||0);return a},{sec:0,n:0,v:0,q:0,c:0}),a=s(0),b=s(7),f=x=>x.q?pct(x.c,x.q)+'%':'—';
 return`<table class="tbl cmp"><tr><th></th><th>這 7 天</th><th>前 7 天</th></tr>${[['練習時間',Math.round(a.sec/60)+' 分鐘',Math.round(b.sec/60)+' 分鐘'],['新學單字',a.n+' 個',b.n+' 個'],['複習單字',a.v+' 個',b.v+' 個'],['做題',a.q+' 題',b.q+' 題'],['答對率',f(a),f(b)]].map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td class="gray">${r[2]}</td></tr>`).join('')}</table>`};
const vProg=()=>{const t=tnum(),ds=[...Array(14)].map((_,i)=>{const d=nday(t-13+i);return{d,m:Math.round((S.d[d]?.sec||0)/60)}}),mx=Math.max(S.set.mins,...ds.map(x=>x.m));
 let st=0;for(let i=t;;i--){const s=S.d[nday(i)]?.sec||0;if(s>=300)st++;else if(i<t)break;if(t-i>999)break}
 const tot=Object.values(S.d).reduce((a,x)=>a+(x.sec||0),0),ok=V.filter(v=>(vs(v.i)?.b||0)>=3).length,h=curH();
 const tb=S.m.filter(m=>m.id!=='diag');
 show(`${ph(1)}<section><div class="stats"><div><span class="gray">連續練習</span><p class="score" style="margin:0">${st}<small> 天</small></p></div><div><span class="gray">總時間</span><p class="score" style="margin:0">${(tot/3600).toFixed(1)}<small> 小時</small></p></div><div><span class="gray">記住的單字</span><p class="score" style="margin:0">${ok.toLocaleString()}<small> / ${goalV().length.toLocaleString()}</small></p></div></div></section>
 <div class="g2c">${paceH()||estH(h)}
 <section><h2>最近 14 天練習時間（分鐘）</h2><div class="week">${ds.map(x=>`<div title="${md(x.d)}:${x.m} 分鐘"><span>${x.m||''}</span><i style="height:${x.m?Math.max(3,x.m/mx*100):0}%"></i></div>`).join('')}</div><div class="weekx">${ds.map(x=>`<span>${wk(x.d)}</span>`).join('')}</div>${wkCmp()}</section></div>${paceH()?estH(h):''}
 <section><h2>各題型答對率</h2><p class="gray small">最近 40 題的結果，直線是 80% 目標。點一下就去練那一種。</p>${(h?[...LP2,...RP,'gram'].map(p=>p+'2'):[...LP,...RP,'gram']).map(p=>{const h=S.p[p]?.h||'',q=p.replace('2','');return`<button class="mb" data-a="tabgo" data-k="${q==='gram'?'grammar':LP.includes(q)?'listen':'read'}" data-v="${q==='gram'?'':q}">${h?meter(PN(p),[...h].filter(x=>x==='1').length,h.length):`<div class="meter"><span>${PN(p)}</span><div class="bar"></div><span class="v gray">還沒做</span></div>`}</button>`}).join('')}</section>
 ${tb.length?`<section><h2>模擬考</h2><table class="tbl"><tr><th>日期</th><th>回數</th><th>聽力</th><th>閱讀</th></tr>${tb.map(m=>`<tr><td>${md(m.d)}</td><td>${EX[m.id].t.replace('模擬考 ','')}</td><td>${m.L[0]} / ${m.L[1]}</td><td>${m.R[0]} / ${m.R[1]}</td></tr>`).join('')}</table></section>`:''}`)};

/* ---------- 說明：考試資訊、怎麼學 ---------- */
const vExam=()=>{const h=curH(),lr=h?LRH:LR,sw=h?SWH:SW,t=today(),st=x=>t<x.a?'還沒開始':t<=x.b?'<b class="green">報名中</b>':'已截止',nm=h?'中高級':'中級',
 fee=h?['1,110','1,850','1,080','770']:['900','1,630','970','660'],
 rows=h?[['聽力<br>40 題','問答 10、簡短對話 15、簡短談話 15。同一段錄音可能問兩到三題，每題只播一次。沒有看圖辨義','約 35 分鐘'],['閱讀<br>40 題','詞彙 10、段落填空 10、閱讀理解 20（兩篇一組，共 5 題）','50 分鐘'],['寫作<br>2 題','中譯英 40%、引導寫作 60%（150 到 180 字）','50 分鐘'],['口說<br>10 題','回答問題 8 題、看圖敘述 1 題、申述 1 題。沒有朗讀','約 15 分鐘']]:[['聽力<br>35 題','看圖辨義 5、問答 10、簡短對話 10、簡短談話 10。每題只播一次','約 30 分鐘'],['閱讀<br>35 題','詞彙 10、段落填空 10、閱讀理解 15','45 分鐘'],['寫作<br>2 題','中譯英 40%、英文作文 60%（約 120 字）','40 分鐘'],['口說<br>13 題','朗讀短文 2 篇、回答問題 10 題、看圖敘述 1 題','約 15 分鐘']];
 show(`${ph(1)}<p class="lead">先考聽讀，通過後 2 年內可以報考說寫。四項都過才有${nm}合格證書。${h?'不必先有中級證書，也可以直接報考中高級。':''}</p>
 <div class="g2c w"><section><h2>通過標準</h2><table class="tbl kw"><tr><td>聽力＋閱讀</td><td>合計 <b><mark>160</mark></b> 分，而且每項不低於 <b><mark>72</mark></b> 分</td><td class="gray">每項滿分 120</td></tr><tr><td>寫作</td><td><b><mark>80</mark></b> 分</td><td class="gray">滿分 100</td></tr><tr><td>口說</td><td><b><mark>80</mark></b> 分</td><td class="gray">滿分 100</td></tr></table><p class="gray" style="margin-top:12px">寫作和口說由老師打 0 到 5 級分，再換成百分。80 分就是 4 級分。${h?'分數線和中級一樣，但題目比較難：中級對應 CEFR B1，中高級對應 B2。':''}</p></section>
 <section><h2>考什麼</h2><div class="scroll"><table class="tbl kw"><tr><th>項目</th><th>內容</th><th>時間</th></tr>${rows.map(x=>`<tr>${x.map(y=>`<td>${y}</td>`).join('')}</tr>`).join('')}</table></div></section></div>
 <section><h2>別人考得怎樣（2025 年${nm}）</h2><table class="tbl kw"><tr><th>項目</th><th>通過的人</th><th>平均</th></tr><tr><td>聽力＋閱讀</td><td>每 100 人有 <b>${h?54:55}</b> 人</td><td class="gray">聽力 ${h?84:86} 分、閱讀 ${h?82:80} 分</td></tr><tr><td>寫作＋口說</td><td>每 100 人有 <b>${h?34:37}</b> 人</td><td class="gray">寫作 3.6 級分、口說 ${h?3.6:3.7} 級分</td></tr></table><p class="gray" style="margin-top:12px">說寫比較難過，而且通過聽讀的人才能考。所以每天都要寫幾句、說幾句，不要等聽讀考完才開始。</p></section>
 <section><h2>2027 年${nm}日程</h2><div class="scroll"><table class="tbl sch"><tr><th>項目</th><th>考試</th><th>報名期間</th><th>成績公布</th><th>報名狀態</th></tr>${[...lr.map(x=>({...x,k:'聽讀'})),...sw.map(x=>({...x,k:'說寫'}))].sort((a,b)=>a.d<b.d?-1:1).map(x=>`<tr><td>${x.k}</td><td><b>${md(x.d)}</b>${x.d==='2027-11-13'?'、14':''}${x.d===S.set.exam?' <span class="nowtag">你的目標</span>':''}</td><td data-h="報名">${md(x.a)}–${md(x.b)}</td><td data-h="成績公布">${x.r.slice(0,4)==='2027'?'':x.r.slice(0,4)+'/'}${md(x.r)}</td><td>${st(x)}</td></tr>`).join('')}</table></div>
 <p class="notice" style="margin-top:18px"><b>注意</b>　${h?'5/22 聽讀的成績 6/11 公布，7/31 說寫的報名 6/23 截止，中間有 12 天。9/25 聽讀的話，接 12/18 說寫。':'5/8 聽讀的成績 5/25 才公布，7/17 說寫的報名 5/28 就截止，中間只有 4 天。'}</p><p class="gray">報名費：聽讀 ${fee[0]} 元；說寫兩項 ${fee[1]} 元；口說單項 ${fee[2]} 元；寫作單項 ${fee[3]} 元。第一次考說寫必須兩項一起報。</p></section>
 <section><h2>資料來源</h2><p>語言訓練測驗中心（LTTC）<a href="https://www.gept.org.tw/info/registration_guide.pdf" target="_blank" rel="noopener">2027 年報名須知</a>、<a href="https://www.gept.org.tw/Exam_Intro/${h?'t03':'t02'}_introduction.asp" target="_blank" rel="noopener">${nm}測驗介紹</a>、<a href="https://www.lttc.ntu.edu.tw/resources/2025GEPTreports.pdf" target="_blank" rel="noopener">2025 年成績統計報告</a>，2027/1/1 查。報名前請再到<a href="https://www.gept.org.tw/" target="_blank" rel="noopener">全民英檢網</a>確認一次。本系統的題目是依官方題型自編，不是考古題。</p></section>`)};

/* ---------- 怎麼學 ---------- */
const vHow=()=>show(`${ph()}<p class="lead">你只要每天打開「今天」，照順序做完。下面說明為什麼這樣排。</p>
 <section><h2>五個方法</h2><ul class="ruleset">
 <li><b>用考的來記，不用看的。</b>每個單字學完馬上考。自己想出答案，比重看一遍記得久。</li>
 <li><b>隔一段時間再考。</b>答對就隔 1、3、7、16、35 天再考；答錯就提早。研究支持分散複習比集中背更能長期記住。</li>
 <li><b>單字放在句子裡學。</b>考試考的是用法，所以題目都是例句挖空，並附中文當線索。</li>
 <li><b>聽力做四步。</b>盲聽 → 作答 → 看稿找線索 → 跟讀。只對答案不跟讀，耳朵不會進步。</li>
 <li><b>每天都要產出。</b>寫幾句或說幾句。說寫不能等聽讀過了才開始。</li></ul></section>
 <section><h2>遇到這些情況，去這裡</h2><table class="tbl"><tr><th>情況</th><th>去哪裡</th></tr>
 <tr><td>很多字早就會了，不想從頭學</td><td><a href="#vocab/sift">快篩</a>：一次看 12 個字，只點出不會的</td></tr>
 <tr><td>想換成中級或中高級</td><td><a href="#settings">設定</a>：改考試日期，每天的練習會重新排</td></tr>
 <tr><td>想在考前快速複習</td><td><a href="#notes">重點整理</a>：按「考這 10 個」，一次考一個</td></tr>
 <tr><td>文法題總是分不出考哪一課</td><td><a href="#grammar">文法</a>：做「混合 10 題」</td></tr>
 <tr><td>看文章時有不會的字</td><td>點那個字，按「加入複習」，明天就會考</td></tr>
 <tr><td>今天只有 5 分鐘</td><td><a href="#today">今天</a>：按「只有 5 分鐘？」，先考快忘記的字</td></tr>
 <tr><td>搭車、做家事，手不方便</td><td><a href="#vocab/play">邊聽邊記</a>：自動唸英文、中文和例句</td></tr>
 <tr><td>在外面不方便出聲</td><td><a href="#today">今天</a>：按「換成安靜的練習」</td></tr>
 <tr><td>題目是猜對的</td><td>按「其實是猜的，明天再考」，會放進錯題本</td></tr>
 <tr><td>在別的地方看到生字</td><td><a href="#vocab">單字</a>：加到「我的生字」</td></tr>
 <tr><td>同一種題型一直錯</td><td><a href="#errors">錯題本</a>：看最常見的錯誤原因和補救方法</td></tr></table></section>
 <section><h2>到考試前的幾個階段</h2><table class="tbl"><tr><th>階段</th><th>重點</th></tr>${phase().map(p=>`<tr><td>${md(nday(p.a))} 到 ${md(nday(p.b))}</td><td><b>${p.t}</b><br>${p.s}</td></tr>`).join('')}</table>${hi()?'<p class="gray" style="margin-top:12px">每種題型先做中級。最近答對七成以上，或中級全做過，就自動換成中高級。</p>':''}</section>
 <section><h2>顏色的意思</h2><dl class="legend"><dt><span class="sw" style="background:var(--blue);color:var(--blue-ink)">藍</span></dt><dd>可以按的按鈕、你現在的位置</dd><dt><mark class="sw">黃底</mark></dt><dd>要記住的字或數字、先做的那一項</dd><dt><b class="green">綠字</b></dt><dd>答對、已完成、熟悉度</dd><dt><b class="red">${CROSS} 紅字</b></dt><dd>答錯，前面一定有叉</dd><dt><b class="orange">橘字</b></dt><dd>容易錯的地方、要注意的期限</dd><dt><span class="gray">灰字</span></dt><dd>中文翻譯和補充說明</dd></dl></section>
 ${PHONE?`<section id="home"><h2>放到手機主畫面</h2><ul class="ruleset"><li><b>iPhone：</b>用 Safari 開，按分享鈕，選「加入主畫面」。</li><li><b>Android：</b>用 Chrome 開，按右上角選單，選「加到主畫面」或「安裝應用程式」。</li><li>從主畫面打開是全螢幕，開過一次之後沒有網路也能練。</li><li><b class="orange">iPhone 要注意：</b>只用 Safari 開的話，超過 7 天沒開，Safari 可能會清掉進度。放到主畫面就不會。</li><li><b class="orange">先放再練：</b>iPhone 主畫面和 Safari 的進度是分開的。已經練過的話，用「設定」的備份搬過去。</li></ul></section>`:''}
 ${PHONE?'':`<section><h2>鍵盤操作</h2><p><kbd>1</kbd>–<kbd>4</kbd> 選答案　<kbd>Enter</kbd> 下一題　<kbd>空白鍵</kbd> 再聽一次　<kbd>/</kbd> 查詢</p></section>`}`);

/* ---------- 合併兩台的進度 ---------- */
/* 同一個字或同一題，留練得比較多次的那一筆；次數一樣就留比較新的 */
const mergeS=(a,b)=>{const o={...a},pick=(x,y,n,t)=>!x?y:!y?x:n(y)>n(x)||(n(y)===n(x)&&t(y)>t(x))?y:x,
 all=(k,n,t)=>{const r={};new Set([...Object.keys(a[k]),...Object.keys(b[k])]).forEach(i=>r[i]=pick(a[k][i],b[k][i],n,t));return r},n=x=>x.n||0,t=x=>x.d||0;
 o.v=all('v',x=>(x.r||0)+(x.w||0),x=>x.b*1e6+x.d);
 ['q','g','s','sp','sm'].forEach(k=>o[k]=all(k,n,t));
 o.w=all('w',n,t);Object.keys(o.w).forEach(i=>{const x=[a.w[i]?.x,b.w[i]?.x].filter(Boolean).sort((p,q)=>q.length-p.length)[0];if(x)o.w[i]={...o.w[i],x}});
 o.p={};new Set([...Object.keys(a.p),...Object.keys(b.p)]).forEach(k=>{const c=s=>Object.keys(s.q).filter(i=>QX[i]&&pk(QX[i])===k).reduce((m,i)=>m+s.q[i].n,0);o.p[k]=!a.p[k]?b.p[k]:!b.p[k]?a.p[k]:c(b)>c(a)?b.p[k]:a.p[k]});
 /* 錯題跟著作答紀錄走：練得比較多的那一台已經移除，就算移除 */
 o.e={};new Set([...Object.keys(a.e),...Object.keys(b.e)]).forEach(i=>{const x=a.q[i],y=b.q[i],e=!x?b.e[i]:!y?a.e[i]:pick(x,y,n,t)===y&&(y.n!==x.n||y.d!==x.d)?b.e[i]:a.e[i]||b.e[i];if(e)o.e[i]=e});
 o.gone=Math.max(a.gone||0,b.gone||0);o.sf=[...new Set([...a.sf||[],...b.sf||[]])];o.a2=Math.max(a.a2||0,b.a2||0);
 o.nt={};[b,a].forEach(s=>Object.entries(s.nt).forEach(([k,x])=>o.nt[k]={...o.nt[k],...x}));
 o.my=[...a.my,...b.my.filter(m=>!a.my.some(x=>x.w===m.w))];
 const id=m=>JSON.stringify([m.id,m.d,m.L,m.R]);o.m=[...a.m,...b.m.filter(m=>!a.m.some(x=>id(x)===id(m)))].sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0);
 o.d={};new Set([...Object.keys(a.d),...Object.keys(b.d)]).forEach(k=>{const x=a.d[k],y=b.d[k];o.d[k]=!x?y:!y?x:{...x,...Object.fromEntries(['sec','n','v','q','c'].map(z=>[z,Math.max(x[z]||0,y[z]||0)])),plan:x.plan?x.plan.map(p=>p.done||!(y.plan||[]).some(z=>z.done&&z.k===p.k&&(['new','review','err'].includes(p.k)||z.id===p.id))?p:{...p,done:1}):y.plan}});
 o.diag=a.diag||b.diag;o.cur=a.cur||b.cur;o.cw=a.cw||b.cw;o.start=a.init&&b.init?(a.start<b.start?a.start:b.start):a.init?a.start:b.start;o.init=a.init||b.init;
 return JSON.parse(JSON.stringify(o))};
const fillS=j=>{if(!j||j.ver!==1||typeof j.v!=='object'||!j.v)throw 0;const b=blank();return{...b,...j,set:{...b.set,...j.set}}};
let BK=null;
const sumS=s=>`學過 ${Object.keys(s.v).length} 個字，做過 ${Object.keys(s.q).length} 題`;
const useS=(s,t)=>{BK=null;S=s;loadMy();if(S.init&&S.d[today()])replan();save();theme();toast(t);go('today')};
const bkName=x=>`英檢進度備份_${today()}.${x}`;
const canShare=()=>{try{return PHONE&&!window.claude&&!!navigator.canShare?.({files:[new File(['{}'],'a.txt',{type:'text/plain'})]})}catch(e){return false}};

/* ---------- 設定 ---------- */
const REG={'en-US':'美式','en-CA':'加拿大','en-GB':'英式','en-AU':'澳洲'};
const vLabel=v=>v.name.replace(/^Microsoft |^Google /,'').replace(/ Online| \(Natural\)| Multilingual| - English.*$/g,'')+(v.name.includes('Multilingual')?' 2':'')+'（'+REG[v.lang.replace('_','-')]+'）';
const vSet=()=>{const o=S.set,vs_=TTS.all.filter(v=>REG[v.lang.replace('_','-')]).sort((a,b)=>Object.keys(REG).indexOf(a.lang.replace('_','-'))-Object.keys(REG).indexOf(b.lang.replace('_','-'))),vo=(k,cur)=>`<select data-c="${k}"><option value="">自動選擇${TTS[k==='vf'?'F':'M']&&!cur?'：'+vLabel(TTS[k==='vf'?'F':'M']):''}</option>${vs_.map(v=>`<option value="${esc(v.name)}" ${v.name===cur?'selected':''}>${esc(vLabel(v))}</option>`).join('')}</select>`;
 show(`${ph()}<div class="g2c"><section><h2>考試和畫面</h2><div class="field"><label for="ex">目標：聽讀考試日期</label>${exSel('ex')}<span class="gray small">選中高級的場次，單字、文法和題目就會加上中高級。</span></div>
 <div class="field"><label>每天練習時間</label>${segMins()}</div>
 <div class="field"><label>畫面</label><div class="seg">${[['auto','跟裝置一樣'],['dark','深色'],['light','淺色']].map(([k,t])=>`<button data-a="theme" data-v="${k}" aria-pressed="${o.theme===k}">${t}</button>`).join('')}</div></div>
 <div class="field"><label>字的大小</label><div class="seg">${[['m','標準'],['l','大']].map(([k,t])=>`<button data-a="size" data-v="${k}" aria-pressed="${o.size===k}">${t}</button>`).join('')}</div></div>
 <div class="field"><label>考單字時，答對自動下一題</label><div class="seg">${[[false,'不要'],[true,'要']].map(([k,t])=>`<button data-a="autoset" data-v="${k?1:''}" aria-pressed="${o.auto===k}">${t}</button>`).join('')}</div></div></section>
 <div class="stk"><section class="panel"><h2>英文語音</h2><div class="field"><label>女聲</label>${vo('vf',o.vf)}</div><div class="field"><label>男聲</label>${vo('vm',o.vm)}</div><div class="field"><label>速度</label><div class="seg">${[[.8,'慢'],[.95,'正常'],[1.1,'快']].map(([v,t])=>`<button data-a="rate" data-v="${v}" aria-pressed="${o.rate===v}">${t}</button>`).join('')}</div></div>
 <button class="btn" data-a="vtest">${IC.play}試聽</button><p class="gray small" style="margin-top:12px">${/Natural/.test(TTS.F?.name||'')&&/Natural/.test(TTS.M?.name||'')?'覺得不自然，可以換一個選項試聽。英檢以美式發音為主。':PHONE?'覺得不自然，可以換一個選項試聽。英檢以美式發音為主。':'<b class="orange">建議改用 Edge 開啟。</b>Edge 有自然的美式男聲和女聲，比較接近考試錄音。換瀏覽器前先下載備份，再到 Edge 還原。'}</p></section>
 <section class="panel" id="bk"><h2>備份、換裝置</h2><p class="gray">進度存在這台裝置的瀏覽器裡，手機和電腦各記各的。兩台都有練的話，把一台的備份拿到另一台，可以合在一起。</p><div class="row">${canShare()?'<button class="btn main" data-a="shareb">傳到另一台裝置</button><button class="btn" data-a="backup">下載備份</button>':'<button class="btn main" data-a="backup">下載備份</button>'}<button class="btn" data-a="restore">讀取備份</button><input type="file" id="bf" accept=".json,.txt,application/json,text/plain" hidden></div><div id="bres"></div>${memOnly?'<p class="red">這個瀏覽器不允許儲存，關掉後進度會消失。</p>':''}</section>
 <section class="panel"><h2>重新開始</h2><button class="btn" data-a="reset">清除所有進度</button></section></div></div>`)};
const theme=()=>{const t=S.set.theme;document.documentElement.dataset.size=S.set.size;document.documentElement.dataset.theme=t==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):t;$('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--head').trim()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);

/* 網站有沒有新版：打開時、切回來時看一次，10 分鐘內不重複看。做題時不打擾（style.css 的 .doing） */
let NEWV='',vt=-1e9;const verChk=()=>{if(document.hidden||performance.now()-vt<6e5)return;vt=performance.now();
 fetch('ver.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{t=t.trim();if(/^[0-9a-f]{12}$/.test(t)&&t!==VER){NEWV=t;$('#upd').hidden=false}}).catch(()=>{})};
/* Android 可以直接跳出安裝視窗 */
let BIP=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e});
/* 手機鍵盤打開時，把底部的按鈕往上推，不要被蓋住 */
if(PHONE&&window.visualViewport)visualViewport.addEventListener('resize',()=>{const h=innerHeight-visualViewport.height;document.documentElement.style.setProperty('--kb',(h>120&&visualViewport.scale<1.05?Math.round(h):0)+'px');document.body.classList.toggle('kb',h>120&&visualViewport.scale<1.05)});

/* ---------- 路由 ---------- */
let cx='';
const route=()=>{const[a,b,c]=(location.hash.slice(1)||'today').split('/');hush();clearInterval(CD);clearInterval(exT);recStop(true);if(asrOn){asrOn.abort();asrOn=null}sxStop();
 cx=a;W=Q=P=D=WS=K=N=LS=null;if(b!=='sift')SF=null;theme();
 const h=[a,b,c].filter(Boolean).join('/');if(MAINP.test(h))ORG=h;if(!S.init&&!['today','exam','how','settings'].includes(a))return go('today');
 ({today:vToday,practice:vPrac,vocab:()=>vVocab(b,c),grammar:()=>vGram(b),listen:()=>vListen(b),read:()=>vRead(b),write:()=>vWrite(b),speak:()=>vSpeak(b),notes:()=>vNotes(b,c),mock:()=>vMock(b,c),errors:()=>vErr(b),progress:vProg,exam:vExam,how:vHow,settings:vSet}[a]||vToday)();
 document.title=(TT[a]||'今天')+`|英檢${LVN()}學習系統`};

/* ---------- 點單字 ---------- */
let GL=null;
/* 點到的字在哪一句、是第幾個字。片語和「我的生字」的例句都要用 */
const WRE=/[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F'’-]*/g;
const sentOf=e=>{const b=e.closest('p,.en,.tx,li,td')||e.parentNode,r=document.createRange();r.setStart(b,0);r.setEndBefore(e);const at=r.toString().length,t=b.textContent;let p=0;
 for(const s of splitS(t)){const i=t.indexOf(s,p);if(i<0)break;p=i+s.length;if(at<p)return{s:s.replace(/\(\d\)\s*/g,'').replace(/^\d+\.\s*/,'').trim(),n:(s.slice(0,Math.max(0,at-i)).replace(/[A-Za-z'’-]*$/,'').match(WRE)||[]).length,ws:s.match(WRE)||[]}}
 return{s:'',n:0,ws:[]}};
const popRev=v=>{const s=vs(v.i);return`<div class="row">${s?`${boxes(s.b)}<span class="gray small">${s.d<=tnum()?'今天要複習':s.d-tnum()+' 天後複習'}</span>${s.d-tnum()>1?`<button class="btn sm" data-a="addrev" data-i="${v.i}">忘了，明天就考</button>`:''}`:`<button class="btn sm" data-a="addrev" data-i="${v.i}">加入複習</button>`}</div>`};

/* ---------- 操作 ---------- */
/* 放在 claude.ai 的手機版網頁不能直接下載，要透過它提供的功能；電腦上的檔案沒有 window.claude，照舊 */
const DL=window.claude?.use?window.claude.use('downloads').catch(()=>null):null;
const A={
 go:e=>go(e.dataset.h),find:()=>findOn(),findx:()=>{findOff();VQ=$('#vq').value=''},
 lv:e=>{const v=e.dataset.v;Object.keys(TB).forEach(k=>{if(k.startsWith('lv:'))TB[k]=''});TB.lv=v;refresh();$(`[data-a=lv][data-v="${v}"]`)?.focus({preventScroll:true})},
 ngo:e=>{const i=+e.dataset.i,n=NOTES.find(x=>x.id===e.dataset.n),k=Math.min(Math.floor(i/SEG),segN(n.r.length)-1);TB['n-'+n.id]=k;findOff();go('notes/'+n.id);setTimeout(()=>{const t=$$('.nt tbody tr')[i-k*SEG];if(t){t.classList.add('hit');t.scrollIntoView({block:'center'})}},90)},
 tabgo:e=>{if(e.dataset.v)TB[e.dataset.k]=e.dataset.v;go(e.dataset.k)},
 pz:e=>{const on=e.closest('.passage').classList.toggle('on');e.textContent=on?'收起中文':'看中文';e.setAttribute('aria-pressed',on);if(on){const z=$('.pz',e.closest('.passage'));if(z.getBoundingClientRect().top>innerHeight*.75)z.scrollIntoView({block:'center'})}},
 say:e=>speak([{t:e.dataset.t,v:e.dataset.v||'F'}],{rate:+e.dataset.r||1}),
 begin:()=>{S.init=true;S.a2=1;S.start=today();day().plan=null;save();route()},
 mins:e=>{S.set.mins=+e.dataset.m;if(S.init)replan();save();$$('[data-a=mins]').forEach(b=>b.setAttribute('aria-pressed',b===e));if(S.init)toast('已更新，今天的進度也重新排好了')},
 goal:e=>{const d=e.dataset.d;S.a2=daysTo(S.set.exam)<0?2:1;if(d){S.set.exam=d;replan()}save();toast(d?'目標改成中高級，今天的進度重新排好了':'好，先照原來的目標練');route();scrollTo(0,0)},
 sfpick:e=>{const i=+e.dataset.i,o=!SF.no.has(i);o?SF.no.add(i):SF.no.delete(i);e.setAttribute('aria-pressed',o);$('small',e).textContent=o?'不會':SF.open?'會':''},sfopen:()=>{SF.open=true;sfShow()},sfnext:()=>sfNext(),
 extra:()=>{const d=day();const o=d.plan.length;const t=tnum()-dnum(S.start);d.plan.push(listenStep(0),o%2?gramStep():readStep(),outStep());save();vToday()},
 updx:()=>{$('#upd').hidden=true},
 upd:async e=>{e.disabled=true;e.textContent='更新中';try{const x=await(await fetch(location.pathname,{cache:'reload'})).text();if(!x.includes(`VER="${NEWV}"`))throw 0;save();location.reload()}catch(_){e.disabled=false;e.textContent='更新';toast('新版還在傳送，過幾分鐘再按一次')}},
 undo:()=>{const f=UNDO;toastOff();f?.()},
 wnext:()=>{if(!W)return;if(UNDO)toastOff();W.at++;W.done=false;wSave();wShow()},
 wknown:()=>{const o=W,i=W.q[W.at].i,w=V[i].w,q=W.q,at=W.at,old=S.v[w],sf=S.sf;setBox(i,4);save();W.q=q.filter((x,k)=>k<=at||x.i!==i);W.at++;wSave();wShow();
  if(W===o)toast(`跳過 ${w}，16 天後考一次`,()=>{if(W!==o)return;if(old)S.v[w]=old;else delete S.v[w];S.sf=sf;W.q=q;W.at=at;save();wSave();wShow()})},
 wpick:e=>{if(W.done)return;const x=W.q[W.at],k=+e.dataset.k,ok=x.o[k].i===x.i;$$('.opt').forEach((b,j)=>{b.disabled=true;if(x.o[j].i===x.i){b.classList.add('ok');b.insertAdjacentHTML('beforeend',`<span class="st">${TICK} 正解</span>`)}else{if(j===k)b.classList.add('no');b.insertAdjacentHTML('beforeend',`<span class="st ${j===k?'':'z'}">${j===k?CROSS+' ':''}${esc(x.o[j].zh.replace(/（.*?）|\(.*?\)/g,'').split(/[；;]/)[0])}</span>`)}});wResult(ok)},
 wgive:()=>wResult(false),
 unitnew:e=>{const ids=UNITS[+e.dataset.i].ids.filter(x=>!vs(x)).slice(0,10);if(ids.length)startNew(ids,'vocab/u/'+e.dataset.i)},
 gquiz:e=>startG(+e.dataset.i,+e.dataset.k||0),
 tab:e=>{const{k,v}=e.dataset;TB[k]=v;refresh();$(`[data-a=tab][data-k="${k}"][data-v="${v}"]`)?.focus({preventScroll:true})},
 cover:e=>{if(e.dataset.v&&e.getAttribute('aria-pressed')==='true')e=$('[data-a=cover][data-v=""]');const c=$('#cover');c.className='scroll'+(e.dataset.v?' hide-'+e.dataset.v:'');$$('.open',c).forEach(x=>x.classList.remove('open'));$$('[data-a=cover]').forEach(b=>b.setAttribute('aria-pressed',b===e));$$('[data-a=peek]',c).forEach(x=>{const h=e.dataset.v&&x.classList.contains('cv-'+e.dataset.v);h?(x.tabIndex=0,x.setAttribute('role','button')):(x.removeAttribute('tabindex'),x.removeAttribute('role'))})},
 peek:e=>e.classList.toggle('open'),
 myadd:e=>{MYW=e.dataset.w;VQ=$('#vq').value='';findOff();go('vocab/my');setTimeout(()=>{$('#mz')?.scrollIntoView({block:'center'});$('#mz')?.focus({preventScroll:true})},80)},
 mydel:e=>{if(!e.dataset.sure){e.dataset.sure=1;e.textContent='確定刪除？';e.classList.add('red');return}S.my=S.my.filter(m=>m.w!==e.dataset.w);delete S.v[e.dataset.w];loadMy();save();refresh()},
 addrev:e=>{addRev(+e.dataset.i);popOff();toast('已加入，明天會考這個字');nav()},
 oxgo:e=>isW(e.dataset.id)?wxShow(e.dataset.id):sxRun(e.dataset.id),oxnew:e=>{S.cw=null;save();wxShow(e.dataset.id)},
 wxend:e=>{const m=OX[e.dataset.id].ids.find(k=>!(S.w[k]?.x||'').trim());if(m&&!e.dataset.sure){e.dataset.sure=1;toast('還有一題沒寫。要直接交卷就再按一次');return}wxEnd(e.dataset.id)},
 sxskip:()=>SX?.skip?.(),
 nopen:()=>nOpen(),nans:e=>nAns(+e.dataset.v),
 czgo:e=>{P.cur=+e.dataset.i;gShow(true)},czpick:e=>czPick(+e.dataset.k),
 qplay:e=>qPlay(+e.dataset.r||1),pick:e=>qPick(+e.dataset.k),qnext:()=>{Q.i++;qShow()},shadow,
 why:e=>{const x=S.e[e.dataset.q];if(!x)return;x.y=x.y===e.dataset.w?'':e.dataset.w;save();$$('button',e.parentNode).forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===x.y))},
 gpick:e=>{const i=+e.dataset.q,k=+e.dataset.k;P.a[i]=k;gSave();$$('.opt',e.parentNode).forEach((b,j)=>{b.classList.toggle('sel',j===k);b.setAttribute('aria-pressed',j===k)});const n=P.a.filter(a=>a==null).length;$('#gleft').textContent=n?`還有 ${n} 題沒答`:'都答完了';$('#gn').textContent=`${P.a.length-n} / ${P.a.length}`;$('[data-a=gcheck]').classList.toggle('main',!n)},gview:e=>gView(e.dataset.v),
 gcheck:()=>gCheck(),gend:()=>{const s=P.s,c=P.c;finish({t:s.t,big:`${c}<small> / ${s.q.length} 題答對</small>`,sub:c===s.q.length?'全部答對。':'答錯的題目已放進錯題本，明天會再考。',back:'read',backT:'回閱讀'})},
 gloss:e=>{const t=e.textContent,c=sentOf(e),w=look(t),ph=phrAt(c.ws,c.n),p=$('#pop'),low=t.toLowerCase(),v=w?.i!=null?V[w.i]:null,h=v?v.w:w?w.w:t;popOff();GL={t:low,s:c.s};e.classList.add('on');
  p.innerHTML=`<div class="row between" style="flex-wrap:nowrap"><span><b class="en" style="font-size:var(--s4)">${esc(h)}</b>${w&&h.toLowerCase()!==low?` <span class="gray en">${esc(t)}</span>`:''}</span>${sayBtn(h)}</div>${v?`<p><b>${esc(v.zh)}</b> <span class="gray">${v.pos}</span></p>${!v.my&&DIC.has(h)?`<p class="gray">也可以是：${esc(DIC.get(h))}</p>`:''}${v.note?`<p class="small gray">${esc(v.note)}</p>`:''}${popRev(v)}`
   :w?`<p><b>${esc(w.zh)}</b></p><div class="row"><button class="btn sm" data-a="addw" data-w="${esc(w.w)}">加入複習</button></div>`:/^[A-Z]/.test(t)?'<p class="gray">人名或地名</p>':`<p class="gray">字典裡沒有這個字。</p><div class="row"><button class="btn sm" data-a="myadd" data-w="${esc(low)}">加到「我的生字」</button></div>`}
   ${ph&&ph.i!==v?.i?`<div class="ph"><p><span class="gray small">這裡是片語</span><br><b class="en">${esc(V[ph.i].w)}</b>　<b>${esc(V[ph.i].zh)}</b></p>${popRev(V[ph.i])}</div>`:''}`;p.hidden=false;
  const r=e.getBoundingClientRect();
  if(innerWidth<=820){p.style.left=p.style.top='';const n=r.bottom+14-p.getBoundingClientRect().top;if(n>0)scrollBy(0,n)}
  else{p.style.left=Math.max(8,Math.min(r.left+scrollX,innerWidth-356))+'px';const up=r.bottom+p.offsetHeight+16>innerHeight&&r.top>p.offsetHeight+16;p.style.top=(up?r.top-p.offsetHeight-8:r.bottom+8)+scrollY+'px'}},
 addw:e=>{const w=e.dataset.w,g=e.closest('#pop')?GL:null,ex=g&&g.s.length<=160&&g.s.split(' ').length>2?g.s:'';if(!VMAP.has(w)){S.my.push({w,zh:DIC.get(w.toLowerCase()),ex,...(g&&g.t!==w.toLowerCase()?{f:g.t}:{})});loadMy()}addRev(VMAP.get(w));popOff();toast(`已加入「我的生字」，明天會考 ${w}`);nav();if(!$('#find').hidden)vSearch()},
 guess:e=>{const id=e.dataset.q,on=!S.e[id];if(on)S.e[id]={d:tnum()+1,k:0,y:'用猜的',a:today()};else delete S.e[id];save();e.setAttribute('aria-pressed',on);e.textContent=on?'已放進錯題本':'其實是猜的，明天再考';nav()},
 quiet:()=>{const d=day();d.quiet=!d.quiet;replan();toast(d.quiet?'換成閱讀、文法和寫作，單字也不會自動出聲':'已換回聽力和口說');vToday()},
 inst:()=>{if(BIP){BIP.prompt();BIP=null;return}go('how');setTimeout(()=>$('#home')?.scrollIntoView(),80)},nohome:()=>{S.nh=1;save();vToday()},
 lsplay:()=>lsPlay(!LS.on),lsgo:e=>{const n=LS.ids.length;LS.i=(LS.i+ +e.dataset.v+n)%n;lsShow();if(LS.on)lsRun()},
 wauto:e=>{S.set.auto=!S.set.auto;save();e.setAttribute('aria-pressed',S.set.auto);toast(S.set.auto?'答對後，例句唸完就自動換下一題':'改回自己按下一題')},
 autoset:e=>{S.set.auto=!!e.dataset.v;save();vSet()},size:e=>{S.set.size=e.dataset.v;save();theme();vSet()},
 dcheck:()=>dCheck(),dnext:()=>{D.i++;dShow()},
 wmodel:e=>wModel(e.dataset.id),wcopy:e=>wCopy(e.dataset.id),wfin:e=>{doneW(e.dataset.id);const w=byId(WR,e.dataset.id);finish({t:w.t+' 完成',sub:w.k==='essay'?'隔幾天再寫一次同一題，會看到明顯差別。':'把關鍵寫法記下來，下次直接用。',back:'write',backT:'回寫作'})},
 wscheck:()=>wsCheck(),wsok:e=>{if(+e.dataset.v)WS.ok++;WS.i++;wsShow()},
 rrec:async e=>{const s=$('span',e);if(REC.mr?.state==='recording'){recStop();s.textContent='重新錄音';clearInterval(CD);$('#rt').textContent='';return}hush();if(await recStart()){s.textContent='停止';countdown(60,'#rt',()=>{recStop();s.textContent='重新錄音'})}},
 asr:()=>asr(),spdone:()=>{recStop(true);doneS(K.s.id);finish({t:K.s.t+' 完成',sub:K.s.k==='read'?'明天再唸一次同樣的內容，會更順。':'隔幾天再說一次同一題，會更順。',back:'speak',backT:'回口說'})},
 kgo:()=>kGo(),kans:()=>kAns(),knext:()=>{recStop(true);K.i++;kShow()},kretry:()=>{recStop(true);kShow()},dstart:()=>dStart(),dsay:()=>dSay(),
 exgo:()=>$('[data-a=exstart]')?.click(),exstart:e=>exStart(e.dataset.id),exreset:e=>{S.cur=null;save();exStart(e.dataset.id)},expick:e=>exPick(+e.dataset.k,e.dataset.q),exnext:e=>exNext(+e.dataset.n||1),exsubmit:()=>exSubmit(),jump:e=>$('#'+e.dataset.n).scrollIntoView({block:'center'}),
 theme:e=>{S.set.theme=e.dataset.v;save();theme();vSet()},rate:e=>{S.set.rate=+e.dataset.v;save();vSet()},
 vtest:()=>speak([{t:'Hello. Would you like to join us for dinner tonight?',v:'F'},{t:"I'd love to, but I have to work late.",v:'M'}]),
 backup:async()=>{const nm=`英檢進度備份_${today()}.json`,tx=JSON.stringify({...S,backup:today()}),ok=()=>{S.backup=today();save();toast('已下載備份');if(cx==='today')route()};
  if(window.claude?.use){try{const dl=await DL;if(!dl)throw 0;await dl.save({filename:nm,data:new Blob([tx],{type:'application/json'})});ok()}catch(e){toast('這裡沒有存成備份，請再試一次，或改用瀏覽器開這個網頁')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([tx],{type:'application/json'}));a.download=nm;a.click();ok()},
 shareb:async()=>{try{await navigator.share({files:[new File([JSON.stringify({...S,backup:today()})],bkName('txt'),{type:'text/plain'})]});S.backup=today();save();if(cx==='today'){toast('已存好備份');route()}else toast('傳過去後，在另一台按「讀取備份」')}catch(e){if(e.name!=='AbortError')toast('傳不出去，請改按「下載備份」')}},
 restore:()=>$('#bf').click(),
 bmerge:()=>{if(BK)useS(mergeS(S,BK),'兩邊的進度已經合在一起')},
 breplace:e=>{if(!BK)return;if(!e.dataset.sure){e.dataset.sure=1;e.textContent='確定？這台的進度會不見';e.classList.add('red');return}useS(BK,'已換成備份的進度')},
 reset:e=>{if(e.dataset.sure){localStorage.removeItem(KEY);S=blank();loadMy();go('today');route()}else{e.dataset.sure=1;e.textContent='確定清除？按下去就無法復原';e.classList.add('red')}}
};
document.addEventListener('click',ev=>{const e=ev.target.closest('[data-a]');if(!ev.target.closest('#sf,#find,#pop,#fbtn'))findOff();if(!ev.target.closest('#pop')&&e?.dataset.a!=='gloss')popOff();if(!e||e.disabled)return;if(e.tagName==='A')ev.preventDefault();A[e.dataset.a]?.(e)});
document.addEventListener('submit',ev=>{ev.preventDefault();if(ev.target.dataset.f==='find'){$('#vq').blur();return findUp()}if(ev.target.dataset.f==='my')return mySave();if(ev.target.dataset.f==='wtype'){const t=$('#ti').value,x=V[W.q[W.at].i];if(!t.trim()){toast('先寫寫看，想不起來就按右邊的按鈕');return}const h=s=>norm(s).replace(/-/g,' '),n=h(t),a=h(x.ans),base=h(x.w);const q=W.q[W.at],ok=n===a||n===base;if(!ok&&!q.near&&(near1(a,n)||near1(base,n))){q.near=1;const e=$('#tn');e.textContent='很接近，只差一點。再檢查一次拼字';e.hidden=false;$('#ti').focus();return}wResult(ok,t,ok&&q.near?2:n!==a&&n===base)}});
document.addEventListener('change',ev=>{const e=ev.target,k=e.dataset.c,[pt,pv]=(e.dataset.p||'').split(':');if(pt==='go')return go(pv+e.value);if(pt==='tab'){TB[pv]=e.value;return refresh()}if(k){S.set[k]=e.value;save();if(k==='exam'&&S.init){S.a2=Math.max(S.a2,1);replan();toast(`目標：${LVN()} ${md(S.set.exam)}`);nav()}if(k==='vf'||k==='vm')voices()}
 if(e.id==='bf'&&e.files[0]){e.files[0].text().then(t=>{const j=fillS(JSON.parse(t));e.value='';if(!Object.keys(S.v).length&&!Object.keys(S.q).length)return useS(j,'已讀取備份');BK=j;
  $('#bres').innerHTML=`<div class="panel" style="margin-top:16px"><p><b>這台</b>　${sumS(S)}<br><b>備份</b>　${sumS(j)}</p><div class="row"><button class="btn main" data-a="bmerge">合在一起（建議）</button><button class="btn" data-a="breplace">整份換成備份</button></div></div>`;$('#bres').scrollIntoView({block:'center'})}).catch(()=>toast('這個檔案不是本系統的備份'))}});
document.addEventListener('input',ev=>{const e=ev.target;if(e.id==='vq'){VQ=e.value;findUp()}if(e.classList.contains('wx')){const r=S.w[e.dataset.id]||(S.w[e.dataset.id]={n:0,d:0});r.x=e.value;save();e.nextElementSibling.textContent=wcnt(e.value)+(e.classList.contains('tall')?goalW(byId(WR,e.dataset.id)):'')}if(e.id==='wt'){const r=S.w[e.dataset.id]||(S.w[e.dataset.id]={n:0,d:0});r.x=e.value;save();wcount()}});
document.addEventListener('keydown',ev=>{if(ev.isComposing||ev.ctrlKey||ev.metaKey||ev.altKey)return;const t=ev.target,ty=/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
 if(ev.key==='Escape'){if($('#pop').hidden){findOff();$('#vq').blur()}popOff();return}
 if(ev.key==='Enter'){if(t.id==='dt'||t.id==='st'){if(!ev.shiftKey){ev.preventDefault();$('[data-primary]')?.click()}return}if(ty||/^(BUTTON|A|SUMMARY)$/.test(t.tagName))return;const b=$$('[data-primary]').filter(x=>!x.disabled).pop();if(b){ev.preventDefault();b.click()}return}
 if(ty)return;
 if((ev.key==='Enter'||ev.key===' ')&&t.dataset?.a==='peek'){ev.preventDefault();t.click();return}
 if(ev.key==='/'&&!S.cur){ev.preventDefault();$('#vq').focus();$('#vq').select();return}
 const hot=N&&$(`[data-key="${ev.key}"]`);if(hot){ev.preventDefault();hot.click();return}
 if(ev.key===' '&&!/^(BUTTON|A|SUMMARY)$/.test(t.tagName)){if(LS){ev.preventDefault();lsPlay(!LS.on)}else if(Q&&isL(Q.items[Q.i]?.q||{})){ev.preventDefault();qPlay()}else if(W&&W.say&&(W.done||W.q[W.at]?.c!=='pick')){ev.preventDefault();speak([{t:W.say,v:'F'}])}return}
 const k='1234'.indexOf(ev.key)>=0?+ev.key-1:'abcd'.indexOf(ev.key.toLowerCase());if(k<0||ev.key.length!==1)return;
 const o=$$('#ob button.opt, .opts [data-a=wpick]').filter(x=>!x.disabled);if(o.length&&o.length<=4&&o[k]){ev.preventDefault();o[k].click()}});
/* 練習時間:畫面開著、且兩分鐘內有操作才算 */
let act=Date.now(),lt=Date.now();['pointerdown','keydown','scroll'].forEach(e=>addEventListener(e,()=>act=Date.now(),{passive:true}));
setInterval(()=>{const n=Date.now(),d=(n-lt)/1000;lt=n;if(!document.hidden&&S.init&&(n-act<12e4||TTS.on)&&!['today','practice','exam','how','settings','progress'].includes(cx)){day().sec+=Math.min(d,20);save()}},1e4);
$('#vq').addEventListener('focus',findUp);
addEventListener('hashchange',route);
addEventListener('pagehide',()=>{hush();save()});
/* 跨過午夜回到「今天」時重新排 */
let dd=today();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&dd!==today()){dd=today();if(cx==='today')route()}});
/* iPhone 要先在手指按下時出過聲，之後才會自動播放 */
if(PHONE&&'speechSynthesis'in window)document.addEventListener('click',()=>{if(TTS.on)return;const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)},{once:true,capture:true});
/* 只有公開網址用得到：放到主畫面、沒有網路也能開。電腦上的檔案不會執行這一段 */
if(HOSTED){[['manifest','app.webmanifest'],['apple-touch-icon','icon-192.png']].forEach(([r,h])=>{const l=document.createElement('link');l.rel=r;l.href=h;document.head.append(l)});
 navigator.serviceWorker?.register('sw.js').catch(()=>{});navigator.storage?.persist?.().catch(()=>{});
 setTimeout(verChk,3e3);document.addEventListener('visibilitychange',verChk)}
/* 使用者 2026-12-31 決定目標改成中高級 9/25：還停在舊預設 5/8、也沒有自己選過的紀錄，打開時換一次 */
if(S.init&&!S.a2&&S.set.exam===LR[0].d&&today()<=LR[0].d){S.a2=1;S.set.exam=LRH[1].d;replan();setTimeout(()=>toast('目標改成中高級 9/25，今天的進度重新排好了'),300)}
theme();route();

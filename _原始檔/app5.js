/* ---------- 重點整理 ---------- */
let N=null;
/* 表很多，照用途分組。順序就是左邊選單的順序 */
const NG=[['怎麼考',['types','ask']],['聽力',['sound','scene','tone']],['單字和閱讀',['para','conf','prep','colo','fam','affix']],['文法',['gram','verb','irr']],['寫作和口說',['link','idea','wsent','ssent','pic','mail','werr','chk']]];
/* 播放鍵唸什麼。沒列到的表沒有播放鍵 */
const spk=s=>s.replace(/V-ing/g,'doing').replace(/(something|someone|人|事|物)/g,m=>({人:'someone',事:'something',物:'something'}[m]||m)).replace(/\bA\b/,'this').replace(/\bB\b/,'that').replace(/ … ?/g,', ').replace(/…/g,'');
const NSAY={para:r=>r.slice(0,2),prep:r=>[spk(r[1])],conf:r=>[r[0],r[2]],irr:r=>r.slice(0,3),colo:r=>[spk(r[1]),r[2]],tone:r=>[r[0],r[2]],werr:r=>[r[1]],ask:r=>[spk(r[0])],sound:r=>[r[2]],scene:r=>[r[1]],fam:r=>r.slice(0,3),idea:r=>r.slice(1,3),pic:r=>[spk(r[1])],mail:r=>[spk(r[1]),spk(r[2])]};
const vNotes=(id,sub)=>{const gl=NOTES.find(x=>x.id===id);if(gl||/^gram/.test(id||''))setH(gl?gl.lv===2:id==='gram2');const hh=curH(),gs=G.filter(g=>!!g.h===hh);
 const gr={id:hh?'gram2':'gram',t:`文法 ${gs.length} 課`,s:'一課一行。看不懂的那一課，點進去複習。',h:['課','一句重點','考試怎麼判斷'],cv:[false,true,true],r:gs.map(g=>[`${g.i+1}. ${g.t}`,g.s,g.T])},ns=NOTES.filter(x=>(x.lv===2)===hh);
 const gp=NG.map(([t,ids])=>[t,ids.map(i=>[gr,...ns].find(x=>x.id.replace('2','')===i)).filter(Boolean)]).filter(x=>x[1].length),all=gp.flatMap(x=>x[1]),n=all.find(x=>x.id===id)||all[0],say=NSAY[n.id.replace('2','')],can=n.cv.some(Boolean);
 const st=S.nt[n.id]||{},k=Math.min(+(TB['n-'+n.id]||0),segN(n.r.length)-1),rows=segCut(n.r,k),bad=n.r.filter(r=>st[r[0]]===0).length;
 if(sub!=null&&can)return nStart(n,sub,say);
 const cell=(c,i)=>{const x=/^gram/.test(n.id)&&!i?`<a href="#grammar/${parseInt(c)-1}">${esc(c)}</a>`:(n.id==='werr2'&&!i?`<b class="red">${CROSS}</b> `:'')+enH(c);return n.cv[i]?`<span class="cv-an" data-a="peek">${x}</span>`:x};
 show(`${ph(1)}${sideH((l=>`<nav class="tabs ng" aria-label="重點分類">${l.map(([g,a])=>`<h3>${g}</h3>${a.map(([i,t,c])=>`<a href="#notes/${i}" ${i===n.id?'aria-current="true"':''}>${t}${c?`<small>${c}</small>`:''}</a>`).join('')}`).join('')}</nav>`+pickH('go:notes/',n.id,l,'重點分類',1))(gp.map(([g,a])=>[g,a.map(x=>{const y=S.nt[x.id]||{},k=x.r.filter(r=>y[r[0]]===1).length;return[x.id,{verb:'動詞接法',affix:'字首字根'}[x.id]||x.t,k?`${k} / ${x.r.length}`:'']})])),`<div class="row between lh"><h2 class="de">${n.t}<span class="gray small">${n.r.length} 項</span></h2>${can?`<div class="row"><button class="btn main" data-a="go" data-h="notes/${n.id}/${k}" data-primary>考這 ${rows.length} 個</button>${bad?`<button class="btn" data-a="go" data-h="notes/${n.id}/w">只考忘過的 ${bad} 個</button>`:''}</div>`:''}</div><p class="gray">${n.s}</p>${can?coverH('',[['','全部顯示'],['an','遮住答案']],segH('n-'+n.id,n.r.length,k,i=>segCut(n.r,i).every(r=>st[r[0]]===1)?' '+TICK:'')):''}
 <div class="scroll" id="cover"><table class="tbl nt nt-${n.id.replace('2','')}"><thead><tr>${say?'<th></th>':''}${n.h.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${say?`<td class="s">${sayBtn(say(r).join('. '))}</td>`:''}${n.h.map((h,i)=>`<td data-h="${h}">${cell(r[i],i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}`)};

/* 一次考一個：先自己想，再看答案。忘了的排到最後再考一次，並且記下來 */
const nStart=(n,sub,say)=>{const st=S.nt[n.id]||{},w=sub==='w',rows=w?n.r.filter(r=>st[r[0]]===0).slice(0,SEG*2):segCut(n.r,+sub||0);if(!rows.length)return go('notes/'+n.id);
 if(!w)TB['n-'+n.id]=+sub||0;N={n,w,k:+sub||0,say,q:shuffle(rows).map(r=>({r})),i:0,ok:0,tot:rows.length,miss:[]};nShow()};
const nShow=()=>{const x=N.q[N.i];if(!x)return nEnd();const{n,say}=N;N.open=false;
 show(`${progH(N.i,N.q.length,'notes/'+n.id,1)}
 <p class="gray">${n.t}：先自己想出答案，再打開對</p><div class="panel nq ${n.r[0].some(c=>c.length>16)?'nq-long':''}" id="nq">${n.h.map((h,i)=>n.cv[i]?`<div class="q"><small>${h}</small><p>?</p></div>`:`<div><small>${h}</small><p>${enH(x.r[i])}</p></div>`).join('')}</div>
 <div class="actions" id="na"><button class="btn main big" data-a="nopen" data-primary>看答案</button><span class="keys"><kbd>Enter</kbd> 看答案</span></div>`)};
const nOpen=()=>{if(!N||N.open)return;N.open=true;const x=N.q[N.i],{n,say}=N;$$('#nq>div').forEach((d,i)=>{if(!n.cv[i])return;d.className='a';$('p',d).innerHTML=n.cv[i]&&enH(x.r[i])});
 if(say){const t=say(x.r).join('. ');$('#nq').insertAdjacentHTML('beforeend',`<div class="s">${sayBtn(t)}</div>`);auto([{t,v:'F'}])}
 $('#na').innerHTML=`<button class="btn main big" data-a="nans" data-v="1" data-key="1" data-primary>想對了</button><button class="btn big" data-a="nans" data-v="0" data-key="2">忘了，等一下再考</button><span class="keys"><kbd>1</kbd> 想對了　<kbd>2</kbd> 忘了</span>`};
const nAns=ok=>{const x=N.q[N.i],id=N.n.id,st=S.nt[id]||(S.nt[id]={});if(!x.again){st[x.r[0]]=ok?1:0;if(ok)N.ok++;else N.miss.push(x.r)}if(!ok)N.q.push({r:x.r,again:1});save();N.i++;nShow()};
const nEnd=()=>{const{n,k,w,ok,tot,miss}=N,more=!w&&k+1<segN(n.r.length);hush();N=null;if(more)TB['n-'+n.id]=k+1;
 show(`<h1>${n.t}　考完 ${tot} 個</h1><p class="score">${ok}<small> / ${tot} 個一次就想對</small></p>${miss.length?`<section><h2>忘過的 ${miss.length} 個</h2><p class="gray">已經記下來，回到這張表可以「只考忘過的」。</p><table class="tbl nt nt-${n.id.replace('2','')}"><tbody>${miss.map(r=>`<tr>${n.h.map((h,i)=>`<td data-h="${h}">${enH(r[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`:'<p class="lead">全部想對了。</p>'}
 <div class="actions">${more?`<button class="btn main big" data-a="go" data-h="notes/${n.id}/${k+1}" data-primary>考下一段</button>`:`<button class="btn main big" data-a="go" data-h="notes/${n.id}" data-primary>回這張表</button>`}${more?`<button class="btn" data-a="go" data-h="notes/${n.id}">回這張表</button>`:''}</div>`)};

/* ---------- 我的生字 ---------- */
let MYW='';
const myH=()=>{const u=UNITS[UB];return`<p class="gray">在別的地方看到不會的字，加在這裡，明天就會考。</p>
 <form data-f="my" class="myf"><div><label for="mw">英文</label><input id="mw" value="${esc(MYW)}" autocomplete="off" autocapitalize="off" spellcheck="false"></div><div><label for="mz">中文</label><input id="mz" autocomplete="off"></div><div class="wide"><label for="mx">例句（可以不填）</label><input id="mx" autocomplete="off" spellcheck="false" placeholder="例句裡要有這個字"></div><button class="btn main">加入</button></form>
 ${u?`<table class="wordgrid">${u.ids.map(i=>vRow(i).replace(/<\/td><\/tr>$/,`<br><button class="lnk" data-a="mydel" data-w="${esc(V[i].w)}">刪除</button></td></tr>`)).join('')}</table>`:''}`};
/* 加入複習：明天就考 */
const addRev=i=>{setBox(i,1);S.v[V[i].w].d=tnum()+1;save()};
const mySave=()=>{const w=$('#mw').value.trim().replace(/\s+/g,' ').replace(/[*|]/g,''),z=$('#mz').value.trim(),x=$('#mx').value.trim().replace(/\*/g,'');
 if(!/^[A-Za-z][A-Za-z' .-]*$/.test(w)){toast('英文欄請只填英文單字或片語');$('#mw').focus();return}
 const have=VMAP.get(w)??V.find(v=>v.w.toLowerCase()===w.toLowerCase())?.i;
 if(have!=null){addRev(have);toast(`${w} 已經在單字庫裡，明天會考`);MYW='';return refresh()}
 if(!z){toast('請填中文意思');$('#mz').focus();return}
 S.my.push({w,zh:z,ex:x});loadMy();addRev(VMAP.get(w));MYW='';toast('已加入，明天會考這個字');refresh();$('#mw')?.focus({preventScroll:true})};
/* 重畫目前的頁面，停在原來的位置 */
const refresh=()=>{const y=scrollY;route();scrollTo(0,y)};

/* ---------- 說寫模擬考 ---------- */
const OX={w1:{t:'寫作模擬 第 1 回',s:'中譯英 1 題、作文 1 題，40 分鐘',m:45,ids:['wm1p','wm1e']},w2:{t:'寫作模擬 第 2 回',s:'中譯英 1 題、作文 1 題，40 分鐘',m:45,ids:['wm2p','wm2e']},
 s1:{t:'口說模擬 第 1 回',s:'13 題連續作答，全程錄音',m:20,ids:['sm1r1','sm1r2','sm1a','sm1d']},s2:{t:'口說模擬 第 2 回',s:'13 題連續作答，全程錄音',m:20,ids:['sm2r1','sm2r2','sm2a','sm2d']},
 hw1:{h:1,t:'中高級寫作模擬 第 1 回',s:'中譯英 1 題、引導寫作 1 題，50 分鐘',m:55,ids:['hwm1p','hwm1e']},hw2:{h:1,t:'中高級寫作模擬 第 2 回',s:'中譯英 1 題、引導寫作 1 題，50 分鐘',m:55,ids:['hwm2p','hwm2e']},
 hs1:{h:1,t:'中高級口說模擬 第 1 回',s:'10 題連續作答，全程錄音',m:20,ids:['hsm1a','hsm1d','hsm1s']},hs2:{h:1,t:'中高級口說模擬 第 2 回',s:'10 題連續作答，全程錄音',m:20,ids:['hsm2a','hsm2d','hsm2s']},
 hw3:{h:1,t:'中高級寫作模擬 第 3 回',s:'中譯英 1 題、引導寫作 1 題，50 分鐘',m:55,ids:['hwm3p','hwm3e']},hw4:{h:1,t:'中高級寫作模擬 第 4 回',s:'中譯英 1 題、引導寫作 1 題，50 分鐘',m:55,ids:['hwm4p','hwm4e']},
 hs3:{h:1,t:'中高級口說模擬 第 3 回',s:'10 題連續作答，全程錄音',m:20,ids:['hsm3a','hsm3d','hsm3s']},hs4:{h:1,t:'中高級口說模擬 第 4 回',s:'10 題連續作答，全程錄音',m:20,ids:['hsm4a','hsm4d','hsm4s']}};
const oxList=h=>`<section><h2>寫作、口說</h2><p class="gray">聽讀通過後才能報考說寫。平常也可以拿來檢查自己的程度。</p><div class="exs">${Object.entries(OX).filter(([,x])=>!!x.h===h).map(([k,x])=>{const r=S.sm[k],c=S.cw?.id===k;return`<a href="#mock/${k}" class="${r&&!c?'done':''}"><strong>${x.t.replace(/^中高級/,'')}</strong><small>${c?'寫到一半，可以接著寫':x.s}</small><span class="r">${c?'繼續':r?`做過 ${r.n} 次`:'開始'}</span></a>`}).join('')}</div></section>`;
const oxDone=id=>{const r=S.sm[id]||(S.sm[id]={n:0});r.n++;r.d=tnum();markStep('out',id);save()};
const vOut=id=>{const x=OX[id],w=isW(id),h=!!x.h,c=w&&S.cw?.id===id;setH(h);
 show(`${backBtn('mock','模擬考')}<h1>${x.t}</h1><p class="lead">${w?`兩題一起寫，時間到自動交卷。先寫中譯英約 15 分鐘，再寫${h?'引導寫作約 35':'作文約 25'} 分鐘。`:'開始後會自動往下走，不能重來。請先戴上耳機，並允許使用麥克風。'}</p>
 <section class="fin"><ol class="path">${(w?[['中譯英','佔 40%'],h?['引導寫作','佔 60%，150 到 180 字']:['英文作文','佔 60%，約 120 字']]:h?[['回答問題 8 題','題目播兩次。前 4 題各 15 秒，後 4 題各 30 秒'],['看圖敘述 1 題','看圖 30 秒，說 90 秒'],['申述 1 題','準備 90 秒，可以寫筆記，說 90 秒']]:[['朗讀短文 2 篇','每篇先看 1 分鐘，2 分鐘內唸完'],['回答問題 10 題','題目播兩次。前 5 題各 15 秒，後 5 題各 30 秒'],['看圖敘述 1 題','看圖 30 秒，說 90 秒']]).map(([a,b],i)=>`<li><span class="dot">${i+1}</span><div class="pd"><strong>${a}</strong><span class="gray">${b}</span></div></li>`).join('')}</ol></section>
 <div class="actions"><button class="btn main big" data-a="oxgo" data-id="${id}" data-primary>${c?`接著寫（剩 ${mmss(S.cw.left)}）`:'開始'}</button>${c?`<button class="btn" data-a="oxnew" data-id="${id}">重新開始</button>`:''}</div>`)};
const wcnt=t=>`${(t.match(/[A-Za-z0-9'’-]+/g)||[]).length} 字、${(t.match(/[.!?](\s|$)/g)||[]).length} 句`;
const wxShow=id=>{if(S.cw?.id!==id){OX[id].ids.forEach(k=>{if(S.w[k])S.w[k].x=''});S.cw={id,left:OX[id].h?3000:2400};save()}
 const [p,e]=OX[id].ids.map(k=>byId(WR,k)),f=(w,n,t,h)=>`<section><h2>${n}</h2><div class="panel" style="font-size:var(--s3)">${esc(w.C)}</div><textarea class="wx ${h}" data-id="${w.id}" spellcheck="false" aria-label="${t}">${esc(S.w[w.id]?.x||'')}</textarea><p class="gray num">${wcnt(S.w[w.id]?.x||'')}${h?goalW(w):''}</p></section>`;
 show(`<div class="exambar"><span><b>${OX[id].t}</b></span><span class="clock" id="rt" aria-label="剩餘時間"></span></div>${f(p,'第一部分　中譯英','中譯英','')}${f(e,'第二部分　'+e.t,e.t,'tall')}
 <div class="actions"><button class="btn main big" data-a="wxend" data-id="${id}">交卷</button><button class="btn" data-a="go" data-h="mock/${id}">暫停離開</button></div>`);
 clearInterval(exT);let last=Date.now();exT=setInterval(()=>{const c=S.cw,el=$('#rt');if(!el||!c){clearInterval(exT);return}const n=Date.now();c.left-=(n-last)/1000;last=n;el.textContent=mmss(Math.max(0,c.left));el.classList.toggle('hot',c.left<300);if(Math.floor(c.left)%5===0)save();if(c.left<=0){toast('時間到，已自動交卷');wxEnd(id)}},500)};
const wxEnd=id=>{clearInterval(exT);S.cw=null;oxDone(id);
 show(`${backBtn('mock','模擬考')}<h1>${OX[id].t}　對照範文</h1><p class="lead">寫作要靠人看才準。複製給 Claude 批改，會告訴你大約幾級分、先改哪裡。</p>${OX[id].ids.map(k=>{const w=byId(WR,k),x=(S.w[k]?.x||'').trim(),es=w.k==='me';return`<section><h2>${w.t}</h2><p class="gray">${esc(w.C)}</p><div class="two"><div><h3>你寫的<span class="gray small" style="font-weight:400">　${wcnt(x)}</span></h3><p class="en" style="white-space:pre-wrap">${x?esc(x):'<span class="gray" style="font-family:var(--zh)">沒有作答</span>'}</p></div><div><h3>參考寫法</h3><div class="en">${paraH(w.A)}</div></div></div>
 <h3>${es?'自己檢查這幾點':'這段的關鍵寫法'}</h3><ul class="ruleset">${(es?ckW(w):w.K).map(c=>`<li>${enH(c)}</li>`).join('')}</ul>${x?`<p style="margin-top:14px"><button class="btn" data-a="wcopy" data-id="${k}">複製去請 Claude 批改</button></p>`:''}</section>`}).join('')}
 <div class="actions"><button class="btn main big" data-a="go" data-h="today" data-primary>回今天</button></div>`)};

/* 口說模擬：整份連續跑完，最後一次聽全部錄音 */
let SX=null;
const sxStop=()=>{const k=SX;if(!k)return;SX=null;k.dead=true;clearInterval(CD);try{if(k.mr&&k.mr.state!=='inactive')k.mr.stop()}catch(e){}k.st?.getTracks().forEach(t=>t.stop())};
const sxSay=list=>new Promise(r=>speak(list,{end:r}));
const sxWait=(k,sec,btn)=>new Promise(r=>{let d=false;const f=()=>{if(d)return;d=true;clearInterval(CD);k.skip=null;r()};k.skip=f;$('#ka').innerHTML=`<button class="btn" data-a="sxskip" data-primary>${btn}</button>`;countdown(sec,'#rt',f)});
const sxRec=async(k,key,sec,btn)=>{const ch=[];let mr=null;$('#kst').textContent=k.st?'錄音中，換你說':'換你說（沒有錄音）';$('#kst').className='rec';
 if(k.st)try{mr=new MediaRecorder(k.st);k.mr=mr;mr.ondataavailable=e=>e.data.size&&ch.push(e.data);mr.start()}catch(e){mr=null}
 await sxWait(k,sec,btn);if($('#kst'))$('#kst').className='';
 if(mr&&mr.state!=='inactive'){await new Promise(r=>{mr.onstop=r;mr.stop()});k.res[key]=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}))}};
const sxRun=async id=>{const k=SX={id,res:{},dead:false},its=OX[id].ids.map(x=>byId(SP,x)),tot=its.reduce((a,s)=>a+(s.k==='ma'?s.Q.length:1),0);let n=0;
 const page=(part,body)=>{n++;show(`<div class="exambar"><span><b>${part}</b>　第 ${n} / ${tot} 題</span><span class="clock" id="rt"></span></div><p style="font-size:var(--s3)"><span id="kst">準備</span></p>${body}<div class="actions" id="ka"></div>`)};
 show(`<h1>${OX[id].t}</h1><p class="lead">正在開啟麥克風。請在瀏覽器詢問時選「允許」。</p>`);
 try{k.st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('麥克風沒有開啟，會照時間進行但不錄音')}
 if(k.dead){k.st?.getTracks().forEach(t=>t.stop());return}
 /* 先準備、再錄音的題目 */
 const prep=async(key,ps,pt,pb,rs,rb)=>{$('#kst').textContent=pt;await sxWait(k,ps,pb);if(k.dead)return;await sxRec(k,key,rs,rb)};
 for(const s of its){
  if(s.k==='mr'){page('朗讀短文',`<div class="passage" style="font-size:var(--s4)">${esc(s.P)}</div>`);await prep(s.id,60,'先默讀，1 分鐘後開始唸','準備好了，開始唸',120,'唸完了')}
  else if(s.k==='ma')for(const[i,q]of s.Q.entries()){page('回答問題','<p class="gray">題目只用聽的，播兩次。</p>');$('#kst').textContent='播放題目';$('#rt').textContent=mmss(+q[0]);
   await sxSay([{t:`Question ${i+1}.`,v:'M'},{pause:500},{t:q[1],v:'M'},{pause:1300},{t:q[1],v:'M'}]);if(k.dead)return;await sxRec(k,'q'+i,+q[0],'說完了');if(k.dead)return}
  else if(s.k==='md'){page('看圖敘述',`${PIC(s.G)}<ul class="ruleset">${s.N.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`);await prep(s.id,30,'先看圖，30 秒後開始說','準備好了，開始說',90,'說完了')}
  else{page('申述',`<div class="passage big"><p>${esc(s.C)}</p></div><textarea id="dn" spellcheck="false" aria-label="筆記" placeholder="筆記：只寫關鍵字"></textarea>`);await prep(s.id,90,'準備 90 秒，寫下關鍵字','準備好了，開始說',90,'說完了')}
  if(k.dead)return}
 k.st?.getTracks().forEach(t=>t.stop());oxDone(id);
 const au=x=>k.res[x]?`<audio controls src="${k.res[x]}"></audio>`:'<p class="gray small">沒有錄音</p>',md_=(t,h)=>`<details><summary>看參考回答</summary><div class="row" style="flex-wrap:nowrap;align-items:flex-start;margin-top:8px">${sayBtn(t,'播放參考回答')}<p class="en">${h||glossH(t)}</p></div></details>`,
  part={mr:'朗讀短文',ma:'回答問題',md:'看圖敘述',ms:'申述'},one=s=>s.k==='mr'?`<div class="panel">${au(s.id)}<p class="en">${glossH(s.P)}</p>${sayBtn(s.P,'聽示範')}</div>`:s.k==='ma'?s.Q.map((q,i)=>`<div class="panel"><p class="en"><b>${i+1}. ${esc(q[1])}</b></p>${au('q'+i)}${md_(q[2])}</div>`).join(''):`<div class="panel">${s.G?PIC(s.G):`<p class="en"><b>${glossH(s.C)}</b></p><p class="gray">${esc(s.Z)}</p>`}${au(s.id)}${md_(s.A)}</div>`;
 show(`<h1>${OX[id].t}　聽自己的錄音</h1><p class="lead">一題一題聽：有沒有停太久、句子有沒有說完、字尾清不清楚。離開這一頁，錄音就會清除。</p>
 ${Object.keys(part).filter(p=>its.some(s=>s.k===p)).map(p=>`<section><h2>${part[p]}</h2>${its.filter(s=>s.k===p).map(one).join('')}</section>`).join('')}
 <div class="actions"><button class="btn main big" data-a="go" data-h="today" data-primary>聽完了，回今天</button></div>`)};

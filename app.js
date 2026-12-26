'use strict';
const $=s=>document.querySelector(s), KEY='kintore-lv';
const PARTS=[...new Set(SHUMOKU.map(e=>e.part))];
const LVS=['all','1','2','3'], lvName=l=>l==='all'?'すべて':l;
// 端末の中にだけ覚える。保存できない設定の端末でも動くようにする
const load=()=>{try{const v=localStorage.getItem(KEY);return LVS.includes(v)?v:'all'}catch{return 'all'}};
const store=v=>{try{localStorage.setItem(KEY,v)}catch{}};
const state={lv:load(),part:'all'};
let listY=0, fromList=false;

// 記録: 1セットを1件として {id:種目, t:時刻, n:数} で、端末の中にだけ残す
const LOGKEY='kintore-log';
const readLog=()=>{try{const a=JSON.parse(localStorage.getItem(LOGKEY)||'[]');return Array.isArray(a)?a.filter(x=>x&&SHUMOKU.some(e=>e.id===x.id)&&Number.isFinite(x.t)&&x.t>0&&Number.isInteger(x.n)&&x.n>0):[]}catch{return []}};
const writeLog=a=>{try{localStorage.setItem(LOGKEY,JSON.stringify(a));return true}catch{return false}};
const unit=e=>e.rep.match(/回|秒|周/)[0], low=e=>+e.rep.match(/\d+/)[0], side=e=>e.rep.startsWith('左右');
const dayKey=t=>{const d=new Date(t);return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const dayName=t=>{const d=new Date(t);return dayKey(t)===dayKey(Date.now())?'今日':`${d.getFullYear()===new Date().getFullYear()?'':d.getFullYear()+'年'}${d.getMonth()+1}月${d.getDate()}日(${'日月火水木金土'[d.getDay()]})`};
// 新しい日から順に [日の時刻, その日の記録] へまとめる
const byDay=log=>{const m=new Map();[...log].sort((a,b)=>b.t-a.t).forEach(x=>{const k=dayKey(x.t);m.has(k)||m.set(k,[]);m.get(k).unshift(x)});return [...m.values()].map(v=>[v[0].t,v])};
const sets=(e,v)=>`${v.map(x=>x.n).join('、')}${unit(e)}(${v.length}セット)`;
function removeSet(x){
  if(!confirm(`${dayName(x.t)}の${x.n}${unit(SHUMOKU.find(e=>e.id===x.id))}を消しますか?`))return false;
  const a=readLog(), i=a.findIndex(y=>y.t===x.t&&y.id===x.id);if(i<0)return false;
  a.splice(i,1);return writeLog(a);
}

const tool=t=>t==='なし'?'道具なし':t;
const meter=(m,t="負荷 ")=>`<span class="meter">${Array.from({length:10},(_,i)=>`<i class="${i<m?'on':''}"></i>`).join('')}<span>${t}${m}/10</span></span>`;
const img=(a,alt,cls='')=>`<img class="${cls}" src="${a[0]}" width="${a[1]}" height="${a[2]}" alt="${alt}">`;
const hit=(lv,part)=>SHUMOKU.filter(e=>(lv==='all'||e.lv===+lv)&&(part==='all'||e.part===part));
const keys=(m,s)=>`<ul class="key">${m.length?`<li style="--c:var(--red)"><b>主に効く</b>${m.join('、')}</li>`:''}${s.length?`<li style="--c:var(--org)"><b>補助</b>${s.join('、')}</li>`:''}</ul>`;

function press(box,val){box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===val)))}
function setLv(v){state.lv=v;store(v);drawList()}

function drawList(){
  press($('#lv'),state.lv);press($('#part'),state.part);
  const es=hit(state.lv,state.part);
  $('#count').textContent=`${es.length}種目`;
  if(!es.length){
    const has=[...new Set(hit('all',state.part).map(e=>String(e.lv)))];
    $('#items').innerHTML=`<div class="empty"><p>${state.part}に強度${state.lv}の種目はありません。</p>${has.map(l=>`<button data-go="${l}">強度${l}を見る</button>`).join('')}</div>`;
    return;
  }
  const last={};readLog().sort((a,b)=>a.t-b.t).forEach(x=>last[x.id]=x);
  $('#items').innerHTML=PARTS.map(p=>{
    const g=es.filter(e=>e.part===p).sort((a,b)=>a.meter-b.meter);
    return g.length?`<section><h2>${p}</h2>${g.map(e=>`<a class="card" href="#${e.id}">${img(e.move,'')}<span><b>${e.name}</b>${meter(e.meter)}<span class="meta">強度${e.lv} / ${tool(e.tool)}</span>${last[e.id]?`<span class="meta">前回 ${dayName(last[e.id].t)} ${last[e.id].n}${unit(e)}</span>`:''}</span></a>`).join('')}</section>`:'';
  }).join('');
}

function drawDetail(e){
  const wide=e.move[1]/e.move[2]>3.3;
  $('#detail').innerHTML=`<button class="back">‹ もどる</button>
  <h1 tabindex="-1">${e.name}</h1>
  <section class="panel"><dl class="facts"><dt>強度</dt><dd>${e.lv}</dd><dt>負荷</dt><dd>${meter(e.meter,"")}</dd><dt>回数の目安</dt><dd>${e.rep}</dd><dt>使うもの</dt><dd>${tool(e.tool)}</dd></dl>
  ${wide?`<div class="scroll" tabindex="0" role="region" aria-label="動きの絵">${img(e.move,e.name+'の動き')}</div><p class="hint">絵は横に動かせます。</p>`:img(e.move,e.name+'の動き')}</section>
  <section class="panel" id="rec"></section>
  <section class="panel"><h2>やり方</h2><ol>${e.steps.map(s=>`<li>${s}</li>`).join('')}</ol></section>
  <section class="panel"><h2>どこに効くか</h2>${img(e.body,'効く場所を塗った全身図(前と後ろ)','fig')}${keys(e.main,e.sub)}</section>
  <section class="panel"><h2>${e.vt}で変わる</h2><div class="seg three" role="group" aria-label="${e.vt}">${e.v.map((v,i)=>`<button data-v="${i}">${v.label}</button>`).join('')}</div><div class="vbox" aria-live="polite"></div></section>
  <section class="panel"><h2>負荷</h2><p>${e.load}</p><h2>コツ</h2><p>${e.tip}</p></section>`;
  const seg=$('#detail .seg'), show=i=>{const v=e.v[i];press(seg,String(i));$('.vbox').innerHTML=img(v.img,`${v.label}のときに効く場所`,'fig')+`<p class="effect">${v.effect}</p>`+keys(v.main,v.sub)};
  seg.onclick=ev=>{const b=ev.target.closest('button');if(b)show(+b.dataset.v)};
  $('.back').onclick=()=>fromList?history.back():(location.hash='');
  show(0);drawRec(e);
}

function drawRec(e,msg=''){
  const mine=readLog().filter(x=>x.id===e.id).sort((a,b)=>a.t-b.t), u=unit(e), box=$('#rec');
  const days=byDay(mine), today=days.length&&dayName(days[0][0])==='今日'?days[0][1]:[], past=days.filter(d=>d[1]!==today).slice(0,5);
  box.innerHTML=`<h2>記録</h2><label for="num">${side(e)?'片側の':''}${{回:'回数',秒:'秒数',周:'周数'}[u]}(1セット分)</label>
  <div class="step"><button data-d="-1" aria-label="1減らす">−</button><input id="num" type="number" inputmode="numeric" min="1" max="999" value="${mine.length?mine[mine.length-1].n:low(e)}"><button data-d="1" aria-label="1増やす">+</button></div>
  <button class="main" id="add">${today.length+1}セット目を記録する</button><p class="msg" role="status">${msg}</p>
  ${today.length?`<h3>今日</h3><ul class="sets">${today.map((x,i)=>`<li><span>${i+1}セット目</span><b>${x.n}${u}</b><button data-t="${x.t}" aria-label="${i+1}セット目を消す">消す</button></li>`).join('')}</ul>`:''}
  ${past.length?`<h3>これまで</h3><ul class="past">${past.map(([t,v])=>`<li><span>${dayName(t)}</span> ${sets(e,v)}</li>`).join('')}</ul>`:''}`;
  const num=$('#num');
  box.onclick=ev=>{
    const b=ev.target.closest('button');if(!b)return;
    if(b.dataset.d)num.value=Math.min(999,Math.max(1,(parseInt(num.value,10)||0)+ +b.dataset.d));
    else if(b.id==='add'){
      const n=Number(num.value);
      if(!Number.isInteger(n)||n<1||n>999){$('.msg').textContent='1〜999の数字を入れてください。';num.focus();return}
      const a=readLog(), t=Math.max(Date.now(),...a.map(x=>x.t+1));
      drawRec(e,writeLog([...a,{id:e.id,t,n}])?`${n}${u}を記録しました。`:'この端末では保存できませんでした。');$('#add').focus({preventScroll:true});
    }else if(removeSet(mine.find(x=>x.t===+b.dataset.t)))drawRec(e,'消しました。');
  };
}

// 筋トレの記録と、ストレッチ・体幹・滑舌の記録を、日付ごとに並べて見せる
const KINDS=[['all','すべて'],['kin','筋トレ'],['st','ストレッチ'],['co','体幹'],['ka','滑舌']];
let logKind='all';
function drawLog(){
  const all=[...readLog().map(x=>({...x,k:'kin'})),...Karada.readK()], days=byDay(all.filter(x=>logKind==='all'||x.k===logKind));
  const kin=v=>[...new Set(v.map(x=>x.id))].map(id=>{const e=SHUMOKU.find(y=>y.id===id), g=v.filter(x=>x.id===id);return `<li><a href="#${id}">${e.name}</a><span class="pills">${g.map(x=>`<button data-t="${x.t}" data-id="${id}" aria-label="${x.n}${unit(e)}を消す">${x.n}${unit(e)} ×</button>`).join('')}</span></li>`}).join('');
  const other=v=>v.map(x=>`<li><b>${x.n}</b><span class="meta">${KINDS.find(k=>k[0]===x.k)?.[1]||''}</span><span class="pills"><button data-kt="${x.t}" aria-label="${x.n}の記録を消す">${x.v} ×</button></span></li>`).join('');
  $('#log').innerHTML=`<h1 tabindex="-1">記録</h1><div class="chips" role="group" aria-label="種類">${KINDS.map(([v,t])=>`<button data-k="${v}" aria-pressed="${v===logKind}">${t}</button>`).join('')}</div><div class="gapt">${days.length?days.map(([t,v])=>`<section class="panel"><h2>${dayName(t)}</h2><ul class="day">${kin(v.filter(x=>x.k==='kin'))}${other(v.filter(x=>x.k!=='kin'))}</ul></section>`).join('')+'<p class="note">数字を押すと、その記録を消せます。記録はこの端末の中だけに残ります。</p>':'<section class="panel"><p>まだ記録がありません。トレーニングをすると、ここに日付ごとに並びます。</p></section>'}</div>`;
  $('#log').onclick=ev=>{
    const k=ev.target.closest('[data-k]');if(k){logKind=k.dataset.k;drawLog();return}
    const o=ev.target.closest('[data-kt]');if(o){if(confirm('この記録を消しますか?')&&Karada.delK(+o.dataset.kt))drawLog();return}
    const b=ev.target.closest('[data-t]');if(b&&removeSet(readLog().find(x=>x.t===+b.dataset.t&&x.id===b.dataset.id)))drawLog();
  };
}

function route(){
  // 練習中でないのに実行画面のURLを開いたら、最初の画面を出す
  if(location.hash==='#run'&&!Karada.active())history.replaceState(null,'','#');
  const h=location.hash.slice(1), log=h==='log', e=SHUMOKU.find(x=>x.id===h);
  const wasList=!$('#list').hidden, kara=Karada.route(h);
  $('#tabs').hidden=h==='run';
  document.querySelectorAll('#tabs a').forEach(a=>{const k=a.dataset.k, on=log?k==='log':kara?h.startsWith(k):k==='kin';on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  if(kara){$('#list').hidden=$('#detail').hidden=$('#log').hidden=true;return}
  $('#list').hidden=!!e||log;$('#detail').hidden=!e;$('#log').hidden=!log;
  document.title=log?'記録 | 自宅筋トレ':e?`${e.name} | 自宅筋トレ`:'自宅筋トレ';
  if(log){drawLog();scrollTo(0,0);fromList=true;if(wasList)$('#log h1').focus({preventScroll:true})}
  else if(e){drawDetail(e);scrollTo(0,0);if(wasList)$('#detail h1').focus({preventScroll:true})}
  else{fromList=false;drawList();scrollTo(0,listY)}
}

$('#lv').innerHTML=LVS.map(l=>`<button data-v="${l}"${l==='all'?'':` aria-label="強度${l}"`}>${lvName(l)}</button>`).join('');
$('#part').innerHTML=['all',...PARTS].map(p=>`<button data-v="${p}">${p==='all'?'すべて':p}</button>`).join('');
$('#lv').onclick=ev=>{const b=ev.target.closest('button');if(b)setLv(b.dataset.v)};
$('#part').onclick=ev=>{const b=ev.target.closest('button');if(b){state.part=b.dataset.v;drawList()}};
$('#items').onclick=ev=>{
  const go=ev.target.closest('[data-go]');if(go)return setLv(go.dataset.go);
  if(ev.target.closest('.card')){listY=scrollY;fromList=true}
};
if('scrollRestoration' in history)history.scrollRestoration='manual';
$('.tolog').onclick=()=>{listY=scrollY};
// route() は karada.js の最後で動かす

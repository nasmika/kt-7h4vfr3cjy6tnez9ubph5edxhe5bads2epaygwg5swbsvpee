'use strict';
// ストレッチ・体幹・滑舌の画面。筋トレの記録(kintore-log)には書き込まない
const Karada=(()=>{
const LOG='karada-log',SOKU='karada-soku',PREF='karada-pref';
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const list=k=>{const a=get(k,[]);return Array.isArray(a)?a.filter(x=>x&&Number.isFinite(x.t)):[]};
const readK=()=>list(LOG);
const addK=x=>{const a=readK();return put(LOG,[...a,{...x,t:Math.max(Date.now(),...a.map(y=>y.t+1))}])};
const delK=t=>put(LOG,readK().filter(x=>x.t!==t));
const pref=get(PREF,{})||{}, setPref=(k,v)=>{pref[k]=v;put(PREF,pref)};
const box=$('#karada'), run=$('#run');
const fmt=s=>{s=Math.round(s);const m=Math.floor(s/60),r=s%60;return m?`${m}分${r?r+'秒':''}`:`${r}秒`};
const about=st=>{const s=st.reduce((a,x)=>a+x.sec+(x.gap||0),0);return s<60?`${s}秒`:`約${Math.round(s/60)}分`};
// 同じ絵を2か所に出しても切り抜きが壊れないよう、id を毎回変える
let zuNo=0;
// 滑舌の絵(KOE_IMG にあるキー)は画像、それ以外は zu.js の SVG
const koma=([f,t],big)=>`<span class="koma"><img src="img_koe/${f}.webp" alt="" width="480" height="480" loading="lazy">${big?`<b>${t}</b>`:''}</span>`;
function zu(k,c='zu'){
  const a=KOE_IMG[k];
  if(a){
    const big=/\b(big|mid)\b/.test(c); // 小さい一覧では見出しを出さず、意味が伝わる最後の1枚だけ
    return `<span class="${c} ph${a.length>1?'':' one'}" aria-hidden="true">${big?a.map(x=>koma(x,1)).join('<i>→</i>'):koma(a[a.length-1],0)}</span>`;
  }
  return ZU[k]?`<span class="${c}" aria-hidden="true">${ZU[k].replace(/(id="|url\(#)(c\d+)/g,`$1z${++zuNo}$2`)}</span>`:'';
}
const card=(h,z,n,d,r='')=>`<a class="card${z?'':' noz'}" href="#${h}">${z?zu(z):''}<span><b>${n}</b><span class="meta">${d}</span>${r?`<span class="time">${r}</span>`:''}</span></a>`;
const seg=(id,a,on,label)=>`<div class="seg" data-seg="${id}" style="grid-template-columns:repeat(${a.length},1fr)" role="group" aria-label="${label}">${a.map(([v,t])=>`<button data-v="${v}" aria-pressed="${String(v)===String(on)}">${t}</button>`).join('')}</div>`;
const back=h=>`<a class="back" href="#${h}">‹ もどる</a>`;
const last=f=>readK().filter(f).sort((a,b)=>b.t-a.t)[0];

// ---- 手順を作る。gap は始まる前の用意(体幹では休み)の秒数
const sides=e=>e.lr?(e.lr===1?['右','左']:e.lr):[''];
const one=(dict,id,sec,gap=6)=>{const e=dict[id];return sides(e).map(s=>({id,z:id,n:e.n+(s?`(${s})`:''),c:e.c,sec:sec||e.s||30,gap}))};
const stSteps=l=>l.flatMap(id=>one(ST,id));
function kaiSteps(kind,dan){
  const k=KAI[kind],d=k.d[dan-1],r=[];
  d.l.forEach(([id,s,n=1])=>{for(let i=0;i<n;i++)r.push(...one(ST,id,s,8))});
  if(d.keep[1])sides(ST[k.goal]).forEach(s=>{
    const n=k.n==='左右に開く'?'左右開脚':'前後開脚', sfx=s?`(${s})`:'';
    for(let i=0;i<d.push;i++){
      r.push({id:k.goal,z:k.goal,n:`${n}${sfx} 床を押す`,c:'両足で床を軽く押す。力は半分くらい',sec:10,gap:i?0:10});
      r.push({id:k.goal,z:k.goal,n:`${n}${sfx} 力を抜く`,c:'息を長く吐いて、少しだけ深く',sec:20,gap:0});
    }
    for(let i=0;i<d.keep[1];i++)r.push({id:k.goal,z:k.goal,n:`${n}${sfx} 止まる`,c:'息を止めない。痛みが出たら手で上げる',sec:d.keep[0],gap:i?10:0});
  });
  return r;
}
function coSteps(lv){
  const ids=Object.keys(CO).filter(i=>CO[i].lv===lv);
  return [1,2].flatMap(r=>ids.map((id,i)=>{const e=CO[id];return{id,z:id,n:e.n+(e.lr?(r===1?'(右)':'(左)'):''),c:e.c,sec:30,gap:r===1&&!i?6:15,rest:!(r===1&&!i),lap:r,hold:1}}));
}
// よみの長さ。小さい「ゃゅょ」は前の字と合わせて1つ
const mora=y=>[...y].filter(c=>!'ゃゅょぁぃぅぇぉ'.includes(c)).length;
const DANS=['あかさたなはまやらわがざだばぱゃぁ','いきしちにひみりぎじぢびぴぃ','うくすつぬふむゆるぐずづぶぷゅぅ','えけせてねへめれげぜでべぺぇ','おこそとのほもよろをごぞどぼぽょぉ'];
const boin=y=>{let o='';for(const c of y){const i=DANS.findIndex(d=>d.includes(c));if(i<0){o+=c;continue}if('ゃゅょぁぃぅぇぉ'.includes(c))o=o.slice(0,-1);o+='あいうえお'[i]}return o};
const SP=[['4','ゆっくり'],['6','会話'],['8','速い']];
const G=4;
const shitaSteps=l=>l.flatMap(id=>one(SHITA,id,0,G));
const loops=(t,sp,n)=>Math.ceil((t.reduce((a,[,y])=>a+mora(y),0)/sp+1)*n);
const boinSteps=i=>{const b=BOIN[i],v=b.t.map(([,y])=>[boin(y),y]);return[
  {n:'母音だけで読む',c:'口の形だけを大きく変える',say:v,sp:3,sec:loops(b.t,3,3),gap:G},
  {n:'普通に読む',c:'同じ口の大きさのまま、最後の音まで言う',say:b.t,sp:5,sec:loops(b.t,5,3),gap:G}]};
const gyoSteps=k=>{const g=GYO[k];return[
  {n:`${g.n}の音`,c:g.c,z:g.z,say:g.a,sp:2.5,sec:25,gap:G},
  {n:`${g.n}の文`,c:'1音ずつ、つぶさずに言う',z:g.z,say:g.b,sp:4,sec:25,gap:G}]};
const kugiriStep=i=>({n:`区切って読む(${KUGIRI[i].n})`,c:'1行読むごとに、息を吸ってから次へ',lines:KUGIRI[i].t,sec:40,gap:G,meter:1});
const koeSteps=()=>[
  {n:'おなかで吐く',c:'「スー」と細く長く。おなかをへこませる',z:'hara',sec:15,gap:G},
  {n:'普段の声',c:'いつもの大きさで読む。これを基準にする',say:BOIN[0].t,sp:5,sec:8,gap:G,meter:1,base:1},
  ...[1,2,3].map(i=>({n:`大きく「あー」 ${i}/3`,c:'のどに力を入れず、おなかから遠くへ',z:'kuchi_あ',sec:10,gap:G,meter:1})),
  {n:'大きな声で読む',c:'3メートル先の人に届ける',say:BOIN[2].t,sp:4,sec:20,gap:G,meter:1}];
const hanasuStep=(sec=30)=>({n:'話す練習',c:'話し出す前に息を吸う。一文は短く',talk:HANASHI[Math.floor(Math.random()*HANASHI.length)],sec,gap:8,meter:1,rec:1,ask:'count'});
const hayaStep=(i,sp)=>({n:'早口言葉',c:'つまったら、ゆっくりにもどす',say:HAYA[i].t,sp:+sp,sec:loops(HAYA[i].t,+sp,3),gap:G,ask:'rate',haya:i});
const dayNo=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const todayGyo=()=>GYO[pref.gyo]?pref.gyo:Object.keys(GYO)[dayNo()%6];
const kaDaily=()=>{const n=dayNo();return[
  ...shitaSteps(['oshi','pon','tsuki','sayu']),...koeSteps(),...gyoSteps(todayGyo()),
  ...boinSteps(n%BOIN.length),kugiriStep(n%KUGIRI.length),hayaStep(n%HAYA.length,4),hanasuStep(45)]};
const kaQuick=()=>[...shitaSteps(['mawasu','pon']),{n:'大きく「あー」',c:'おなかから遠くへ',z:'kuchi_あ',sec:10,gap:G,meter:1},...boinSteps(0)];

// ---- 画面
let stPart='すべて',kaiKind='yoko',danPick={},msg='';
const degs=k=>list(SOKU).filter(x=>x.k===k).sort((a,b)=>b.t-a.t);
const danOf=k=>{if(danPick[k])return danPick[k];const d=degs(k)[0];return d?DAN.findIndex(x=>d.deg<x.to||x.to===180)+1:1};
const V={
 st(){
  const parts=['すべて',...new Set(Object.values(ST).map(e=>e.p))];
  const d=degs('yoko')[0],m=degs('mae')[0];
  return `<h1>ストレッチ</h1><h2>体を柔らかくする</h2>${card('st-180','yoko180','180度開脚をめざす',d||m?[d&&`左右 ${d.deg}度`,m&&`前後 ${m.deg}度`].filter(Boolean).join(' / '):'4段階で少しずつ開く','週3〜4日')}
  <h2>コース</h2>${ST_COURSE.map(c=>card('st-c-'+c.id,c.z,c.n,c.d,about(stSteps(c.l)))).join('')}
  <h2>1つだけやる</h2><div class="chips" data-seg="part">${parts.map(p=>`<button data-v="${p}" aria-pressed="${p===stPart}">${p}</button>`).join('')}</div><div class="gapt">${Object.entries(ST).filter(([,e])=>stPart==='すべて'||e.p===stPart).map(([i,e])=>card('st-'+i,i,e.n,`${e.w}・${e.lr?'左右':''}${e.s}秒`)).join('')}</div>${sound()}`},
 course(c){const s=stSteps(c.l);return `${back('st')}<h1>${c.n}</h1><section class="panel"><p>${c.id==='mae'?'止まらず、ゆっくり動かし続けます。伸ばして止めるストレッチは、運動の後にします。':'痛気持ちいい手前で止め、息を止めずに伸ばします。反動はつけません。'}</p><button class="main" data-go="course:${c.id}">はじめる(${about(s)})</button></section>${c.l.map(i=>card('st-'+i,i,ST[i].n,`${ST[i].w}・${ST[i].lr?'左右':''}${ST[i].s}秒`)).join('')}`},
 item(id,k){const e=k==='co'?CO[id]:ST[id];return `${back(k)}<h1>${e.n}</h1><section class="panel">${zu(id,'zu big')}<dl class="facts"><dt>${k==='co'?'効く場所':'伸びる場所'}</dt><dd>${e.w}</dd><dt>時間</dt><dd>${e.lr?'左右 ':''}${e.s||30}秒</dd></dl><button class="main" data-go="item:${k}:${id}">はじめる</button></section><section class="panel"><h2>やり方</h2><ol>${e.how.map(x=>`<li>${x}</li>`).join('')}</ol><h2>こつ</h2><p>${e.c}</p>${e.easy?`<h2>きついとき</h2><p>${e.easy}</p>`:''}${e.no?`<h2>終える合図</h2><p>${e.no}</p>`:''}</section>`},
 kai(){
  const k=KAI[kaiKind],dan=danOf(kaiKind),s=kaiSteps(kaiKind,dan),h=degs(kaiKind),d=h[0],prev=last(x=>x.id&&x.id.startsWith('kai-'));
  const uniq=[...new Set(s.map(x=>x.id))];
  return `${back('st')}<h1>180度開脚をめざす</h1>${seg('kind',[['yoko','左右に開く'],['mae','前後に開く']],kaiKind,'開く向き')}
  <section class="panel gapt">${zu(k.z,'zu big')}<p class="deg">${d?`${d.deg}度<small> あと${180-d.deg}度</small>`:'まだ測っていません'}</p><div class="bar"><i style="width:${d?d.deg/1.8:0}%"></i></div>
  <h3>段階${d&&!danPick[kaiKind]?'(測った角度から選んでいます)':''}</h3>${seg('dan',[[1,'1'],[2,'2'],[3,'3'],[4,'4']],dan,'段階')}<p class="hint">1は100度まで、2は130度まで、3は160度まで、4は180度までの人向けです。</p>
  <button class="main" data-go="kai:${kaiKind}:${dan}">はじめる(${about(s)})</button>${prev?`<p class="hint">前回は${dayName(prev.t)}の「${prev.n}」です。左右と前後を交互に行います。</p>`:''}</section>
  <section class="panel"><h2>角度を測る</h2><p>足を開いて、右のかかとから左のかかとまでの長さを測ります。2週間に1回で十分です。</p>
  <div class="two"><label>股下(cm)<input id="leg" type="number" inputmode="decimal" min="40" max="120" step="0.5" value="${pref.leg||''}"></label><label>かかとの間(cm)<input id="heel" type="number" inputmode="decimal" min="10" max="240" step="0.5"></label></div>
  <button class="main" data-act="soku">角度を記録する</button><p class="msg" role="status">${msg}</p>
  ${h.length?`<ul class="sets">${h.slice(0,8).map(x=>`<li><span>${dayName(x.t)}</span><b>${x.deg}度</b><button data-del="${x.t}">消す</button></li>`).join('')}</ul>`:''}<p class="hint">2つの長さから計算した目安の角度です。</p></section>
  <section class="panel"><h2>進め方</h2><ul class="dots"><li>週に3〜4日、左右の日と前後の日を交互に行います。</li><li>体が温まっている、運動の後や風呂上がりが向いています。</li><li>開く深さは、痛気持ちいい手前までにします。角度は無理に追いません。</li><li>180度までは、早い人でも数か月、長いと年単位かかります。骨の形で、左右の180度が難しい人もいます。</li><li>足のつけ根の奥やひざに、つまる感じや鋭い痛みが出たら、その日は終えます。</li></ul></section>
  <h2>この段階の種目</h2>${uniq.map(i=>card('st-'+i,i,ST[i].n,ST[i].w)).join('')}`},
 co(){const lv=[1,2,3].includes(pref.colv)?pref.colv:1,ids=Object.keys(CO).filter(i=>CO[i].lv===lv),l=last(x=>x.id==='co-'+lv);
  return `<h1>体幹</h1><h2>強度</h2>${seg('colv',[[1,'1'],[2,'2'],[3,'3']],lv,'強度')}<div class="gapt">${ids.map(i=>card('co-'+i,i,CO[i].n,CO[i].w)).join('')}</div><section class="panel"><p><b>30秒動く、15秒休む</b><br>3種目を2周します。形がくずれたら途中で終えます。</p><button class="main" data-go="co:${lv}">3種目を続けてやる(${about(coSteps(lv))})</button>${l?`<p class="hint">前回 ${dayName(l.t)} ${l.v}</p>`:''}</section>${sound()}`},
 ka(){const g=todayGyo(),t=kaDaily(),cnt=readK().filter(x=>x.id==='hanasu').sort((a,b)=>b.t-a.t);
  return `<h1>滑舌</h1><section class="panel"><h2>毎日の練習</h2><p>舌の筋トレ → 声 → ${GYO[g].n} → 噛まない練習 → 話す</p><button class="main" data-go="daily">はじめる(${about(t)})</button><button class="subbtn" data-go="quick">人と話す前に(${about(kaQuick())})</button></section>
  ${mic()}
  ${cnt.length?`<section class="panel"><h2>話して噛んだ回数</h2><p>1分あたりの回数です。左が新しい記録です。</p><p class="cnt">${cnt.slice(0,7).map(x=>`<span><b>${x.r}</b>${new Date(x.t).getMonth()+1}/${new Date(x.t).getDate()}</span>`).join('')}</p></section>`:''}
  <h2>1つだけやる</h2>${card('ka-shita','oshi','舌の筋トレ','舌を強く、速く動かす','6種目')}${card('ka-koe','hara','大きな声','おなかから声を出す','6つの練習')}${card('ka-gyo',GYO[g].z,'苦手な行','ら・た・さ・な・か・は行')}${card('ka-boin','kuchi_お','噛まない練習','母音読みと、区切り読み')}${card('ka-hanasu','kuchi_え','話す練習','自由に話して、噛んだ回数を数える')}${card('ka-haya','kuchi_い','早口言葉','9本、3段階の速さ')}${card('ka-rokuon','kuchi_う','録音して聞く','前の自分と聞き比べる')}
  <section class="panel gapt"><h2>人と話すときのこつ</h2><ul class="dots"><li>話し出す前に、息を1回吸う。</li><li>一文を短くして、「。」で止まる。</li><li>文の最後の音まで声に出す。</li><li>噛んだら急いで言い直さず、その言葉の頭からゆっくり言う。</li></ul></section><p class="note">毎日続けても話しにくさが変わらないときは、舌の裏のすじが短いなど、練習だけでは変わりにくい原因もあります。耳鼻咽喉科や、言葉の専門職(言語聴覚士)に見てもらえます。</p>`},
 shita(){const s=shitaSteps(Object.keys(SHITA));return `${back('ka')}<h1>舌の筋トレ</h1><section class="panel"><p>舌を強くして、大きく速く動かせるようにします。あごが痛いときは休みます。</p><button class="main" data-go="shita">6種目を続けてやる(${about(s)})</button></section>${Object.entries(SHITA).map(([i,e])=>`<section class="panel">${zu(i,'zu big')}<h2 class="t0">${e.n}</h2><ol>${e.how.map(x=>`<li>${x}</li>`).join('')}</ol><button class="subbtn" data-go="shita1:${i}">これだけやる</button></section>`).join('')}`},
 koe(){const s=koeSteps();return `${back('ka')}<h1>大きな声</h1><section class="panel">${zu('hara','zu big')}<p>最初に普段の声を測ります。次に、それより大きい声を、おなかから出します。</p><button class="main" data-go="koe">はじめる(${about(s)})</button></section>${mic()}<section class="panel"><h2>やり方</h2><ol>${s.map(x=>`<li><b>${x.n}</b><br>${x.c}</li>`).join('')}</ol><p class="hint">のどが痛い、声がかれるときは、力の入れすぎです。その日は休みます。</p></section>`},
 gyo(){return `${back('ka')}<h1>苦手な行</h1><section class="panel"><h2 class="t0">毎日の練習で使う行</h2><div class="chips" data-seg="gyo">${[['','日替わり'],...Object.entries(GYO).map(([k,g])=>[k,g.n])].map(([v,t])=>`<button data-v="${v}" aria-pressed="${(pref.gyo||'')===v}">${t}</button>`).join('')}</div></section>${Object.entries(GYO).map(([k,g])=>`<section class="panel">${zu(g.z,'zu big')}<h2 class="t0">${g.n}</h2><p>${g.c}</p><p class="yomi">${g.a.map(x=>x[0]).join('')}<br>${g.b.map(x=>x[0]).join('')}</p><button class="subbtn" data-go="gyo:${k}">練習する</button></section>`).join('')}`},
 boin(){return `${back('ka')}<h1>噛まない練習</h1><section class="panel"><h2 class="t0">母音読み</h2><p>「あいうえお」だけで読むと、口の形がはっきりします。その後、普通に読みます。</p></section>${BOIN.map((b,i)=>`<section class="panel"><p class="yomi">${b.n}<small>${b.t.map(x=>boin(x[1])).join(' ')}</small></p><button class="subbtn" data-go="boin:${i}">練習する</button></section>`).join('')}<section class="panel"><h2 class="t0">区切り読み</h2><p>短く区切り、そのたびに息を吸います。一気に話して噛むくせを減らします。</p></section>${KUGIRI.map((b,i)=>`<section class="panel"><p class="yomi sm">${b.t.join('<br>')}</p><button class="subbtn" data-go="kugiri:${i}">練習する</button></section>`).join('')}`},
 hanasu(){return `${back('ka')}<h1>話す練習</h1><section class="panel"><p>お題が1つ出ます。30秒、だれかに話すつもりで声に出します。終わったら、噛んだ回数を選びます。</p><button class="main" data-go="hanasu:30">30秒話す</button><button class="subbtn" data-go="hanasu:60">1分話す</button></section>${mic()}<p class="note">マイクを使うと、話した声を録音して、すぐ聞き直せます。</p>`},
 haya(){const sp=pref.sp||'4';return `${back('ka')}<h1>早口言葉</h1>${seg('sp',SP,sp,'速さ')}<p class="note t8">ゆっくりで3回つまらずに言えたら、速さを上げます。</p>${HAYA.map((h,i)=>{const l=last(x=>x.id==='haya-'+i&&x.sp===sp);return `<section class="panel"><p class="yomi">${h.n}<small>${h.t.map(x=>x[1]).join(' ')}</small></p><p class="hint">難しさ${h.lv}${l?` / 前回 ${l.r}`:''}</p><button class="subbtn" data-go="haya:${i}:${sp}">3回言う</button></section>`}).join('')}`},
 rokuon(){return `${back('ka')}<h1>録音して聞く</h1><section class="panel"><p class="yomi">生麦、生米、生卵。<br>隣の客はよく柿食う客だ。</p><p class="hint">いつも同じ文を録ると、変化が分かります。</p><button class="main" data-act="rec">録音する</button><p class="msg" role="status">${msg}</p></section><section class="panel"><h2 class="t0">聞き比べる</h2><div id="recs"><p>読み込んでいます。</p></div></section><p class="note">録音はこの端末の中だけに残ります。</p>`},
};
const sound=()=>`<label class="sw"><input type="checkbox" data-pref="oto"${pref.oto?' checked':''}> 切り替わるときに音を鳴らす</label>`;
const mic=()=>`<label class="sw"><input type="checkbox" data-pref="mic"${pref.mic?' checked':''}> マイクを使う(声の大きさの表示と録音)</label>`;
const PAGES={shita:1,koe:1,gyo:1,boin:1,hanasu:1,haya:1,rokuon:1};
let cur='';
function view(h){
  const [k,a,b]=h.split('-');
  if(h==='st'||h==='co'||h==='ka')return V[h]();
  if(h==='st-180')return V.kai();
  if(k==='st'&&a==='c'){const c=ST_COURSE.find(x=>x.id===b);return c&&V.course(c)}
  if(k==='st'&&ST[a])return V.item(a,'st');
  if(k==='co'&&CO[a])return V.item(a,'co');
  if(k==='ka'&&PAGES[a])return V[a]();
}
const pos={};
function draw(keep){const y=scrollY;box.innerHTML=view(cur);if(cur==='ka-rokuon')drawRecs();if(keep)scrollTo(0,y);msg=''}
function route(h){
  if(h!=='run'&&S)stop(true);
  if(h!=='ka-rokuon')recStop();
  if(!box.hidden&&cur)pos[cur]=lastY;
  if(h==='run'){box.hidden=true;run.hidden=false;return true}
  done=false;run.hidden=true;
  const ok=/^(st|co|ka)(-|$)/.test(h)&&view(h);box.hidden=!ok;if(!ok)return false;
  cur=h;draw();scrollTo(0,/^(st|co|ka)$/.test(h)?pos[h]||0:0);
  document.title=`${box.querySelector('h1').textContent} | 自宅筋トレ`;return true;
}
let lastY=0;addEventListener('scroll',()=>{if(!box.hidden)lastY=scrollY},{passive:true});

box.onchange=ev=>{const p=ev.target.dataset.pref;if(p)setPref(p,ev.target.checked)};
box.onclick=ev=>{
  const b=ev.target.closest('button');if(!b)return;
  const sg=b.closest('[data-seg]');
  if(sg){const v=b.dataset.v,s=sg.dataset.seg;
    if(s==='part')stPart=v;else if(s==='kind')kaiKind=v;else if(s==='dan')danPick[kaiKind]=+v;else if(s==='colv')setPref('colv',+v);else setPref(s,v);
    draw(true);box.querySelector(`[data-seg="${s}"] [aria-pressed=true]`)?.focus({preventScroll:true});return}
  if(b.dataset.go)return go(b.dataset.go);
  if(b.dataset.del&&confirm('この測定を消しますか?')){put(SOKU,list(SOKU).filter(x=>x.t!==+b.dataset.del));return draw(true)}
  if(b.dataset.act==='soku'){
    const L=Number($('#leg').value),d=Number($('#heel').value);
    if(!(L>=40&&L<=120)||!(d>=10&&d<=240)){box.querySelector('.msg').textContent='股下は40〜120、かかとの間は10〜240の数字を入れてください。';return}
    if(d>2*L*1.1){box.querySelector('.msg').textContent='かかとの間が、股下の2倍より長くなっています。測り直してください。';return}
    setPref('leg',L);const deg=Math.round(2*Math.asin(Math.min(1,d/(2*L)))*180/Math.PI);
    const ok=put(SOKU,[...list(SOKU),{k:kaiKind,t:Date.now(),deg,d,L}]);delete danPick[kaiKind];msg=ok?`${deg}度を記録しました。`:'この端末では保存できませんでした。';return draw(true)}
  if(b.dataset.act==='rec')recToggle(b);
};
function go(c){
  const [k,a,b]=c.split(':');
  const J={course:()=>{const x=ST_COURSE.find(y=>y.id===a);return['st','c-'+a,x.n,stSteps(x.l)]},
   item:()=>{const e=a==='co'?CO[b]:ST[b];return[a,b,e.n,one(a==='co'?CO:ST,b)]},
   kai:()=>['st',`kai-${a}`,`開脚・${KAI[a].n}(段階${b})`,kaiSteps(a,+b)],
   co:()=>['co','co-'+a,`強度${a}の3種目`,coSteps(+a)],
   daily:()=>['ka','daily','毎日の練習',kaDaily()],quick:()=>['ka','quick','話す前の練習',kaQuick()],
   shita:()=>['ka','shita','舌の筋トレ',shitaSteps(Object.keys(SHITA))],shita1:()=>['ka','shita-'+a,SHITA[a].n,shitaSteps([a])],
   koe:()=>['ka','koe','大きな声',koeSteps()],gyo:()=>['ka','gyo-'+a,GYO[a].n,gyoSteps(a)],
   boin:()=>['ka','boin-'+a,`母音読み「${BOIN[a].n}」`,boinSteps(a)],kugiri:()=>['ka','kugiri-'+a,'区切り読み',[kugiriStep(a)]],
   hanasu:()=>['ka','talk','話す練習',[hanasuStep(+a)]],haya:()=>['ka','hayaset',HAYA[a]?.n,[hayaStep(a,b)]]};
  const [kk,id,n,steps]=J[k]();start(kk,id,n,steps);
}

// ---- マイク。声の大きさは端末の中だけで計算する
let M=null;
async function micOn(){
  if(M)return true;
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    const ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();
    const an=ac.createAnalyser();an.fftSize=2048;ac.createMediaStreamSource(st).connect(an);
    M={st,ac,an,buf:new Float32Array(2048),lv:-70,base:null,sum:0,cnt:0};return true;
  }catch{return false}
}
function micOff(){if(!M)return;M.st.getTracks().forEach(t=>t.stop());M.ac.close?.();M=null}
function level(){M.an.getFloatTimeDomainData(M.buf);let s=0;for(const v of M.buf)s+=v*v;const db=Math.max(-70,10*Math.log10(s/M.buf.length+1e-9));M.lv+=(db-M.lv)*(db>M.lv?.6:.15);return M.lv}
const mimes=['audio/mp4','audio/webm;codecs=opus','audio/webm'];
function recorder(onEnd){
  const type=mimes.find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));if(!window.MediaRecorder||!M)return null;
  const c=[],t0=Date.now(),r=new MediaRecorder(M.st,type?{mimeType:type}:{});r.ondataavailable=e=>e.data.size&&c.push(e.data);
  r.onstop=()=>onEnd(new Blob(c,{type:r.mimeType||type}),Math.round((Date.now()-t0)/1000));r.start();return r;
}
// 録音は IndexedDB に置く
const db=()=>new Promise((ok,ng)=>{const r=indexedDB.open('karada',1);r.onupgradeneeded=()=>r.result.createObjectStore('rec',{keyPath:'t'});r.onsuccess=()=>ok(r.result);r.onerror=()=>ng(r.error)});
async function store(mode,f){const d=await db();try{return await new Promise((ok,ng)=>{const tx=d.transaction('rec',mode),r=f(tx.objectStore('rec'));tx.oncomplete=()=>ok(r&&r.result);tx.onerror=tx.onabort=()=>ng(tx.error)})}finally{d.close()}}
let urls=[];
async function drawRecs(){
  let a=null;try{a=await store('readonly',s=>s.getAll())}catch{}
  const el=$('#recs');if(!el)return;urls.forEach(u=>URL.revokeObjectURL(u));urls=[];
  if(!a){el.innerHTML='<p>この端末では録音を保存できません。</p>';return}
  el.innerHTML=a.length?`<ul class="recs">${a.sort((x,y)=>y.t-x.t).map(x=>{const u=URL.createObjectURL(x.blob);urls.push(u);return `<li><span>${dayName(x.t)}・${x.n}・${x.s}秒</span><audio controls preload="none" src="${u}"></audio><button data-rdel="${x.t}">消す</button></li>`}).join('')}</ul>`:'<p>まだ録音がありません。</p>';
  el.onclick=async ev=>{const b=ev.target.closest('[data-rdel]');if(b&&confirm('この録音を消しますか?')){await store('readwrite',s=>s.delete(+b.dataset.rdel));drawRecs()}};
}
let R=null;
function recStop(){if(R){const r=R;R=null;if(r.state!=='inactive')r.stop()}}
async function recToggle(b){
  if(R){recStop();return}
  b.disabled=true;const ok=await micOn();b.disabled=false;
  if(cur!=='ka-rokuon'||box.hidden){if(!S)micOff();return}
  if(!ok){box.querySelector('.msg').textContent='マイクを使えませんでした。ブラウザの設定で、マイクを許可してください。';return}
  R=recorder(async(blob,s)=>{R=null;if(!S)micOff();try{await store('readwrite',o=>o.put({t:Date.now(),n:'同じ文',s,blob}));msg='録音しました。'}catch{msg='この端末では保存できませんでした。'}if(cur==='ka-rokuon'&&!box.hidden)draw(true)});
  if(!R){micOff();box.querySelector('.msg').textContent='このブラウザでは録音できません。';return}
  b.textContent='止める';b.classList.add('on');box.querySelector('.msg').textContent='録音しています。';
}

// ---- 実行中の画面
let S=null,done=false,timer=0,lock=null,beepAc=null;
function beep(hi){if(!pref.oto||!beepAc)return;const o=beepAc.createOscillator(),g=beepAc.createGain();o.frequency.value=hi?880:560;g.gain.setValueAtTime(.15,beepAc.currentTime);g.gain.exponentialRampToValueAtTime(.001,beepAc.currentTime+.25);o.connect(g).connect(beepAc.destination);o.start();o.stop(beepAc.currentTime+.26)}
const keepOn=async()=>{try{const l=await navigator.wakeLock?.request('screen');if(S)lock=l;else l?.release()}catch{}};
document.addEventListener('visibilitychange',()=>{if(S&&document.visibilityState==='visible')keepOn()});
let starting=false;
async function start(k,id,n,steps){
  if(starting)return;starting=true;recStop();
  if(pref.oto){beepAc=beepAc||new(window.AudioContext||window.webkitAudioContext)();beepAc.resume?.()}
  let note='';if(k==='ka'&&pref.mic&&steps.some(s=>s.meter||s.rec)&&!await micOn())note='マイクを使えないので、声の大きさの表示と録音なしで進めます。';
  starting=false;
  S={k,id,n,steps,i:0,from:cur,held:[],note,total:steps.reduce((a,s)=>a+s.sec,0)};done=false;keepOn();
  location.hash='run';phase('gap');scrollTo(0,0);clearInterval(timer);timer=setInterval(tick,100);
}
const now=()=>performance.now();
function phase(p,extra=0){
  const s=S.steps[S.i];S.p=p;S.paused=false;
  if(p==='gap'&&!s.gap)return phase('go');
  S.len=(p==='gap'?s.gap:s.sec)*1000+extra;S.end=now()+S.len;
  if(p==='go'){beep(true);if(s.base&&M){M.sum=0;M.cnt=0}if(s.rec&&M)S.rec=recorder((blob,sec)=>{if(!S)return;S.blob=blob;S.bsec=sec;if(S.p==='ask')drawRun()})}
  else beep(false);
  drawRun();
}
const left=()=>S.paused?S.left:Math.max(0,S.end-now());
const spent=()=>S.p==='go'?(S.len-left())/1000:0;
function sayHtml(s){return s.talk?`<p class="sub">お題</p><p class="say">${s.talk}</p>`:s.lines?`<p class="say sm">${s.lines.map(x=>`<span>${x}</span>`).join('<br>')}</p>`:s.say?`<p class="say${s.say.length>6?' wide':''}">${s.say.map(([t,y])=>`<span data-m="${mora(y)}">${t}</span>`).join('')}</p>`:''}
function drawRun(){
  const s=S.steps[S.i],gap=S.p==='gap',nx=S.steps[S.i+1],doneSec=S.steps.slice(0,S.i).reduce((a,x)=>a+x.sec,0);S.base0=doneSec;
  if(S.p==='ask'){
    const cnt=s.ask==='count';
    run.innerHTML=`<button class="back" data-r="quit">× やめる</button><h1 class="ctr">${cnt?'何回噛みましたか':'言えましたか'}</h1>${cnt&&S.blob?`<section class="panel"><p>聞き直して数えられます。</p><audio controls src="${S.url=S.url||URL.createObjectURL(S.blob)}"></audio><button class="subbtn" data-r="save">${S.saved?'残しました':'この録音を残す'}</button></section>`:''}<div class="${cnt?'nums':'seg three'}">${(cnt?['0','1','2','3','4','5','6','7','8','9','10以上']:['つまった','あと少し','言えた']).map(x=>`<button data-r="ans" data-v="${x}">${x}</button>`).join('')}</div>`;return}
  run.innerHTML=`<button class="back" data-r="quit">× やめる</button><p class="sub ctr">${S.n} ${s.lap?`${s.lap}周目 `:''}${S.i+1}/${S.steps.length}</p><div class="bar"><i id="pb"></i></div>${S.note?`<p class="hint">${S.note}</p>`:''}
  ${gap?`<p class="ready">${s.rest?'休む':'用意'}</p>`:''}
  <section class="panel${gap?' dim':''}">${s.z?zu(s.z,s.say?'zu mid':'zu big'):''}${sayHtml(s)}</section>
  <h1 class="ctr">${gap?'次は ':''}${s.n}</h1><p class="ctr c">${s.c}</p>
  ${s.meter&&M&&!gap?`<div class="vol"><i id="vb"></i><u id="vt"></u></div><p class="ctr sub" id="vm"></p>`:''}
  <p class="num" id="num" aria-hidden="true"></p>${!gap&&nx?`<p class="sub ctr">次は ${nx.n}</p>`:''}
  <button class="main" data-r="pause">一時停止</button>${gap&&s.rest?'<button class="subbtn" data-r="more">休みを15秒のばす</button>':''}${!gap&&s.hold?'<button class="subbtn" data-r="fall">形がくずれたので終える</button>':`<div class="pair"><button class="subbtn" data-r="prev">前へ</button><button class="subbtn" data-r="next">${gap?'すぐ始める':'次へ'}</button></div>`}`;
  tick();
}
function tick(){
  if(!S||S.p==='ask')return;const s=S.steps[S.i],l=left();
  const nu=$('#num');if(nu)nu.textContent=Math.ceil(l/1000);
  const pb=$('#pb');if(pb)pb.style.width=`${(S.base0+spent())/S.total*100}%`;
  if(S.paused)return;
  if(S.p==='go'&&s.say){
    const el=[...run.querySelectorAll('.say span')],tot=el.reduce((a,x)=>a+ +x.dataset.m,0),lap=tot/s.sp+1;let t=(spent()%lap)*s.sp;
    let hit=-1,a=0;el.forEach((x,i)=>{if(hit<0&&t<a+ +x.dataset.m)hit=i;a+=+x.dataset.m});el.forEach((x,i)=>{x.className=i===hit?'on':hit>=0&&i<hit?'':'yet'});
  }
  if(S.p==='go'&&s.meter&&M){
    const v=level(),base=M.base??-38,want=base+6,p=x=>Math.max(0,Math.min(100,(x+60)/55*100));
    if(s.base){if(v>-50){M.sum+=v;M.cnt++}}
    $('#vb').style.width=p(v)+'%';$('#vt').style.left=p(s.base?base:want)+'%';$('#vt').hidden=!!s.base;$('#vb').className=!s.base&&v>=want?'ok':'';
    $('#vm').textContent=s.base?'普段の声を測っています':v>=want?'その大きさです':'線をこえる大きさで';
  }
  if(l<=0)next(false);
}
function next(skip){
  const s=S.steps[S.i];
  if(S.p==='gap')return phase('go');
  S.held.push({id:s.id,n:s.n,s:Math.round(spent())});
  if(s.base&&M&&M.cnt>5)M.base=Math.min(-17,M.sum/M.cnt);
  if(S.rec){const r=S.rec;S.rec=null;if(r.state!=='inactive')r.stop()}
  if(s.ask&&!(skip&&spent()<5)){S.asec=spent();S.p='ask';beep(false);return drawRun()}
  adv();
}
function adv(){if(S.url){URL.revokeObjectURL(S.url)}S.url=S.blob=null;S.saved=false;if(++S.i<S.steps.length){phase('gap');scrollTo(0,0)}else finish()}
function save(part){
  const sec=S.held.reduce((a,x)=>a+x.s,0)+(part&&S.p==='go'?spent():0);if(sec<5)return true;
  const c=S.id.startsWith('co-')?S.held.map(x=>x.s).join('、')+'秒':fmt(sec);
  if(S.id==='talk'||S.id==='hayaset')return true; // 答えたときに記録している
  return addK({k:S.k,id:S.id,n:S.n,v:(part?'途中まで ':'')+c});
}
function finish(){
  const ok=save(false),all=S.id.startsWith('co-')&&S.held.length===6&&S.held.every(x=>x.s>=30),lv=+S.id.slice(3),x=S;end();done=true;
  run.innerHTML=`<h1 class="ctr fin">おわり</h1><section class="panel"><p class="ctr"><b>${x.n}</b><br>${fmt(x.held.reduce((a,h)=>a+h.s,0))}</p>${x.res?`<p class="ctr">${x.res}</p>`:''}${ok?'':'<p class="ctr">この端末では記録を保存できませんでした。</p>'}${all&&lv<3?`<p class="ctr">6回とも30秒続きました。次は強度${lv+1}を試せます。</p>`:''}</section><a class="main" href="#${x.from}">もどる</a><a class="subbtn" href="#log">記録を見る</a>`;
  scrollTo(0,0);
}
function end(){clearInterval(timer);if(S?.url)URL.revokeObjectURL(S.url);if(S?.rec&&S.rec.state!=='inactive')S.rec.stop();S=null;micOff();lock?.release?.();lock=null}
function stop(part){if(part)save(true);end()}
run.onclick=async ev=>{
  const b=ev.target.closest('[data-r]');if(!b||!S)return;const r=b.dataset.r,s=S.steps[S.i];
  if(r==='quit'){location.hash=S.from}
  else if(r==='pause'){
    if(S.paused){S.end=now()+S.left;S.paused=false;if(S.rec?.state==='paused')S.rec.resume()}else{S.left=left();S.paused=true;if(S.rec?.state==='recording')S.rec.pause()}
    b.textContent=S.paused?'再開する':'一時停止'}
  else if(r==='more'){if(S.paused)S.left+=15000;else S.end+=15000;tick()}
  else if(r==='next'||r==='fall')next(true);
  else if(r==='prev'){
    if(S.rec){const q=S.rec;S.rec=null;q.onstop=null;q.stop()}
    if((S.p==='gap'||spent()<3)&&S.i>0){S.i--;S.held.pop()}phase('gap')}
  else if(r==='save'){if(S.saved)return;S.saved=true;const x={t:Date.now(),n:'話す練習',s:S.bsec,blob:S.blob};try{await store('readwrite',o=>o.put(x));b.textContent='残しました'}catch{b.textContent='保存できませんでした'}}
  else if(r==='ans'){
    const v=b.dataset.v;
    if(s.ask==='count'){const n=parseInt(v,10),per=Math.round(n/S.asec*600)/10;S.res=`噛んだ回数 ${v}回(1分あたり${per}回)`;addK({k:'ka',id:'hanasu',n:'話す練習',v:`噛んだ ${v}回 / ${Math.round(S.asec)}秒`,r:per})}
    else{S.res=v;addK({k:'ka',id:'haya-'+s.haya,n:HAYA[s.haya].n,v:`${SP.find(x=>+x[0]===s.sp)[1]}・${v}`,r:v,sp:String(s.sp)})}
    adv()}
};
return{route,readK,delK,active:()=>!!S||done};
})();
addEventListener('hashchange',route);
route();

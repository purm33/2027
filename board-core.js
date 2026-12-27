/* ================================================================
   함께 쓰기 — 학생(board.html)·교사(boards.html)가 함께 쓰는 부분
   파이어베이스 boards/ 아래:
     meta/판id   {type:'wall'|'group', t:주제, d:설명, gn:모둠 수, lay:'grid'|'free'|'cols', cols:[칸 이름], each:모둠원 각자 쓰기, concl, showNum, state:'off'|'open'|'lock', ts}
     cards/판id/카드id {n:번호, c:글, col:칸, clr:색, x, y, ts}     ← 전체 포스트잇판
     likes/판id/카드id/번호 = true · hidden/판id/카드id = true
     gtext/판id/모둠/칸 {n, c, ts} · claim/판id/모둠/칸 = 번호 · typing/판id/모둠/칸 = 번호   ← 모둠 토론판
     members/판id/모둠/번호 = true (학생이 판마다 직접 고른 모둠) · tpl/틀id {name, cols}
     each 판의 칸 이름: gtext/판id/모둠/m번호-칸순서 (예: m7-0 = 7번의 첫째 칸)
   ================================================================ */
/* 모든 틀은 모둠원마다 모든 칸을 각자 써요 (판을 만들 때 meta.each=true). each가 없는 예전 판은 칸을 한 명씩 맡는 방식 그대로 보여요 */
const BOARD_TPL=[
  {id:'debate',name:'주장 · 근거 · 반론 · 결론',cols:['주장','근거','반론','결론']},
  {id:'proscons',name:'찬성 · 반대 · 나의 생각',cols:['찬성 의견','반대 의견','나의 생각']},
  {id:'problem',name:'문제 · 원인 · 해결책',cols:['문제','원인','해결책','실천 약속']},
  {id:'goodbad',name:'내 의견 · 장점 · 단점 · 수정된 의견',cols:['내 의견','장점','단점','수정된 의견']},
  {id:'kwl',name:'알고 있는 것 · 알게 된 것 · 더 궁금한 것',cols:['알고 있는 것','알게 된 것','더 궁금한 것']},
  {id:'gather',name:'모둠 의견 모으기 (내 의견 · 까닭)',cols:['내 의견','까닭']}
];
const CARD_CLR=['#fff4b8','#ffd9e2','#d6f0ff','#dcf5d6','#eadcff'];
const CONCL='z';   /* 모둠 결론 칸 (모둠원 모두 함께 써요) */
const B_MAX=300;
const bEsc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bTime=ts=>{if(!ts)return '';const d=new Date(ts);return `${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`};
const bDate=ts=>{if(!ts)return '';const d=new Date(ts);return `${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`};
const STATE_TXT={off:'⏸ 준비 중',open:'🟢 열림',lock:'🔒 잠김'};
/* 판에 들어갈 칸 목록 (모둠판은 결론 칸 포함) */
function boardSlots(m){const L=(m.each?[]:m.cols||[]).map((n,i)=>({k:String(i),n}));if(m.type==='group'&&m.concl)L.push({k:CONCL,n:'🤝 우리 모둠 결론',shared:true});return L}
/* 모둠 수 (판을 만들 때 정해요, 기본 6) · 모둠원 번호 목록 */
const groupCount=m=>Math.min(10,Math.max(2,+((m||{}).gn)||6));
/* 각자 쓰는 판: 칸 열쇠, 모둠원 + 글을 남긴 번호 */
const eachKey=(n,i)=>`m${n}-${i}`;
function eachPeople(members,text){const S=new Set((members||[]).map(String));
  Object.entries(text||{}).forEach(([k,v])=>{const r=k.match(/^m(\d+)-\d+$/);if(r&&v&&v.c)S.add(r[1])});return [...S].sort((a,b)=>a-b)}
const eachDone=(m,n,text)=>(m.cols||[]).every((_,i)=>((text||{})[eachKey(n,i)]||{}).c);
const memberList=o=>Object.keys(o||{}).filter(k=>o[k]).sort((a,b)=>a-b);
/* 자유 배치판의 새 카드 위치 */
const randXY=()=>({x:Math.round(3+Math.random()*72),y:Math.round(3+Math.random()*60)});

/* ---------- 포스트잇 카드 하나 ---------- */
function cardHTML(id,v,o){
  /* o: {me, likes, hidden, teacher, showNum, canEdit, canLike} */
  const L=Object.keys(o.likes||{}),liked=o.me&&L.includes(String(o.me)),mine=o.me&&String(v.n)===String(o.me);
  const hid=!!o.hidden;
  if(hid&&!o.teacher&&!mine)return '';
  const pos=o.free?`style="left:${v.x||5}%;top:${v.y||5}%;background:${CARD_CLR[v.clr||0]}"`:`style="background:${CARD_CLR[v.clr||0]}"`;
  return `<div class="pcard ${mine?'mine':''} ${hid?'hid':''} ${o.free?'free':''}" data-id="${id}" ${pos}>
    ${hid?`<div class="hidtag">🙈 ${o.teacher?'학생에게 숨김':'선생님이 숨긴 카드예요'}</div>`:''}
    <div class="ptext">${bEsc(v.c)}</div>
    <div class="pfoot">
      ${(o.showNum||o.teacher)?`<span class="pnum">${bEsc(v.n)}번</span>`:(mine?'<span class="pnum">내 카드</span>':'<span></span>')}
      <span class="pact">
        <button class="like ${liked?'on':''}" data-like="${id}" ${o.canLike&&!mine?'':'disabled'} title="공감">👍 ${L.length||''}</button>
        ${mine&&o.canEdit?`<button class="pe" data-edit="${id}" title="고치기">✏️</button><button class="pe" data-del="${id}" title="지우기">🗑️</button>`:''}
        ${o.teacher?`<button class="pe" data-hide="${id}" title="${hid?'숨김 풀기':'숨기기'}">${hid?'👁':'🙈'}</button>`:''}
      </span></div></div>`;
}
/* ---------- 전체 포스트잇판 ---------- */
function wallHTML(m,cards,likes,hidden,o){
  const ent=Object.entries(cards||{}).sort((a,b)=>(a[1].ts||0)-(b[1].ts||0));
  const opt=id=>Object.assign({},o,{likes:(likes||{})[id],hidden:(hidden||{})[id]});
  if(m.lay==='cols'){
    const cols=(m.cols&&m.cols.length)?m.cols:['생각'];
    return `<div class="pcols" style="grid-template-columns:repeat(${cols.length},minmax(220px,1fr))">${cols.map((c,i)=>`<div class="pcol"><div class="pch">${bEsc(c)} <span>${ent.filter(([k,v])=>(v.col||0)==i).length}</span></div>
      ${ent.filter(([k,v])=>(v.col||0)==i).map(([k,v])=>cardHTML(k,v,opt(k))).join('')}</div>`).join('')}</div>`;
  }
  if(m.lay==='free')return `<div class="pfree">${ent.map(([k,v])=>cardHTML(k,v,Object.assign(opt(k),{free:true}))).join('')}</div>`;
  return `<div class="pgrid">${ent.map(([k,v])=>cardHTML(k,v,opt(k))).join('')||'<div class="muted" style="padding:16px">아직 붙은 카드가 없어요.</div>'}</div>`;
}
/* ---------- 모둠 토론판: 한 모둠 ---------- */
function groupHTML(m,g,members,text,claim,typing,o){
  /* o: {me, edit(내가 쓸 수 있나), teacher, compact} */
  if(m.each)return eachHTML(m,g,members,text,typing,o);
  const slots=boardSlots(m);
  return `<div class="gboard ${o.compact?'compact':''}">
    <div class="gh"><b>${g}모둠</b>${members&&members.length?`<span class="muted"> · ${members.join(', ')}번</span>`:''}</div>
    <div class="gslots">${slots.map(s=>{
      const who=(claim||{})[s.k], t=(text||{})[s.k]||{}, ty=(typing||{})[s.k];
      const mine=s.shared?(o.edit&&o.member):(String(who)===String(o.me));
      const canWrite=o.edit&&mine;
      return `<div class="gslot ${s.shared?'shared':''} ${mine&&o.edit?'mine':''}" data-slot="${s.k}">
        <div class="gsh"><b>${bEsc(s.n)}</b>
          ${s.shared?'<span class="who">모두 함께</span>':(who?`<span class="who">✍️ ${bEsc(who)}번</span>`:'<span class="who empty">맡은 사람 없음</span>')}
          ${!s.shared&&o.edit&&o.member?(!who&&!o.hasSlot?`<button class="claim" data-claim="${s.k}">제가 쓸게요</button>`:(String(who)===String(o.me)?`<button class="claim off" data-unclaim="${s.k}">그만 맡기</button>`:'')):''}
        </div>
        ${canWrite?`<textarea class="gta" data-ta="${s.k}" maxlength="500" placeholder="${s.shared?'모둠 친구들과 이야기 나눈 결론을 함께 써요':'여기에 써요. 쓰는 대로 모둠 친구들에게 보여요.'}">${bEsc(t.c||'')}</textarea>`
          :`<div class="gtx">${t.c?bEsc(t.c):'<span class="muted">아직 비어 있어요</span>'}</div>`}
        <div class="gfoot">${ty&&String(ty)!==String(o.me)?`<span class="typing">✏️ ${bEsc(ty)}번이 쓰는 중…</span>`:''}${t.n?`<span class="muted">마지막: ${bEsc(t.n)}번 ${bTime(t.ts)}</span>`:''}</div>
      </div>`}).join('')}</div></div>`;
}
/* ---------- 각자 쓰는 모둠 토론판: 모둠원마다 자기 칸을 모두 써요 ---------- */
const eachHint=c=>/수정/.test(c)?'장점과 단점을 생각해 보고 고친 의견을 써요.':/장점/.test(c)?'이 의견의 좋은 점을 써요.':/단점/.test(c)?'이 의견의 아쉬운 점이나 걱정되는 점을 써요.':/찬성/.test(c)?'찬성하는 까닭을 생각해 써요.':/반대/.test(c)?'반대하는 까닭을 생각해 써요.':/까닭|근거|이유/.test(c)?'왜냐하면 ~':/의견|주장|생각/.test(c)?'나는 ~라고 생각해요.':'여기에 내 생각을 써요.';
function eachHTML(m,g,members,text,typing,o){
  const T=text||{},Y=typing||{},P=eachPeople(members,T),me=o.edit&&o.member?String(o.me):null;
  const person=n=>{const mine=n===me;return `<div class="gper ${mine?'mine':''}"><div class="gph">${mine?`✍️ 나 (${bEsc(n)}번)`:`💬 ${bEsc(n)}번`}${eachDone(m,n,T)?' <span class="gok">✓ 다 썼어요</span>':''}</div>
    <div class="gpc">${(m.cols||[]).map((c,i)=>{const k=eachKey(n,i),t=T[k]||{};return `<div class="gslot ${mine?'mine':''}" data-slot="${k}"><div class="gsh"><b>${bEsc(c)}</b></div>
      ${mine?`<textarea class="gta" data-ta="${k}" maxlength="500" placeholder="${eachHint(c)}">${bEsc(t.c||'')}</textarea>`:`<div class="gtx">${t.c?bEsc(t.c):'<span class="muted">아직 비어 있어요</span>'}</div>`}
      <div class="gfoot">${Y[k]&&!mine?`<span class="typing">✏️ 쓰는 중…</span>`:''}</div></div>`}).join('')}</div></div>`};
  const others=P.filter(n=>n!==me),z=T[CONCL]||{},yz=Y[CONCL];
  return `<div class="gboard ${o.compact?'compact':''}">
    <div class="gh"><b>${g}모둠</b><span class="muted">${P.length?` · 다 쓴 친구 ${P.filter(n=>eachDone(m,n,T)).length} / ${P.length}명`:''}</span></div>
    ${me?person(me):''}
    <div class="gothers">${others.map(person).join('')||`<div class="muted" style="padding:6px 2px">${me?'모둠 친구가 들어오면 여기에 의견이 보여요.':'아직 들어온 친구가 없어요.'}</div>`}</div>
    ${m.concl?`<div class="gslots"><div class="gslot shared" data-slot="${CONCL}"><div class="gsh"><b>🤝 우리 모둠 결론</b><span class="who">모두 함께</span></div>
      ${me?`<textarea class="gta" data-ta="${CONCL}" maxlength="500" placeholder="서로의 의견과 까닭을 읽고, 우리 모둠의 생각을 하나로 모아 써요">${bEsc(z.c||'')}</textarea>`:`<div class="gtx">${z.c?bEsc(z.c):'<span class="muted">아직 비어 있어요</span>'}</div>`}
      <div class="gfoot">${yz&&String(yz)!==String(o.me)?`<span class="typing">✏️ ${bEsc(yz)}번이 쓰는 중…</span>`:''}${z.n?`<span class="muted">마지막: ${bEsc(z.n)}번 ${bTime(z.ts)}</span>`:''}</div></div></div>`:''}</div>`;
}
const BOARD_CSS=`
.gper{border:2px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:10px;background:#fffdf8}
.gper.mine{border-color:#f0743a;background:#fff7f0}
.gph{font-family:'Jua';font-size:18px;margin-bottom:6px}
.gok{font-size:14px;color:var(--ok);margin-left:4px}
.gpc{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.gper .gslot,.gper .gslot.mine{border:0;background:none;padding:0}
.gper .gsh b{font-size:16px;color:#a0522d}
.gper .gtx{min-height:30px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:6px 10px}
.gothers{margin-bottom:4px}
.pgrid{columns:250px;column-gap:14px}
.pgrid .pcard{break-inside:avoid;margin-bottom:14px}
.pcols{display:grid;gap:14px;overflow-x:auto}
.pcol{background:#fff;border:2px solid var(--line);border-radius:16px;padding:10px;min-height:200px}
.pch{font-family:'Jua';font-size:20px;text-align:center;padding:4px 0 10px}
.pch span{font-size:14px;color:var(--muted)}
.pcol .pcard{margin-bottom:10px}
.pfree{position:relative;height:1400px;background:#fff repeating-linear-gradient(0deg,transparent 0 39px,#f2ece2 39px 40px);border:2px solid var(--line);border-radius:16px;overflow:hidden}
.pcard{border-radius:14px;padding:12px 14px 8px;box-shadow:0 3px 8px rgba(0,0,0,.12);position:relative}
.pcard.free{position:absolute;width:230px;cursor:default}
.pcard.free.mine,.teach .pcard.free{cursor:grab}
.pcard.mine{outline:3px solid #f0743a}
.pcard.hid{opacity:.55}
.pcard .hidtag{font-size:13px;color:var(--bad);font-family:'Jua';margin-bottom:4px}
.ptext{font-size:18px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.pfoot{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:13px;color:#6b5f52}
.pnum{font-family:'Jua'}
.pact{display:flex;gap:4px}
.pact button{border:0;background:rgba(255,255,255,.7);border-radius:999px;padding:2px 8px;font-size:14px;font-family:'Jua'}
.pact button.like.on{background:#2b2622;color:#fff}
.pact button:disabled{opacity:.6;cursor:default}
.gboard{background:#fff;border:2px solid var(--line);border-radius:18px;padding:14px 16px;margin-bottom:14px}
.gh{font-family:'Jua';font-size:22px;margin-bottom:10px}
.gh .muted{font-size:15px}
.gslots{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.gslot{border:2px solid var(--line);border-radius:14px;padding:10px 12px;background:#fffdf8;display:flex;flex-direction:column}
.gslot.mine{border-color:#f0743a;background:#fff7f0}
.gslot.shared{grid-column:1/-1;background:#f4f9ff;border-color:#bcd4f0}
.gsh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}
.gsh b{font-family:'Jua';font-weight:400;font-size:19px}
.gsh .who{font-family:'Jua';font-size:14px;color:#a0522d}
.gsh .who.empty{color:var(--muted)}
.claim{margin-left:auto;font-family:'Jua';font-size:14px;border:2px solid #f0743a;color:#f0743a;background:#fff;border-radius:999px;padding:2px 10px}
.claim.off{border-color:var(--line);color:var(--muted)}
.gta{width:100%;min-height:110px;border:2px solid var(--line);border-radius:10px;padding:8px 10px;font:inherit;font-size:17px;line-height:1.6;resize:vertical;box-sizing:border-box}
.gta:focus{outline:none;border-color:#f0743a}
.gtx{min-height:60px;font-size:17px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.gfoot{display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-top:4px;min-height:18px}
.typing{color:#2f6db8;font-family:'Jua'}
.gboard.compact .gta,.gboard.compact .gtx{font-size:15px}
.composer textarea{width:100%;min-height:90px;border:2px solid var(--line);border-radius:12px;padding:10px;font:inherit;font-size:18px;box-sizing:border-box}
.clrs{display:flex;gap:6px;align-items:center}
.clrs button{width:28px;height:28px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 2px var(--line)}
.clrs button.on{box-shadow:0 0 0 3px #2b2622}
.bhead{display:flex;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:10px}
.bhead h2{font-family:'Jua';font-weight:400;font-size:30px;margin:0}
.bhead .st{font-family:'Jua';font-size:15px;border-radius:999px;padding:2px 10px;background:#eee}
.bigscreen .ptext{font-size:22px}.bigscreen .pgrid{columns:300px}
`;
(function(){if(typeof document==='undefined'||!document.head)return;const s=document.createElement('style');s.textContent=BOARD_CSS;document.head.appendChild(s)})();

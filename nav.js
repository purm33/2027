/* 공통 위쪽 — <body data-site="student|teacher" data-tab="..."> 에 맞춰 하늘 배너와 스티커 탭을 그려요
   학생 사이트: 아침독서 · 과목별 학습 · 메모장 / 교사 사이트: 홈 · 아침독서 · 메모장 · 과목 활동 · 자리바꾸기
   배너 장식은 달(계절)과 시간(아침·낮·저녁)에 따라 저절로 바뀌어요. 그림 파일 없이 코드로 그려요. */
(function(){
  const site=document.body.dataset.site==='teacher'?'teacher':'student';
  const SITES={
    student:{logo:'🏫',name:'우리 반',home:'index.html',tabs:[['reading','📚','아침독서','index.html','#e8734a'],['study','📖','과목별 학습','study.html','#3f8fd2'],['board','🗒️','메모장','board.html','#3aa66a']]},
    teacher:{logo:'🏫',name:'우리 반 · 선생님',home:'home.html',tabs:[['home','🏠','홈','home.html','#e8734a'],['records','📚','아침독서','teacher.html','#c8743a'],['boards','🗒️','메모장','boards.html','#3aa66a'],['lessons','📝','과목 활동','lessons.html','#3f8fd2'],['seats','🪑','자리바꾸기','seats.html','#8a62c9']]}
  };
  const S=SITES[site], cur=document.body.dataset.tab||'';
  const now=new Date(), mo=now.getMonth()+1, hr=now.getHours();
  /* 계절 장식 */
  const SEASON=mo>=3&&mo<=5?{k:'spring',bits:['🌸','🌷','🌱'],hill:'#9fd88b',hill2:'#7cc46e',msg:'봄바람 솔솔, 새 친구와 함께해요 🌸'}
    :mo>=6&&mo<=8?{k:'summer',bits:['🌻','🍉','🌿'],hill:'#7fcf7a',hill2:'#5db35e',msg:'쨍쨍 여름, 물 많이 마셔요 🍉'}
    :mo>=9&&mo<=11?{k:'autumn',bits:['🍁','🍂','🌾'],hill:'#e9b660',hill2:'#d79a45',msg:'알록달록 가을, 책 읽기 좋은 날 🍂'}
    :{k:'winter',bits:['⛄','❄️','🎄'],hill:'#ffffff',hill2:'#e4eef8',msg:'포근한 겨울, 서로 따뜻하게 ⛄'};
  /* 시간에 따른 하늘색 */
  const SKY=hr<7||hr>=19?['#2d3a6b','#5b5f99','#f2b7a0']:hr<10?['#bfe6ff','#e8f6ff','#fff3dc']:hr<17?['#8fd3ff','#cdeeff','#fff6e3']:['#ffc59a','#ffe2c2','#fff3dc'];
  const night=hr<7||hr>=19;
  const css=`
  .site-sky{position:relative;overflow:hidden;height:92px;background:linear-gradient(180deg,${SKY[0]} 0%,${SKY[1]} 60%,${SKY[2]} 100%)}
  .site-sky .in{position:relative;z-index:2;max-width:1240px;margin:0 auto;height:100%;padding:0 22px;display:flex;align-items:center;gap:14px}
  .site-sky .logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:${night?'#fff':'#3b2a18'};font-family:'Jua';font-size:26px;text-shadow:0 2px 0 ${night?'rgba(0,0,0,.25)':'rgba(255,255,255,.7)'}}
  .site-sky .logo i{font-style:normal;width:46px;height:46px;border-radius:15px;background:linear-gradient(135deg,#ffcf6b,#f0743a);display:inline-flex;align-items:center;justify-content:center;font-size:25px;box-shadow:0 4px 0 rgba(0,0,0,.15),inset 0 -3px 0 rgba(0,0,0,.08);transform:rotate(-6deg)}
  .site-sky .msg{font-family:'Jua';font-size:16px;color:${night?'#e9e6ff':'#6a5236'};background:${night?'rgba(255,255,255,.14)':'rgba(255,255,255,.72)'};padding:4px 14px;border-radius:999px;margin-left:6px}
  .site-sky .side{margin-left:auto;font-family:'Jua';font-size:15px;color:#3b2a18;text-decoration:none;background:rgba(255,255,255,.85);border:2px solid rgba(0,0,0,.08);border-radius:999px;padding:5px 14px;box-shadow:0 2px 0 rgba(0,0,0,.08)}
  .site-sky .side:hover{background:#fff}
  .site-sky svg{position:absolute;inset:0;width:100%;height:100%;z-index:1}
  .site-sky .cloud{animation:skyDrift 60s linear infinite}
  .site-sky .cloud.c2{animation-duration:85s;animation-delay:-30s}
  .site-sky .bit{position:absolute;z-index:1;font-size:22px;opacity:.85;bottom:6px;filter:drop-shadow(0 2px 0 rgba(0,0,0,.08))}
  .site-sky .snow{position:absolute;top:-10px;z-index:1;color:#fff;font-size:12px;opacity:.9;animation:skySnow linear infinite}
  @keyframes skyDrift{from{transform:translateX(-25%)}to{transform:translateX(110%)}}
  @keyframes skySnow{to{transform:translateY(110px) translateX(14px)}}
  .site-nav{position:sticky;top:0;z-index:15;background:rgba(255,251,242,.92);backdrop-filter:blur(8px);border-bottom:2px solid var(--line);box-shadow:0 4px 14px rgba(140,100,50,.06)}
  .site-nav.teacher{background:rgba(52,44,38,.95);border-bottom-color:#2b2622}
  .site-nav .in{max-width:1240px;margin:0 auto;padding:8px 20px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .site-nav a.t{--c:#e8734a;font-family:'Jua';font-size:18px;text-decoration:none;color:var(--ink);padding:6px 16px 6px 12px;border-radius:16px;background:#fff;border:2px solid var(--line);box-shadow:0 3px 0 var(--line);transition:transform .15s,box-shadow .15s;display:inline-flex;align-items:center;gap:6px}
  .site-nav a.t .e{display:inline-flex;width:28px;height:28px;border-radius:10px;align-items:center;justify-content:center;background:color-mix(in srgb,var(--c) 18%,#fff);font-size:16px}
  .site-nav.teacher a.t{background:#4a4038;border-color:#5b5048;color:#efe6da;box-shadow:0 3px 0 #2b2622}
  .site-nav.teacher a.t .e{background:rgba(255,255,255,.1)}
  .site-nav a.t:hover{transform:translateY(-2px) rotate(-1.5deg);border-color:var(--c)}
  .site-nav a.t.on{background:var(--c);border-color:var(--c);color:#fff;box-shadow:0 3px 0 color-mix(in srgb,var(--c) 70%,#000);transform:rotate(-1.5deg)}
  .site-nav a.t.on .e{background:rgba(255,255,255,.25)}
  @media (max-width:640px){.site-sky{height:70px}.site-sky .msg{display:none}.site-sky .logo{font-size:21px}.site-sky .logo i{width:38px;height:38px;font-size:20px}.site-nav a.t{font-size:16px;padding:4px 12px 4px 8px}.site-sky .bit{display:none}}
  @media print{.site-nav,.site-sky{display:none}}
  @media (prefers-reduced-motion:reduce){.site-sky .cloud,.site-sky .snow{animation:none}}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  /* 하늘 배너 */
  const cloud=(x,y,s,cls)=>`<g class="cloud ${cls}" style="transform-box:fill-box"><g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${night?.25:.92}"><ellipse cx="30" cy="20" rx="30" ry="14"/><ellipse cx="55" cy="14" rx="22" ry="16"/><ellipse cx="78" cy="22" rx="24" ry="12"/></g></g>`;
  const stars=night?Array.from({length:22},(_,i)=>`<circle cx="${(i*47)%100}%" cy="${8+(i*29)%50}" r="${i%3?1:1.6}" fill="#fff" opacity=".8"/>`).join(''):'';
  const svg=`<svg viewBox="0 0 1200 92" preserveAspectRatio="none" aria-hidden="true">${stars}
    ${cloud(40,10,.9,'')}${cloud(520,4,.7,'c2')}
    <path d="M0 78 Q 150 52 320 72 T 640 70 T 960 66 T 1200 70 V92 H0Z" fill="${SEASON.hill}" opacity="${night?.5:.9}"/>
    <path d="M0 86 Q 200 68 420 84 T 820 80 T 1200 82 V92 H0Z" fill="${SEASON.hill2}" opacity="${night?.55:1}"/></svg>`;
  const sun=`<svg viewBox="0 0 100 92" preserveAspectRatio="xMaxYMid meet" aria-hidden="true" style="left:auto;right:${site==='teacher'?'22%':'9%'};width:200px">${night?'<circle cx="60" cy="32" r="13" fill="#fff6d6"/><circle cx="66" cy="27" r="11" fill="'+SKY[0]+'"/>':'<circle cx="60" cy="30" r="20" fill="#ffd451" opacity=".35"/><circle cx="60" cy="30" r="13" fill="#ffcc33"/>'}</svg>`;
  const bits=[8,22,38,55,71].map((l,i)=>`<span class="bit" style="left:${l}%;transform:rotate(${(i%2?8:-10)}deg)">${SEASON.bits[i%3]}</span>`).join('');
  const snow=SEASON.k==='winter'?Array.from({length:14},(_,i)=>`<span class="snow" style="left:${(i*7.3)%100}%;animation-duration:${6+(i%5)}s;animation-delay:-${i*0.9}s">❄</span>`).join(''):'';
  const sky=document.createElement('header');sky.className='site-sky '+site;
  sky.innerHTML=`${svg}${sun}${bits}${snow}<div class="in"><a class="logo" href="${S.home}"><i>${S.logo}</i>${S.name}</a><span class="msg">${SEASON.msg}</span>
    ${site==='teacher'?'<a class="side" href="index.html" target="_blank">👀 학생 화면 열기 ↗</a>':''}</div>`;

  const nav=document.createElement('nav');nav.className='site-nav '+site;
  nav.innerHTML=`<div class="in">${S.tabs.map(([k,e,n,h,c])=>`<a class="t ${k===cur?'on':''}" href="${h}" style="--c:${c}"><span class="e">${e}</span>${n}</a>`).join('')}</div>`;
  document.body.prepend(nav);document.body.prepend(sky);
})();

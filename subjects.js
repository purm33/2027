/* ================================================================
   과목과 단원 목록 — 학생 '과목별 학습'과 교사 '과목 활동'이 함께 써요.
   새 단원을 만들면 여기에 한 줄 더해요. (id: 파이어베이스 lessons/아래 이름, h: 학생 페이지)
   ================================================================ */
const SUBJ=[
 {id:'kor',n:'국어',c:'#d0533f',units:[]},
 {id:'math',n:'수학',c:'#7a4bb3',units:[]},
 {id:'soc',n:'사회',c:'#c0812a',units:[]},
 {id:'sci',n:'과학',c:'#2e8f6b',units:[]},
 {id:'moral',n:'도덕',c:'#3d6fb8',units:[
   {id:'moral1',u:'1단원',t:'내 삶의 주인이 되는 나',d:'책 읽고 생각 나누기',h:'moral.html?u=moral1'},
   {id:'moral2',u:'2단원',t:'반성과 성찰로 성장하는 나',d:'책 읽고 생각 나누기',h:'moral.html?u=moral2'},
   {id:'moral3',u:'3단원',t:'함께 사는 세상, 봉사하는 우리',d:'책 읽고 생각 나누기',h:'moral.html?u=moral3'},
   {id:'moral4',u:'4단원',t:'우리 스스로 만드는 따뜻한 세상',d:'책 읽고 생각 나누기',h:'moral.html?u=moral4'},
   {id:'moral5',u:'5단원',t:'모두에게 인권을',d:'책 읽고 생각 나누기',h:'moral.html?u=moral5'},
   {id:'moral6',u:'6단원',t:'공동체를 정의롭게!',d:'책 읽고 생각 나누기',h:'moral.html?u=moral6'},
   {id:'moral7',u:'7단원',t:'지구의 내일을 심는 우리',d:'책 읽고 생각 나누기',h:'moral.html?u=moral7'},
   {id:'moral8',u:'8단원',t:'우리들의 인공지능 로봇 이야기',d:'책 읽고 생각 나누기',h:'moral.html?u=moral8'}]},
 {id:'eng',n:'영어',c:'#2f8fb8',units:[]},
 {id:'prac',n:'실과',c:'#5f8a2e',units:[
   /* mat: 자료 모음 (예전 자료실 materials.html) — 선생님은 자료를 넣고, 학생은 보기만 해요 */
   {id:'mat-arcade',mat:'arcade',u:'🎮 자료',t:'아케이드',d:'메이크코드 아케이드 자료 모음',h:'materials.html?student#arcade'},
   {id:'mat-microbit',mat:'microbit',u:'📡 자료',t:'마이크로비트',d:'마이크로비트 자료 모음',h:'materials.html?student#microbit'},
   {id:'mat-minecraft',mat:'minecraft',u:'⛏️ 자료',t:'마인크래프트',d:'마인크래프트 자료 모음',h:'materials.html?student#minecraft'}]}
];
const SUBJ_CSS=`
.stabs{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 18px}
.stab{font-family:'Jua';font-size:19px;border:2px solid var(--line);background:#fff;border-radius:999px;padding:7px 18px;color:var(--muted)}
.stab .c{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;vertical-align:1px}
.stab.on{color:#fff;border-color:transparent}
.units{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}
.unit{display:block;text-decoration:none;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:20px;padding:20px 22px;box-shadow:0 4px 0 var(--line);transition:transform .15s}
.unit:hover{transform:translateY(-3px)}
.unit .u{font-family:'Jua';font-size:16px;border-radius:999px;padding:2px 12px;display:inline-block;color:#fff}
.unit .t{font-family:'Jua';font-size:25px;line-height:1.3;margin:8px 0 4px}
.unit .d{color:var(--muted);font-size:16px}
.unit .go{display:inline-block;margin-top:12px;font-family:'Jua';font-size:17px}
.empty{text-align:center;padding:40px 10px;color:var(--muted)}
.empty .big{font-size:56px}`;
(function(){if(typeof document==='undefined'||!document.head)return;const s=document.createElement('style');s.textContent=SUBJ_CSS;document.head.appendChild(s)})();

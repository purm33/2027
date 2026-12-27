/* ================================================================
   학사 달력 — 해마다 이 파일만 고치면 돼요!
   · TERMS : 학기마다 [첫날, 마지막 날]
   · HOLIDAYS : 공휴일 (주말이 아닌 날만 적어도 돼요)
   · OFF_DAYS : 재량휴업일·행사 등 아침독서를 쉬는 날
   · READ_DAYS : 한 주에 그림책을 읽는 요일 (1=월 … 5=금). 개수만큼 한 주에 읽어요.
   책과 오늘의 한마디는 날짜가 아니라 '순서'로 들어 있어서,
   여기 적힌 수업일에 차례대로 하나씩 배정돼요.
   (1학기 책은 1학기 첫날부터, 2학기 책은 2학기 첫날부터 시작해요.)
   ================================================================ */
const SCHOOL_YEAR = 2027;

const TERMS = [
  ['2027-03-02','2027-07-23'],   // 1학기 (여름방학 7월 24일부터)
  ['2027-08-23','2027-12-31']    // 2학기 (8월 22일 일요일 개학 → 첫 수업일 8월 23일)
];

/* 그림책 읽는 요일: 화·목. 월·수로 바꾸려면 [1,3] 으로 고쳐요.
   그 요일이 쉬는 날이면 같은 주의 다른 수업일로 저절로 옮겨져요. */
const READ_DAYS = [2,4];

const HOLIDAYS = {
  '2027-05-03':'대체공휴일',
  '2027-05-05':'어린이날',
  '2027-05-13':'부처님오신날',
  '2027-07-19':'제헌절',
  '2027-09-14':'추석 연휴','2027-09-15':'추석','2027-09-16':'추석 연휴',
  '2027-10-04':'개천절 대체공휴일',
  '2027-10-11':'한글날 대체공휴일',
  '2027-12-27':'성탄절 대체공휴일'
};

/* 재량휴업일·체험학습 등 — 정해지면 '날짜':'이유' 로 적어 주세요 */
const OFF_DAYS = {
  // '2027-06-04':'재량휴업일',
};

function _ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
/* 학기마다 수업일 목록: [[1학기 날짜들],[2학기 날짜들]] */
function schoolDaysByTerm(){
  return TERMS.map(([a,b])=>{
    const out=[], [y1,m1,d1]=a.split('-').map(Number), end=new Date(...b.split('-').map((v,i)=>i===1?v-1:+v));
    for(let d=new Date(y1,m1-1,d1); d<=end; d.setDate(d.getDate()+1)){
      const k=_ymd(d), w=d.getDay();
      if(w===0||w===6||HOLIDAYS[k]||OFF_DAYS[k]) continue;
      out.push(k);
    }
    return out;
  });
}
const TERM_DAYS = schoolDaysByTerm();

/* 주의 월요일 날짜 */
function mondayOf(k){const [y,m,d]=k.split('-').map(Number),x=new Date(y,m-1,d);x.setDate(x.getDate()-(x.getDay()+6)%7);return _ymd(x)}
/* 학기마다 그림책 읽는 날 목록: 한 주에 READ_DAYS 개수만큼 */
function readDaysByTerm(){
  return TERM_DAYS.map(days=>{
    const weeks={}; days.forEach(k=>(weeks[mondayOf(k)]=weeks[mondayOf(k)]||[]).push(k));
    return Object.keys(weeks).sort().flatMap(w=>{
      const rest=weeks[w].slice(), pick=[], wd=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).getDay()};
      const missed=[];
      READ_DAYS.forEach(r=>{const i=rest.findIndex(k=>wd(k)===r);if(i>=0)pick.push(rest.splice(i,1)[0]);else missed.push(r)});
      missed.forEach(r=>{if(!rest.length)return;rest.sort((a,b)=>Math.abs(wd(a)-r)-Math.abs(wd(b)-r)||wd(b)-wd(a));pick.push(rest.shift())});
      return pick.sort();
    });
  });
}
const READ_TERM_DAYS = readDaysByTerm();

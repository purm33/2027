# 우리 반 홈페이지 (2027)

학생 주소: https://purm33.github.io/2027/ · 교사 주소: https://purm33.github.io/2027/home.html

- **학생 사이트** (번호로 접속, 1~12번 · 51~63번): 📚 아침독서(`index.html`) · 📖 과목별 학습(`study.html`)
- **교사 사이트** `home.html`: 홈 · 아침독서(`teacher.html`) · 과목 활동(`lessons.html`) · 자료실(`materials.html`) · 자리바꾸기(`seats.html`) (`nav.js`)

## 과목별 학습
- `study.html`: 국어·수학·사회·과학·도덕·영어·실과 탭. 새 단원은 이 파일의 `SUBJ` 목록에 한 줄 더해요.
- 도덕 8단원 `moral8.html` (내용은 `moral8-data.js`): 온책읽기 · 1~4차시 · 단원 마무리 · 생각 계단 소크
  - 학생이 답을 제출하면 그 활동의 '친구들의 생각'이 열려요 (이름·번호 없이 '친구 1, 2…')
  - 교사 미리보기: `moral8.html#p-l1` (활동 id: book, l1, l2, l3, l4, end, soc)
- 교사 `lessons.html`: 활동별 제출 현황·미제출 번호·질문별 답, 엑셀 내려받기, 부적절한 답 숨기기(자료실과 같은 선생님 구글 계정)

## 아침독서
2026년 11월 13일 ~ 12월 31일 평일, 하루 한 권씩 줄거리를 읽고 생각 질문 3개에 답해요. 책·질문: `books.js`, 고사성어: `idioms.js`

## 파이어베이스 (`class-2027` 프로젝트 — 2027학년도 전용, 설정값은 `firebase-config.js`)
- 아침독서 `reading/날짜/번호`, 보너스 영상 `reading_video/날짜`, 자료실 `materials`
- 과목 활동 `lessons/단원/활동/번호`, 숨김 `lessons_hidden/단원/활동/번호`
- `database.rules.json`을 파이어베이스 콘솔 → Realtime Database → 규칙에 통째로 붙여 넣고 게시

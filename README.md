# 우리 반 홈페이지 (2027)

학생 주소: https://purm33.github.io/2027/ · 교사 주소: https://purm33.github.io/2027/home.html

- **학생 사이트** (번호로 접속, 1~12번 · 51~63번): 📚 아침독서(`index.html`) · 📖 과목별 학습(`study.html`)
- **교사 사이트** `home.html`: 홈 · 아침독서(`teacher.html`) · 과목 활동(`lessons.html`) · 자료실(`materials.html`) · 자리바꾸기(`seats.html`) (`nav.js`)

## 과목별 학습
- `study.html`: 국어·수학·사회·과학·도덕·영어·실과 탭. 새 단원은 이 파일의 `SUBJ` 목록에 한 줄 더해요.
- 도덕 8단원 `moral8.html` (내용은 `moral8-data.js`): 온책읽기 · 1~4차시 · 단원 마무리
  - 학생이 답을 제출하면 그 활동의 '친구들의 생각'이 열려요 (이름·번호 없이 '친구 1, 2…')
  - 교사 미리보기: `moral8.html#p-l1` (활동 id: book, l1, l2, l3, l4, end)
- 교사 `lessons.html`: 과목 → 단원 → 활동 순서로 들어가요. 단원·활동을 학생에게 보이기/숨기기(`lessons_off/단원/_unit 또는 활동id`), 활동별 제출 현황·미제출 번호·질문별 답, 엑셀 내려받기, 부적절한 답 숨기기(자료실과 같은 선생님 구글 계정)

## 아침독서
학기 중 평일마다 하루 한 편씩 줄거리를 읽고 생각 질문 3개에 답해요. (2027: 1학기 100일 · 2학기 89일)
- `calendar.js` — 학기 날짜·공휴일·재량휴업일(`OFF_DAYS`). **날짜는 이 파일에만 있어요.**
- `books.js` — 책과 질문을 **순서대로** 적은 목록(1학기 `READS[0]`, 2학기 `READS[1]`). 긴 책은 2~3일에 나눠 읽어요.
- `idioms.js` — 오늘의 한마디(고사성어·속담·위인 명언·격언)도 순서대로 나와요. `at:'월-일'`이 붙은 것만 그날에 맞춰요.
- 재량휴업일이 정해지면 `calendar.js`의 `OFF_DAYS`에 `'2027-06-04':'재량휴업일'`처럼 적으면 책이 하루씩 뒤로 밀려요.

### 2028년에 다시 쓰려면
1. `calendar.js`의 `SCHOOL_YEAR`, `TERMS`, `HOLIDAYS`, `OFF_DAYS`만 새 학년도에 맞게 고쳐요.
2. 파이어베이스 콘솔 → Realtime Database에서 `reading`, `reading_video`, `lessons`, `lessons_hidden` 노드를 지워요(학생 기록만 삭제).
3. 수업일이 책보다 많으면 남는 날은 '쉬는 날'로, 적으면 학기 끝 책이 빠져요.

## 파이어베이스 (`class-2027` 프로젝트 — 2027학년도 전용, 설정값은 `firebase-config.js`)
- 아침독서 `reading/날짜/번호`, 보너스 영상 `reading_video/날짜`, 자료실 `materials`
- 과목 활동 `lessons/단원/활동/번호`, 숨김 `lessons_hidden/단원/활동/번호`
- `database.rules.json`을 파이어베이스 콘솔 → Realtime Database → 규칙에 통째로 붙여 넣고 게시

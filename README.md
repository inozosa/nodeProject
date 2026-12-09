# 튼튼 헬스장 홈페이지 — 발표용 설명

## 맥북에서 실행 방법 (MariaDB + Sequel Ace)

**1. MariaDB 설치·실행** (터미널, [Homebrew](https://brew.sh) 필요)
```bash
brew install mariadb
brew services start mariadb
```

**2. root 비밀번호를 1234로 설정** (server.js의 `dbConfig.password`와 맞추기)
```bash
sudo mariadb -u root          # 맥 로그인 비밀번호 입력
```
```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY '1234';
exit
```

**3. Sequel Ace로 접속** (App Store 무료, macOS 12 이상)
- Standard 탭 → Host `127.0.0.1` / Username `root` / Password `1234` / Port `3306` → Connect

**4. gym.sql 실행** → `gymDB` 데이터베이스와 `members`, `programs` 테이블 생성
- Sequel Ace 상단 **Query** 탭에 `gym.sql` 내용을 붙여넣고 **Run All Queries** (⌥⌘R)
- 안 되면 터미널에서: `mariadb -u root -p < gym.sql` (비밀번호 1234)

**5. 프로젝트 받아서 실행** (Node.js LTS 설치 필요)
```bash
git clone https://github.com/inozosa/nodeProject.git
cd nodeProject
npm install
node server.js
```
브라우저에서 http://localhost:3000 → 로그인 아이디 `admin` / 비밀번호 `1234` (또는 `hong` / `1234`)

> `node server.js`는 꼭 프로젝트 폴더 안에서 실행합니다. `express.static('public')`이 현재 폴더 기준으로 public을 찾기 때문입니다.

**문제 해결**
- `Access denied` → 2번 비밀번호와 server.js의 `password`가 다름
- `ECONNREFUSED` → MariaDB가 꺼져 있음 → `brew services start mariadb`
- `Unknown database 'gymDB'` → 4번 gym.sql 실행 안 함

(윈도우에서는 HeidiSQL로 gym.sql을 실행하면 됩니다. 나머지는 같습니다.)

## 채점 조건 → 어디서 어떻게 맞췄나
코드 안에 `[채점]`, `[DB 기능]` 주석으로 같은 내용을 표시해 두었습니다.

| 조건 | 어떻게 | 위치 |
|---|---|---|
| express 모듈로 서버 작동 | `express()`로 서버 생성, `app.listen(3000)` | server.js 1~3줄, 101줄 |
| HTML5 시맨틱 태그 3개 이상 | header, nav, article, section, aside, footer | 모든 HTML (index.html이 6개 전부 사용) |
| `<a>` 태그로 파일 열기 3개 이상 | 사진을 누르면 이미지 파일이 새 탭에서 열림 (총 4개) | facility.html 29·31·33줄, intro.html 32줄 |
| 외부 사이트 연결 2개 이상 | 국민체력100, 국가건강정보포털 (`target="_blank"`) | tips.html 34~35줄 |
| HTML에 이미지 넣기 | 홈 아이콘, 헬스장 사진, 트레이너·시설 사진 | 모든 페이지 nav, index.html 28줄 등 |
| table 사용 | 트레이너 명단, 요금표, 운영 시간표, 프로그램 목록 | intro 36줄, price 27줄, contact 32줄, manage 43줄 |
| CSS 파일로 스타일 | `style.css` 하나를 `<link>`로 연결 | 모든 HTML 6줄, public/style.css |
| HTML 파일 7개 이상 | index, intro, facility, price, tips, contact, manage | public/ |
| DB 필드 5개 이상 | programs 테이블 6개 필드 | gym.sql 14~21줄 |
| 여행 주제 사용 안 함 | 헬스장 주제 (여행 관련 문구 없음) | 전체 |

## DB 기능 5가지
| 기능 | 화면(클라이언트) | 서버 | SQL |
|---|---|---|---|
| 1. 로그인 | index.html `<aside>` 로그인 폼 (34줄~), 아래 `<script>` | `app.post('/login')` 18줄 | `SELECT ... WHERE userid=? AND password=?` |
| 2. 목록 | manage.html `loadPrograms()` 60줄 | `app.get('/programs')` 38줄 | `SELECT * FROM programs` |
| 3. 추가 | manage.html `onsubmit` 111줄 (id 없음 → POST) | `app.post('/programs')` 50줄 | `INSERT INTO programs ...` |
| 4. 수정 | `editProgram()` 80줄로 폼 채움 → `onsubmit` (id 있음 → PUT) | `app.put('/programs/:id')` 69줄 | `UPDATE programs SET ...` |
| 5. 삭제 | `deleteProgram()` 104줄 | `app.delete('/programs/:id')` 89줄 | `DELETE FROM programs WHERE id=?` |

## 흐름 한 줄 요약
- **로그인**: 폼 전송 → 서버가 DB 조회 → `/?login=success&userid=..`로 redirect → index.html이 `URLSearchParams`로 읽고 `localStorage`에 저장 → `checkLogin()`이 폼 숨기고 로그아웃 버튼 표시
- **관리 페이지**: 버튼 클릭 → `fetch()`로 서버에 요청(JSON) → 서버가 SQL 실행 후 `res.json()`으로 응답 → `innerHTML + map() + join('')`로 표를 다시 그림
- **DB 라우트 공통 순서**: ① `createConnection` 연결 → ② `execute(SQL, [값])` 실행 → ③ `end()` 종료 → ④ `res.json()` 응답, 오류는 `catch`에서 500 응답

## 참고
- `public/images`의 사진 5장은 Wikimedia Commons의 자유 라이선스 사진입니다. 출처는 아래 '이미지 출처'에 있습니다.
- 비밀번호는 강의 예제처럼 평문으로 저장합니다. 실제 서비스라면 암호화해야 합니다.
- 프로그램명·강사 이름에 작은따옴표(')를 넣으면 그 행의 [수정] 버튼이 동작하지 않습니다 (강의 예제와 같은 방식의 한계).

## 이미지 출처
모두 [Wikimedia Commons](https://commons.wikimedia.org)에서 가져와 크기만 줄였습니다.

| 파일 | 원본 | 작성자 | 라이선스 |
|---|---|---|---|
| main.jpg | [Interior of new modern gym with equipment](https://commons.wikimedia.org/wiki/File:Interior_of_new_modern_gym_with_equipment.jpg) | Shixart1985 | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| weight.jpg | [Marines' voices echo, prompt new gym hours](https://commons.wikimedia.org/wiki/File:Marines%27_voices_echo,_prompt_new_gym_hours_150927-M-AI083-067.jpg) | Lance Cpl. Jason Jimenez (미 해병대) | 퍼블릭 도메인 |
| cardio.jpg | [Devil Dog gym begins new year with new gear](https://commons.wikimedia.org/wiki/File:Devil_Dog_gym_begins_new_year_with_new_gear_120105-M-FL266-150.jpg) | Lance Cpl. Glen Santy (미 해병대) | 퍼블릭 도메인 |
| shower.jpg | [Shower room](https://commons.wikimedia.org/wiki/File:Shower_room_(5169158241).jpg) | Matt @ PEK from Taipei, Taiwan | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| trainer.jpg | [Personal training plank exercise instruction](https://commons.wikimedia.org/wiki/File:Personal_training_plank_exercise_instruction.jpg) | PTPioneer | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |

// [채점] express 모듈로 서버 작동
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();

app.use(express.static('public'));                 // public 폴더의 HTML·CSS·이미지를 주소로 바로 열어 줌
app.use(express.urlencoded({ extended: false }));  // 로그인 <form> 데이터 → req.body
app.use(express.json());                           // fetch가 보낸 JSON 데이터 → req.body

// MariaDB 설정 (password는 본인 MariaDB 비밀번호로 바꾸기)
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'gymDB'
};

// ───────── 1. 로그인 ─────────
app.post('/login', async (req, res) => {
  const { userid, password } = req.body;
  try {
    const conn = await mysql.createConnection(dbConfig);   // ① DB 연결
    const [rows] = await conn.execute(                     // ② ? 자리에 값을 넣어 실행
      'SELECT userid, username FROM members WHERE userid=? AND password=?',
      [userid, password]
    );
    await conn.end();                                      // ③ 연결 종료
    if (rows.length > 0) {                                 // ④ 결과에 따라 이동
      res.redirect('/?login=success&userid=' + encodeURIComponent(userid));
    } else {
      res.redirect('/?login=fail');
    }
  } catch (err) {
    res.status(500).send('DB 오류: ' + err.message);
  }
});

// 로그아웃: /logout 주소로 오면 홈으로 이동
app.get('/logout', (req, res) => {
  res.redirect('/');
});

// ───────── 2. 목록 ─────────
app.get('/programs', async (req, res) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.execute('SELECT * FROM programs ORDER BY id DESC');
    await conn.end();
    res.json(rows);   // [{id, name, trainer, weekday, classtime, capacity}, ...]
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ───────── 3. 추가 ─────────
app.post('/programs', async (req, res) => {
  const { name, trainer, weekday, classtime, capacity } = req.body;
  if (!name || !trainer || !weekday || !classtime || !capacity)
    return res.status(400).json({ error: '모든 칸을 입력하세요' });

  try {
    const conn = await mysql.createConnection(dbConfig);
    await conn.execute(
      'INSERT INTO programs (name, trainer, weekday, classtime, capacity) VALUES (?, ?, ?, ?, ?)',
      [name, trainer, weekday, classtime, capacity]
    );
    await conn.end();
    res.json({ message: '프로그램 추가 완료' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ───────── 4. 수정 ─────────
app.put('/programs/:id', async (req, res) => {
  const { id } = req.params;
  const { name, trainer, weekday, classtime, capacity } = req.body;
  if (!name || !trainer || !weekday || !classtime || !capacity)
    return res.status(400).json({ error: '모든 칸을 입력하세요' });

  try {
    const conn = await mysql.createConnection(dbConfig);
    await conn.execute(
      'UPDATE programs SET name=?, trainer=?, weekday=?, classtime=?, capacity=? WHERE id=?',
      [name, trainer, weekday, classtime, capacity, id]
    );
    await conn.end();
    res.json({ message: '프로그램 수정 완료' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ───────── 5. 삭제 ─────────
app.delete('/programs/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const conn = await mysql.createConnection(dbConfig);
    await conn.execute('DELETE FROM programs WHERE id=?', [id]);
    await conn.end();
    res.json({ message: '프로그램 삭제 완료' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('http://localhost:3000'));

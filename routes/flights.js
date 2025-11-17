/**
 * 과목명: 고급웹프로그래밍
 * 과제번호: 2
 * 이름: 우엔꽁빈
 * 학번: 60244072
 */

// 항공출발 정보 관리 라우터 
const path = require('path');
const fs = require('fs').promises;
const express = require('express');
const router = express.Router();
const DATA = path.join(__dirname, '..', 'data', 'flights.json');

// 로그인 상태 확인 미들웨어
function requireLogin(req, res, next) {
  if (!req.session.userId) 
    return res.redirect('/');
  next();
}
router.use(requireLogin);

// 파일에서 데이터 읽기
async function readFlights() {
  try {
    const raw = await fs.readFile(DATA, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}
// 파일에 데이터 쓰기
async function writeFlights(list) {
  await fs.writeFile(DATA, JSON.stringify(list, null, 2));
}

// GET /flights : 항공편 리스트 출력
router.get('/', async (req, res, next) => {
  try {
    const list = await readFlights();
    res.render('flights', { list, userId: req.session.userId || null });
  } catch (e) {
    next(e);
  }
});

// POST /flights : 새 항공편 등록
router.post('/', async (req, res, next) => {
  try {
    const { airline, to, gate } = req.body;
    if (!airline || !to || !gate) {
      return res.status(400).send('error', { message: 'airline, to, gate를 모두 입력하세요.' });
    }
    const list = await readFlights();
    list.push({ id: Date.now().toString(), airline, to, gate });
    await writeFlights(list);
    res.redirect('/flights');
  } catch (e) {
    next(e);
  }
});

// PUT /flights/:id : 항공편 수정
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { airline, to, gate } = req.body;
    const list = await readFlights();
    const idx = list.findIndex(x => x.id === id);
    if (idx < 0) return res.sendStatus(404);
    list[idx] = { ...list[idx], airline, to, gate };
    await writeFlights(list);
    res.sendStatus(204);
  } catch (e) {
    next(e);
  }
});

// DELETE /flights/:id : 항공편 삭제
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const list = await readFlights();
    const nextList = list.filter(x => x.id !== id);
    await writeFlights(nextList);
    res.sendStatus(204);
  } catch (e) {
    next(e);
  }
});

module.exports = router;

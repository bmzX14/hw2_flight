/**
 * 과목명: 고급웹프로그래밍
 * 과제번호: 2
 * 이름: 우엔꽁빈
 * 학번: 60244072
 */

// 로그인 및 로그아웃 기능 라우터
const express = require('express');
const router = express.Router();

// GET / : 로그인 페이지 출력
router.get('/', (req, res) => {
  // 세션에 userId가 있으면 로그인된 상태로 간주
  const userId = req.session.userId || null;
  res.render('login', { userId });
});

// POST /login : 로그인 처리
router.post('/login', (req, res) => {
  const { id, pw } = req.body;
  if (id === 'staff' && pw === '7777') {
    req.session.userId = id.trim(); // 로그인 성공 시 세션에 userId 저장
    return res.redirect('/flights');
  } else{
    return res
      .status(401)
      .send('아이디 또는 비밀번호가 올바르지 않습니다.');
  }
});

// GET /logout : 로그아웃 처리
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

module.exports = router;

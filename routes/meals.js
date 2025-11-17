/**
 * 과목명: 고급웹프로그래밍
 * 과제번호: 2
 * 이름: 우엔꽁빈
 * 학번: 60244072
 */

// 기내식 사진 업로드 라우터
const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const router = express.Router();

// 로그인 상태 확인 미들웨어
function requireLogin(req, res, next) {
  if (req.session?.userId) 
    return next();
  req.session.error = '먼저 로그인 하세요';
  req.session.redirectTo = req.originalUrl;
  return res.redirect('/');
}
router.use(requireLogin);

// 업로드 폴더 경로를 먼저 정의
const uploadDir = path.join(__dirname, '..', 'uploads');

// 폴더가 없으면 생성
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// multer 저장 설정
const storage = multer.diskStorage({
  destination(req, file, cb) { cb(null, uploadDir); },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname); // 확장자
    const base = path.basename(file.originalname, ext); // 파일명
    cb(null, `${base}-${Date.now()}${ext}`); // 파일명-타임스탬프.확장자
  }
});
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB제한  
});

// GET /meals : 업로드 폼 출력
router.get('/', (req, res) => {
  res.render('inflightmeal', { userId: req.session.userId || null, files: [], airline: '' });
});

// POST /meals/upload
router.post('/upload', upload.array('photos', 10), (req, res) => {
  const names = (req.files || []).map(f => f.filename);
  const airline = (req.body.airline || '').trim();
  res.render('inflightmeal', { userId: req.session.userId || null, files: names, airline });
});

module.exports = router;


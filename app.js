/**
 * 과목명: 고급웹프로그래밍
 * 과제번호: 2
 * 이름: 우엔꽁빈
 * 학번: 60244072
 */

const path = require('path');
const fs = require('fs');
const express = require('express');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.set('port', process.env.PORT || 3000);
// View engine: EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// ===== 미들웨어 설정 =====
// Logger
app.use(morgan('dev'));
// Static
app.use(express.static(path.join(__dirname, 'public')));
// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// Cookie & Session (로그인 상태 유지, 만료시간 10분)
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(
  session({
    resave: false,
    saveUninitialized: false,
    name: 'connect.sid',
    secret: process.env.SESSION_SECRET,
    cookie: { 
      httpOnly: true,
      secure: false,
      maxAge: 10 * 60 * 1000 } // 10 로그인 상태 유지, 만료시간 10분
    })
);



// Routers
const loginRouter = require('./routes/login');
const flightsRouter = require('./routes/flights');
const mealsRouter = require('./routes/meals');

app.use('/', loginRouter); // 로그인 관련
app.use('/flights', flightsRouter); // 항공출발 정보
app.use('/meals', mealsRouter);  // 기내식 사진 업로드

// 404
app.use((req, res, next) => {
  res.status(404).send(`${req.method} ${req.path} is not found.`);
});

// Server Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Something broke!');
});

app.listen(app.get('port'), () => {
  console.log(`http://localhost:${app.get('port')}에서 대기중`);
});

# Product Requirements Document (PRD)
**프로젝트명:** React Frontend + Express/MySQL Backend 통합 웹 애플리케이션 (`front_back`)

---

## 1. 제품 개요 (Overview)
본 프로젝트는 React 기반의 프론트엔드와 Node.js(Express) + MySQL 기반의 백엔드로 구성된 풀스택 웹 애플리케이션입니다.  
다양한 도메인(상품, 서점, 과일, 면류)에 대한 CRUD(생성, 조회, 수정, 삭제) 기능과 JWT 기반 회원 인증, 그리고 Q&A 문의 게시판 기능을 제공합니다.

### 1.1 기술 스택
- **Frontend:** React, React Router (`react-router`), Axios, Context API (`AlterContext`)
- **Backend:** Node.js, Express (Port: `9070`), CORS, `bcrypt`, `jsonwebtoken` (JWT)
- **Database:** MySQL (`green` 데이터베이스)

---

## 2. 목표 및 핵심 가치 (Goals & Objectives)
1. **직관적인 데이터 관리(CRUD):** 각 도메인별 데이터를 손쉽게 조회, 등록, 수정, 삭제할 수 있는 UI 및 RESTful API 제공
2. **실시간성 있는 상태 표시:** `AlterContext`를 활용해 상단 네비게이션 메뉴에 각 도메인별 등록 데이터 개수를 뱃지(Badge)로 시각화
3. **안전한 사용자 인증:** `bcrypt`를 이용한 비밀번호 해시 암호화 및 `JWT`(만료 시간 1시간) 기반 로그인 인증 구현
4. **고객 소통 창구 제공:** Q&A 문의 등록 및 목록 조회 기능 제공

---

## 3. 주요 기능 요구사항 (Functional Requirements)

### 3.1 공통 및 네비게이션 (`App.js`, `AlterContext.js`, `Main.js`)
- **상단 네비게이션:** Main, Goods, BookStore, Fruits, Noodle, Login, Login2, Q&A 메뉴 제공
- **알림 뱃지:** 초기 로드 시 백엔드 API를 비동기 호출하여 Goods, BookStore, Fruits, Login2(`users2`), Q&A의 데이터 개수를 조회하고 1개 이상일 경우 빨간색 원형 뱃지로 표시

### 3.2 도메인별 CRUD 관리
| 도메인 | 주요 기능 | 프론트엔드 컴포넌트 | 백엔드 API | DB 테이블 |
| :--- | :--- | :--- | :--- | :--- |
| **상품 (Goods)** | 목록 조회(`g_code` 정렬), 단건 조회, 등록(`g_code`, `g_name`, `g_cost`), 수정, 삭제 | `Goods`, `Goodscreate`, `GoodsUpdate` | `GET/POST /goods`, `GET/PUT/DELETE /goods/:g_code` | `goods` |
| **서점 (BookStore)** | 목록 조회, 단건 조회, 등록(`name`, `area1~3`, `book_cnt`, `owner_nm`, `tel_num`), 수정, 삭제 | `BookStore`, `BookStoreCreate`, `BookStoreUpdate` | `GET/POST /bookstore`, `GET/DELETE /bookstore/:code`, `PUT /bookstore/update/:code` | `book_store` |
| **과일 (Fruits)** | 목록 조회(`num` 내림차순), 단건 조회, 등록(`name`, `price`, `color`, `country`), 수정, 삭제 | `Fruits`, `FruitsCreate`, `FruitsUpdate` | `GET/POST /fruits`, `GET/PUT/DELETE /fruits/:num` | `fruits` |
| **면류 (Noodle)** | 목록 조회 (프론트엔드 등록/수정 라우트 포함) | `Noodle`, `NoodleCreate`, `NoodleUpdate` | `GET /noodle` | `noodle` |

### 3.3 회원 인증 (Authentication)
- **기본 인증 (`Login`, `Join`):**
  - 회원가입(`POST /join`): `username`, `password` 입력, `bcrypt` 해시 저장 (`users` 테이블), 중복 아이디 시 `400` 반환
  - 로그인(`POST /login`): 비밀번호 검증 후 일치 시 JWT 발급 (만료 1시간)
- **확장 인증 (`Login2`, `Join2`):**
  - 회원가입(`POST /join2`): `username`, `password`, `tel`, `email` 필수 입력, `bcrypt` 해시 저장 (`users2` 테이블)
  - 로그인(`POST /login2`): `users2` 기준 검증 후 JWT 발급 (만료 1시간)
  - 회원 목록 조회(`GET /join2`): 네비게이션 뱃지 카운트 연동

### 3.4 Q&A 문의 게시판 (`Question`, `QuestionList`)
- **문의 등록 (`POST /api/question`):** `name`, `phone`, `email`, `content` 필수 입력 검증 후 `question` 테이블에 저장
- **문의 목록 조회 (`GET /api2/question`):** 등록된 문의 내역을 `id` 내림차순으로 조회

---

## 4. 비기능 요구사항 (Non-Functional Requirements)
- **보안:**
  - 사용자 비밀번호는 평문 저장을 금지하며 `bcrypt`(saltRounds: 10)로 해시화하여 저장
  - JWT 서명 시 `SECRET_KEY` 사용 및 토큰 유효기간 `1h` 제한
- **통신 및 CORS:**
  - 프론트엔드-백엔드 간 교차 출처 요청 허용을 위해 Express `cors()` 미들웨어 적용
  - JSON 요청 바디 파싱을 위해 `express.json()` 적용
- **예외 처리 및 유효성 검사:**
  - 필수 입력값 누락 시 `400 Bad Request` 및 안내 메시지 반환
  - 미존재 데이터 조회/인증 실패 시 각각 `400` / `401`, DB 쿼리 오류 시 `500` 상태 코드 반환

---

## 5. 향후 개선 제안 (Future Enhancements)
- `Noodle` 도메인의 백엔드 `POST`, `PUT`, `DELETE` API 추가 구현
- `AlterContext`의 `trigger` 상태를 각 `useEffect` 의존성 배열에 연결하여 데이터 등록/삭제 시 뱃지 개수 즉시 갱신
- 환경 변수(`.env`)를 통한 DB 접속 정보 및 `SECRET_KEY` 분리 관리

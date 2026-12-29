import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router';
import axios from 'axios';

function Login2() {
//상태변수
const [form, setForm] = useState({
  username:'',
  password:''
})

//에러변수
const [error, setError] = useState('');

//페이지 이동용 함수
const navigate = useNavigate();

//입력폼에 입력된 값 저장할 함수
const handleChange=(e)=>{
  setForm({
    ...form,
    [e.target.name]:e.target.value
  });
}

//'로그인' 버튼 클릭시 호출될 함수
const handleSubmit= async e=>{
  e.preventDefault();

  try{ //로그인 성공시
    const res = await axios.post('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/login2', form);

    //사용자 인증이 끝나면 '토큰' 발급함
    localStorage.setItem('token', res.data.token);
    //사용자 아이디 저장
    localStorage.setItem('username', form.username)
    alert('로그인이 완료되었습니다.');
    navigate('/'); //메인으로 이동하기

  }catch(error){ //로그인 실패시
    setError('로그인 실패 : 아이디와 비밀번호를 다시 확인해주세요.')
  }
}
  return (
    <section className="login2">
      <h2>Login2 - 로그인 회원가입 폼 구현</h2>
      <p>회원가입시 '아이디', '패스워드', '이메일 주소', '연락처'까지 추가하여 구현하기</p>

      <form name="로그인" onSubmit={handleSubmit}>
        <h3>로그인</h3>
        <p>
          <label htmlFor="username">아이디 : </label>
          <input type="text"
            name="username"
            id="username"
            className="input_text"
            placeholder="아이디를 입력해주세요."
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="password">비밀번호 : </label>
          <input type="password"
            name="password"
            id="password"
            className="input_text"
            placeholder="비밀번호를 입력해주세요."
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <button type="submit" className="btn submit_btn" >로그인</button>
        </p>

        {error&&<p style={{color:'#f00'}}>{error}</p>}

        <p className="searchAndJoin">
          아이디 찾기 | 비밀번호 찾기 | <Link to="/login2/join2">회원가입</Link>
        </p>
        <br/>
        
        <h3 className="api_login">간편 가입</h3>
        <ul>
          <li className="naver_login"><img src={`${process.env.PUBLIC_URL}/images/naver_login.png`} /></li>
          <li className="kakao_login"><img src={`${process.env.PUBLIC_URL}/images/kakao_login.png`} /></li>
          <li className="google_login"><img src={`${process.env.PUBLIC_URL}/images/google_login.png`} /></li>
        </ul>
      </form>

      <h3>용어 설명</h3>
      <ul>
        <li>- express : 웹 서버 프레임워크</li>
        <li>- cors : 크로스 도메인 요청을 허용</li>
        <li>- mysql : MySQL 데이터베이스 연결을 위한 라이브러리 (npm i mysql)</li>
        <li>- bcrypt : 사용자가 입력한 패스워드를 해시 처리 (npm i bcrypt)</li>
        <li>- jsonwebtoken : JWT 토큰 생성 및 검증 (npm i jsonwebtoken)</li>
        <li>- app : Express 앱 객체 생성</li>
        <li>- port : 서버가 열릴 포트 번호 (통화하기 위한 상대방 전화번호와 같음)</li>
        <li>- SECRET_KEY : jWT 서명 시 사용할 비밀 키</li>
        <li>- express.json() : JSON형식의 요철 본문을 파싱</li>
        <li>- bcrypt.compare : 사용자가 입력한 비밀번호와 DB비밀번호 비교할 때</li>
      </ul>
      <br/><br/>

      <h3>users2 테이블 설계</h3>
      <p>
        CREATE TABLE users2(
          id int PRIMARY KEY auto_increment,
          username varchar(100) unique not null,
          password varchar(255) not null,
          email varchar(255) not null,
          tel varchar(255) not null,
          datetime timestamp not null default current_timestamp
        )
      </p>
    </section>
  )
}

export default Login2

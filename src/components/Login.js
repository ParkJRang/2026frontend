import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router';
import axios from 'axios';

function Login() {
  //상태변수
  const [form, setForm] = useState({
    username:'',
    password:''
  })

  const [error, setError] = useState(''); //에러 출력을 위한 변수
  const navigate = useNavigate();

  //2. 입력폼 입력정보 저장 함수
  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }

  //3. '로그인' 버튼 클릭시 실행되는 함수
  const handleSubmit= async e=>{
    e.preventDefault();

    try{//성공시 실행할 내용
      const res = await axios.post('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/login', form);
      //사용자 인증이 끝나면 '토큰' 발급
      localStorage.setItem('token', res.data.token);
      //사용자 인증 끝나면 '사용자 아이디' 저장
      localStorage.setItem('username', form.username);
      alert('로그인 성공');
      navigate('/')
    }catch(err){//실패시 실행할 내용
      setError('로그인 실패 : 아이디와 패스워드를 다시 확인해주세요.');
    }
  }
  return (
    <section className="login_section">
      <div className="login_form_box">
        <h2 className="title2">로그인 폼</h2>
        <form name="login" onSubmit={handleSubmit}>
          <p>
            <label htmlFor="username">아이디 : </label>
            <input 
              type="text"
              id="username"
              name="username"
              placeholder="아이디를 입력해주세요"
              onChange={handleChange}
              required
            />
          </p>
          <p>
            <label htmlFor="password">비밀번호 : </label>
            <input 
              type="password"
              id="password"
              name="password"
              placeholder="비밀번호를 입력해주세요"
              onChange={handleChange}
              required
            />
          </p>
          <p>
            <input type="submit" value="로그인" className="btn submit_btn sub_update"></input>
          </p>

          {error&&<p style={{color:"red"}}>{error}</p>}
          <p className="search_join">
            <Link to='id_search'>아이디 찾기</Link>&#10072;
            <Link to='pw_search'>비밀번호 찾기</Link>&#10072;
            <Link to='join'>회원가입</Link>
          </p>
          {/* 카카오 로그인 api서비스 */}
        </form>
      </div>
      <br/><br/><br/><br/>
      <dl>
        <dt>* 로그인 구현 전체 구성</dt>
        <dd>1. 프론트엔드(React) : 로그인 폼 작성, 로그인 버튼 클릭시 서버에 인증 요청하기</dd>
        <dd>2. 백엔드(Node.js + Express) : 로그인 처리, JWT토큰 발급하기</dd>
        <dd>3. 데이터베이스(MySQL) : DB입력/출력하기</dd>
        <dd>4. 보안 : 비밀번호는 bycrypt로 암호화되어 저장, JWT로 인증을 유지함</dd>
      </dl>

      <dl>
        <dt>1. 데이터베이스 테이블설계(member)</dt>
        <dd>
          create table users ( <br/>
            id int auto_increment primary key,      <br/>
            username varchar(100) unique not null,   <br/>
            password varchar(255) not null,           <br/>
            datetime timestamp not null default current_timestamp <br/>
          )
        </dd>
        <dt>2. 데이터 입력 테스트, 회원정보 입력하기(insert into)</dt>
        <dd>
          insert into users (username, password) values('aaa', '1234');<br/>
          insert into users (username, password) values('bbb', '2345');<br/>
          insert into users (username, password) values('ccc', '3456');<br/>
          insert into users (username, password) values('ddd', '4567');<br/>
        </dd>
        <dt>3. UI화면 설계 - 로그인/회원가입 폼 구현</dt>
        <dd></dd>
      </dl>
    </section>
  )
}

export default Login

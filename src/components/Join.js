import React, {useState} from 'react';
import axios from 'axios';

function Join() {
  //상태변수
  const [form, setForm] = useState({
    username:'',
    password:'',
    confirmPassword:''
  });

  //에러시 출력 위한 변수
  const [error, setError] = useState(''); 

  //성공시 출력 위한 함수
  const [success, setSuccess] = useState('');

  //2. 입력폼에 사용자가 입력한 내용을 변수에 담기
  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
    setError(''); //에러 초기화
    setSuccess(''); //성공 초기화
  }

  //3. '가입하기' 버튼 클릭시 유효성 검사 실행하여 모든 내용을 서버로 전송하기
  const handleSubmit= async e =>{
    e.preventDefault();

    //유효성 검사
    if(!form.username.trim()){//아이디가 없다면
      setError('아이디를 입력해주세요.')
      return;
    }
    if(form.password.length<4){//비밀번호가 4글자 미만인 경우
      setError('비밀번호를 4자 이상 입력해주세요.')
      return;
    }
    if(form.password !== form.confirmPassword){//패스워드와 패스워드 확인이 일치한지를 확인
      setError('입력하신 비밀번호가 일치하지 않습니다. 다시 한번 확인해주세요.');
      return;
    }

    //유효성검사 모두 통과시, backend 서버에 username, password 데이터 넘기기
    try{
      await axios.post('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/join', {
        username:form.username,
        password:form.password
      })

      setSuccess('회원가입이 완료되었습니다.')

      //전송 종료시 기존 입력값을 초기화
      setForm({
        username:'',
        password:'',
        confirmPassword:''
      })
    }catch(err){ //통신이 실패하면 아래 내용 출력
      setError(err.response?.data?.error || '회원가입 실패');
    }
  }
  return (
    <section>
      <h2>회원가입</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="username">아이디 : </label>
          <input 
            type="text"
            id="username"
            name="username"
            placeholder="아이디를 입력해주세요"
            value={form.username}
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
            value={form.password}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="confirmPassword">비밀번호 확인 : </label>
          <input 
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="입력하신 비밀번호를 다시 한번 입력해주세요"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <button type="submit" className="btn submit_btn">회원가입</button>
        </p>
        
        {/* 회원가입시 에러가 나면 빨강색으로 문자 출력 */}

        {error&&<p style={{color:"#f00"}}>{error}</p>}

        {/* && 조건부 렌더링 공식 : 조건에 맞으면 실행 */}

        {/* 회원가입 성공시 초록색 문자 출력 */}
        {success&& <p style={{color:"#0f0"}}>{success}</p>}
      </form>
    </section>
  )
}

export default Join

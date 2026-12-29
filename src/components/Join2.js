import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import {AlterContext} from '../AlterContext';

function Join2() {
  //상대변수
  const [form, setForm] = useState({
    username:'',
    password:'',
    pwConfirm:'',
    telNum:'',
    email:''
  })
  //context변수
  const {setJoin2Count, triggerRefresh} = useContext(AlterContext)
  //회원가입 실패시 에러 변수
  const [error, setError] = useState(''); 
  //회원가입 성공시 출력할 변수
  const [success, setSuccess] = useState('');


  //입력폼에 입력데이터 저장할 함수
  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  }

  //'회원가입' 버튼 클릭시 호출될 함수
  const handleSubmit= async e =>{
    e.preventDefault(); //새로고침 방지

    //유효성검사 - 비밀번호와 비밀번호 확인의 입력값이 같은지 확인
    if(form.password !== form.pwConfirm){
      setError('비밀번호가 일치하지 않습니다. 비밀번호 확인란을 다시 입력해주세요.')
      return;
    }

    //backend서버측에 post방식으로 데이터값 전달
    try{ //성공시 출력내용
      await axios.post('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/join2', {
        username:form.username,
        password:form.password,
        email:form.email,
        tel:form.telNum
      });
      setSuccess('회원가입이 완료되었습니다.')
      setForm({ //회원가입 완료시 기존 입력폼 초기화
        username:'',
        password:'',
        pwConfirm:'',
        telNum:'',
        email:''
      })
      //혹은 navigate를 통해 로그인 화면등으로 이동하는 방식을 쓰기도 함
    }catch{ //실패시 출력내용
      setError('회원가입 실패 : 아이디가 이미 존재하거나, 서버 오류입니다.')
    }
  }

  //Context용 회원가입 데이터 조회하기
  const loadData=()=>{
    axios.get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/join2')
    .then(res=>setJoin2Count(res.data.length))
    .catch(err=>console.log(err))
  }
  //useEffect를 통해 한번만 가져오기
  useEffect(()=>{
    loadData();
  }, [triggerRefresh])

  //'가입취소' 버튼 클릭시 모든 변수값 초기화
  const onSubmitReset=(e)=>{
    e.preventDefault();
    setForm({
      username:'',
      password:'',
      password:'',
      telNum:'',
      email:''
    })
  }

  return (
    <section className="join2">
      <h2 className="title2">Join2</h2>
      <form name="회원가입" onSubmit={handleSubmit}>
        <p>
          <label htmlFor="username">아이디 : </label>
          <input type="text" 
            name="username"
            id="username"
            placeholder="아이디를 입력해주세요."
            onChange={handleChange}
            value={form.username}
            required
          />
        </p>

        <p>
          <label htmlFor="password">비밀번호 : </label>
          <input type="password" 
            name="password"
            id="password"
            placeholder="비밀번호를 입력해주세요."
            onChange={handleChange}
            value={form.password}
            required
          />
        </p>

        <p>
          <label htmlFor="pwConfirm">비밀번호 확인 : </label>
          <input type="password" 
            name="pwConfirm"
            id="pwConfirm"
            placeholder="비밀번호를 다시 한번 입력해주세요."
            onChange={handleChange}
            value={form.pwConfirm}
            required
          />
        </p>

        <p>
          <label htmlFor="telNum">연락처 : </label>
          <input type="tel" 
            name="telNum"
            id="telNum"
            placeholder="000-0000-0000"
            onChange={handleChange}
            value={form.telNum}
            required
          />
        </p>

        <p>
          <label htmlFor="email">이메일 주소 : </label>
          <input type="email" 
            name="email"
            id="email"
            placeholder="example@domain.com"
            onChange={handleChange}
            value={form.email}
            required
          />
        </p>

        <button type="submit" className="btn submit_btn sub_update join2_submit">회원가입</button>
        &nbsp;
        &nbsp;
        &nbsp;
        <button type="reset" className="btn submit_btn sub_post join2_reset" onClick={onSubmitReset}>가입취소</button>

        {/* 회원가입 실패일 경우 나오는 문구 */}
        {error&&<p style={{color:'#f00'}}>{error}</p>}

        {/* 회원가입 성공일 경우 나오는 문구 */}
        {success&&<p style={{color:'#00f'}}>{success}</p>}
      </form>
    </section>
  )
}

export default Join2

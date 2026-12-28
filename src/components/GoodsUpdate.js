import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {useNavigate, useParams} from 'react-router';

function GoodsUpdate() {
  //1. 상태값 관리를 위한 함수
  const {g_code} = useParams(); //백엔드에서 받아온 파라미터값
  const [form, setForm] = useState({ //수정될 사항의 초기 빈값
    g_code:'',
    g_name:'',
    g_cost:''
  });

  //navigate변수 - 주소간 이동을 위한 함수
  const navigate = useNavigate();

  //2. 사용자가 선택한 데이터를 backend에서 조회하여 가져오기
  useEffect(()=>{
    axios.get(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/goods/${g_code}`)
    .then(res=>{
      console.log('서버 응답 값 : ', res.data);
      //배열
      if(Array.isArray(res.data)){
        setForm(res.data[0])
      }else{
        setForm(res.data);
      }
    })
    .catch(err=>console.log('조회 오류', err));
  },[g_code])

  //3. 사용자가 입력폼에 입력을 하면 저장되는 함수
  const handleChange=(e)=>{
    setForm({
      ...form,//기존 배열값에 새로운 값 추가
      [e.target.name]:e.target.value
    })
  }

  //4. 사용자가 수정버튼 클릭시 해당 값을 backend에 넘기기 위한 함수 
  const handleSubmit=(e)=>{
    e.preventDefault();//새로고침 막기

    //비동기 함수로 backend에 자료 넘겨서 답장 받기
    axios.put(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/goods/${g_code}`, {
      g_name:form.g_name, //상품명
      g_cost:form.g_cost  //상품가격
    })
    .then(()=>{
      alert('상품정보 수정이 완료되었습니다.');
      navigate('/goods'); //상품목록 페이지로 이동하기
    })
    .catch(err=>console.log(err)) //상품등록 실패시 콘솔모드에 에러 출력
  }
  return (

    <>
      <section>
        <h2>Goods DB 기존 데이터 수정을 위한 페이지</h2>
        <form name="상품정보 수정" onSubmit={handleSubmit}>
          <p>
            <label htmlFor="g_code">상품코드</label>
            <input type="text" name="g_code" id="g_code"
              value={form.g_code} readOnly
            />
          </p>

          <p>
            <label htmlFor="g_name">상품명</label>
            <input type="text" name="g_name" id="g_name"
              value={form.g_name} onChange={handleChange} required
          />
          </p>

          <p>
            <label htmlFor="g_cost">가격</label>
            <input type="number" name="g_cost" id="g_cost"
              value={form.g_cost} onChange={handleChange}required
            />
          </p>

          <button type="submit" className="btn submit_btn sub_update">변경사항 수정</button>
        </form>
      </section>
    </>
  )
}

export default GoodsUpdate

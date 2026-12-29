import React, {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router';
import axios from 'axios';

function FruitsUpdate() {
  //사용자가 수정할 데이터가 몇번째 데이터인지를 알기 위해 num값 가져오기
  const {num} = useParams();

  //db에서 데이터 받아와서 출력할 값 담을 함수
  const [form, setForm] = useState({
    num:'',
    name:'',
    price:'',
    color:'',
    country:''
  });

  //navigate변수 - 주소간 이동을 위한 함수
  const navigate = useNavigate();

  //db에서 데이터 가져와서 비동기 방식으로 한번만 조회하기
  useEffect(()=>{
    axios.get(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/fruits/${num}`)
    //조회 성공시
    .then(res=>{
      console.log('서버 응답 값 : ', res.data);
      //배열
      if(Array.isArray(res.data)){
        setForm(res.data[0]);
      }else{
        setForm(res.data);
      }
    })
    //조회 실패시
    .catch(err => console.log('조회 오류', err));
  },[num])

  //입력된 값 저장할 함수
  const fruitsChange =(e)=> {
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }

  //'변경사항 수정' 버튼 클릭시 호출될 함수
  const fruitsSubmit =(e)=> {
    e.preventDefault();

    //비동기 함수로 backend에 자료 넘겨서 답장 받기
    axios.put(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/fruits/${num}`, {
      name:form.name,
      price:form.price,
      color:form.color,
      country:form.country
    })
    .then(()=>{
      alert('상품정보 수정이 완료되었습니다.');
      navigate('/fruits');//상품목록 페이지로 이동
    })
    .catch(err=>console.log(err))//상품등록 실패시 콘솔모드에 에러 출력
  }
  return (
    <section>
      <h2>Fruits DB Update를 위한 페이지</h2>
      <form name="상품수정" onSubmit={fruitsSubmit}>
        <div>
          <label htmlFor="fruitsNumUpdate">상품코드 : </label>
          <input 
            type="number"
            name="num"
            value={form.num}
            id="fruitsNumUpdate"
            readOnly
          />
        </div>
        <div>
          <label htmlFor="fruitsNameUpdate">상품명 : </label>
          <input 
            type="text"
            name="name"
            id="fruitsNameUpdate"
            value={form.name}
            onChange={fruitsChange}
            required
          />
        </div>
        <div>
          <label htmlFor="fruitsPriceUpdate">가격 : </label>
          <input 
            type="number"
            name="price"
            id="fruitsPriceUpdate"
            value={form.price}
            onChange={fruitsChange}
            required
          />
        </div>
        <div>
          <label htmlFor="fruitsColorUpdate">색상 : </label>
          <input 
            type="text"
            name="color"
            id="fruitsColorUpdate"
            value={form.color}
            onChange={fruitsChange}
            required
          />
        </div>
        <div>
          <label htmlFor="fruitsCountryUpdate">원산지 : </label>
          <input 
            type="text"
            name="country"
            id="fruitsCountryUpdate"
            value={form.country}
            onChange={fruitsChange}
            required
          />
        </div>
        <button type="submit" className="btn submit_btn sub_update">변경사항 수정</button>
      </form>
    </section>
  )
}

export default FruitsUpdate

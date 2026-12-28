import React, {useState} from 'react';
import {useNavigate} from 'react-router';
import axios from 'axios';


function FruitsCreate() {
  //입력할 데이터 관리를 위한 함수
  const [form, setForm] = useState({
    name:'',
    price:'',
    color:'',
    country:''
  })

  //'상품등록' 완료시 목록페이지로 넘어갈 navigate함수
  const navigate = useNavigate();

  //각 입력폼 데이터 입력시 값을 저장할 함수
  const fruitsChange=(e)=>{
    const {name, value} = e.target //입력값의 데이터 타입이 문자/숫자 혼재되어 있을 경우 e.target.value나 e.target.name을 쓸 수 없음
    setForm((prev)=>({
      ...prev,
      //삼항조건연산자를 사용하여 숫자 값이 들어가야 할 데이터 형식을 숫자 데이터로 변경
      [name]:name === 'price'?Number(value):value
    }))
  }

  //'상품등록' 버튼 클릭시 호출되는 함수
  const fruitsSubmit=(e)=>{
    e.preventDefault();

    //비동기 함수로 backend에 자료 넘겨서 답장 받기
    axios.post('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/fruits', form)
    //연결 성공시
    .then(()=>{
      alert('상품 등록이 완료되었습니다.');
      navigate('/fruits');//상품등록 후 다시 상품목록 페이지로 이동
    })
    //연결 실패시
    .catch((err)=>{
      alert('상품 등록이 실패하였습니다.');
      console.log(err); //상품 등록 실패 에러문구 콘솔창에 출력
    })

  }
  return (
    <section>
      <h2>Fruits DB 상품등록을 위한 페이지</h2>
      <form name="상품등록" onSubmit={fruitsSubmit}>
        <div>
          <label htmlFor="fruitName">상품명 : </label>
          <input
            type="text"
            name="name"
            id="fruitName"
            value={form.name}
            onChange={(e)=>fruitsChange(e)}
            required
          />
        </div>
        <div>
          <label htmlFor="fruitPrice">가격 : </label>
          <input
            type="number"
            name="price"
            id="fruitPrice"
            value={form.price}
            onChange={fruitsChange}
            required
          />
        </div>
        <div>
          <label htmlFor="fruitColor">색상 : </label>
          <input
            type="text"
            name="color"
            id="fruitColor"
            value={form.color}
            onChange={fruitsChange}
            required
          />
        </div>
        <div>
          <label htmlFor="fruitCountry">원산지 : </label>
          <input
            type="text"
            name="country"
            id="fruitCountry"
            value={form.country}
            onChange={fruitsChange}
            required
          />
        </div>

        <button type="submit" className="btn submit_btn sub_post">상품 등록</button>
      </form>
    </section>
  )
}

export default FruitsCreate

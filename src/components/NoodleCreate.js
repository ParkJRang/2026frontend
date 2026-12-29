import React, {useState, useEffect} from 'react';
import {useNavigate} from 'react-router';
import axios from 'axios';

function NoodleCreate() {
  //상태변수
  const [form, setForm] = useState({
    name:'',
    company:'',
    kind:'',
    price:'',
    e_date:'',
  });
  
  const navigate = useNavigate();

  //입력폼에서 입력된 데이터 저장할 함수
  const noodleChange=(e)=>{
    const {name, value} = e.target;
    setForm(prev=>({
      ...prev,
      [name]:value
    }))
  }

  //'상품등록'버튼 클릭시 호출되어 db로 저장된 입력 데이터 보낼 함수
  const noodleSubmit=(e)=>{
    e.preventDefault();
    //backend에 자료 넘겨서 데이터 수령
    axios.post('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/noodle', form)
    .then(()=>{
      alert('상품 등록이 완료되었습니다.');
      navigate('/noodle');
    })
    .catch(err=>console.log(err))
  }
  return (
    <section>
      <h2>Noodle DB 상품등록을 위한 페이지</h2>
      <form name="상품등록" onSubmit={noodleSubmit}>
        <div>
          <label htmlFor="noodleName">상품명 : </label>
          <input 
            type="text"
            name="name"
            id="noodleName"
            value={form.name}
            onChange={noodleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="noodleCompany">제조사 : </label>
          <input 
            type="text"
            name="company"
            id="noodleCompany"
            value={form.company}
            onChange={noodleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="noodleKind">종류 : </label>
          <input 
            type="text"
            name="kind"
            id="noodleKind"
            value={form.kind}
            onChange={noodleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="noodlePrice">가격 : </label>
          <input 
            type="number"
            name="price"
            id="noodlePrice"
            value={form.price}
            onChange={noodleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="noodleEDate">유통기한 : </label>
          <input 
            type="date"
            name="e_date"
            id="noodleEDate"
            value={form.e_date}
            onChange={noodleChange}
            required
          />
        </div>
        <button type="submit" className="btn Submit_btn sub_post">신규 상품 등록</button>
      </form>
    </section>
  )
}

export default NoodleCreate

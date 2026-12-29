import React, {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router';
import axios from 'axios';

function NoodleUpdate() {
  //1. 상태변수
  const {num} = useParams(); //백엔드에서 파라미터값 받아오기

  const [form, setForm] = useState({
    num:'',
    name:'',
    company:'',
    kind:'',
    price:'',
    e_date:''
  });

  const navigate = useNavigate();

  //2. 사용자가 선택한 데이터를 backend에서 조회하여 가져오기
  useEffect(()=>{
    axios.get(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/noodle/${num}`)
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
  },[num])

  //3. 사용자가 입력폼에 입력을 하면 저장되는 함수
  const noodleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }

  //4. 사용자가 수정버튼 클릭시 해당 값을 backend에 넘기기 위한 함수
  const noodleSubmit=(e)=>{
    e.preventDefault();

    //비동기 함수로 backend에 자료 넘겨서 답장 받기
    axios.put(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/noodle/${num}`,{
      num:form.num,
      company:form.company,
      kind:form.kind,
      price:form.kind,
      e_date:form.e_date
    })
    .then(()=>{
      alert('상품정보 수정이 완료되었습니다.');
      navigate('/noodle');
    })
    .catch(err=>console.log(err))
  }
  return (
    <section>
      <h2>Noodle DB 데이터 수정을 위한 페이지</h2>
      <form name="상품정보 수정" onSubmit={noodleSubmit}>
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
        <button type="submit" className="btn submit_btn sub_update">변경사항 수정</button>
      </form>
    </section>
  )
}

export default NoodleUpdate

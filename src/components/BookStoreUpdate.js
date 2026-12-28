import React, {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router';
import axios from 'axios';

function BookStoreUpdate() {
  //사용자가 수정할 데이터가 몇번째인지를 알기 위해 code값 가져오기
  const {code} = useParams();

  //db에서 데이터 받을 상태변수
  const [form, setForm] = useState({
    code:'',
    name:'',
    area1:'',
    area2:'',
    area3:'',
    book_cnt:'',
    owner_nm:'',  
    tel_num:''
  });

  //navigate변수 - 주소간 이동을 위한 함수
  const navigate = useNavigate();

  //db에서 데이터를 비동기 방식으로 조회하여 가져오기
  useEffect(()=>{
    axios.get(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/bookstore/${code}`)
    .then(res=>{
      console.log('서버 응답 값 : ', res.data);
      //배열
      if(Array.isArray(res.data)){
        setForm(res.data[0]);
      }else{
        setForm(res.data);
      }
    })
    .catch(err => console.log('조회 오류', err));
  },[code])

  //입력폼에 데이터 입력되면 저장되도록 하는 함수
  const handleChange =(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }

  //'변경사항 저장' 버튼 클릭시 해당 값을 backend로 넘기는 함수
  const handleSubmit=(e)=>{
    e.preventDefault();

    //비동기 함수로 backend에 자료 넘겨서 답장 받기
    axios.put(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/bookstore/update/${code}`, {
      name:form.name,
      area1:form.area1,
      area2:form.area2,
      area3:form.area3,
      book_cnt:form.book_cnt,
      owner_nm:form.owner_nm,
      tel_num:form.tel_num
    })
    .then(()=>{
      alert('상품정보 수정이 완료되었습니다.');
      navigate('/bookstore'); //상품목록 페이지로 이동하기
    })
    .catch(err=>console.log(err)) //상품등록 실패시 콘솔모드에 에러 출력
  }
  return (
    <>
      <section>
        <h2>Bookstore DB 기존 데이터 수정을 위한 페이지</h2>
        <form name="상품등록" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="code">상품코드 : </label>
            <input 
              type="nubmer" 
              name="code" 
              id="code"
              value={form.code}
              readOnly
            />
          </div>
          <div>
            <label htmlFor="name">서점명 : </label>
            <input 
              type="text" 
              name="name" 
              id="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="area1">지역1(시) : </label>
            <select 
              name="area1" 
              id="area1"
              value={form.area1}
              onChange={handleChange}
              required
            >
              <option value="">지역1을 선택하세요.</option>
              {/* 첫 항목의 value는 무조건 빈값 */}
              <option value="서울">서울</option>
              <option value="경기">경기</option>
              <option value="경남">경남</option>
              <option value="광주">광주</option>
              <option value="강원">강원</option>
              <option value="대전">대전</option>
              <option value="대구">대구</option>
              <option value="부산">부산</option>
              <option value="제주도">제주도</option>
            </select>
          </div>
          <div>
            <label htmlFor="area2">지역2(구) : </label>
            <select 
              name="area2" 
              id="area2"
              value={form.area2}
              onChange={handleChange}
              required
            >
              <option value="">지역2를 선택하세요.</option>
              <option value="서초">서초</option>
              <option value="성남">성남</option>
              <option value="남구">남구</option>
              <option value="창원">창원</option>
              <option value="서귀포">서귀포</option>
              <option value="수영">수영</option>
              <option value="경기">경기</option>
            </select>
          </div>
          <div>
            <label htmlFor="area3">지역3(동/읍/면) : </label>
            <select 
              name="area3" 
              id="area3"
              value={form.area3}
              onChange={handleChange}
              required
            >
              <option value="">지역3을 선택하세요.</option>
              <option value="방배">방배</option>
              <option value="청담">청담</option>
              <option value="구기">구기</option>
              <option value="인사">인사</option>
              <option value="명동">명동</option>
              <option value="익선">익선</option>
              <option value="삼청">삼청</option>
            </select>
          </div>
          <div>
            <label htmlFor="book_cnt">주문수량 : </label>
            <input 
              type="number" 
              name="book_cnt" 
              id="book_cnt"
              value={form.book_cnt}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="owner_nm">주문자 : </label>
            <input 
              type="text" 
              name="owner_nm" 
              id="owner_nm"
              value={form.owner_nm}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="tel_num">전화번호 : </label>
            <input 
              type="tel" 
              name="tel_num" 
              id="tel_num"
              value={form.tel_num}
              onChange={handleChange}
              placeholder="02-1234-5678"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn submit_btn sub_post"
          >
            변경사항 저장
          </button>
        </form>
      </section>
    </>
  )
}

export default BookStoreUpdate

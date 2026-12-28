import React, {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router';

function BookStoreCreate() {
  //1. 상태값 관리를 위한 함수
  const [form, setForm] = useState({
    name:'',
    area1:'',
    area2:'',
    area3:'',
    book_cnt:0,
    owner_nm:'',
    tel_num:''
  })
  //url주소 관리를 위한 변수
  const navigate = useNavigate();

  //2. 사용자가 값 입력폼에 입력시 값을 저장할 함수
  const handleChange=(e)=>{
    const {name, value} = e.target; //입력값 변수, 데이터 타입이 문자/숫자 혼재되어 있는 경우 e.target.value나 e.target.name을 쓸 수 없음
    setForm((prev)=>({
      ...prev,
      //삼항조건연산자를 사용하여 값이 book_cnt일 경우에만 숫자형으로 변환
      [name]:name ==='book_cnt'?Number(value):value
    }));
  }

  //3. 사용자가 '상품등록' 버튼 클릭시 호출되는 함수
  const handleSubmit=(e)=>{
    e.preventDefault(); //새로고침 막기
    //비동기 함수로 backend에 자료 넘겨서 답장 받기
    axios.post('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/bookstore', form)
    .then(()=>{//연결 성공시
      alert('상품 등록이 완료되었습니다.');
      navigate('/bookstore'); //상품목록 페이지로 이동하기
    })
    .catch((err)=>{//연결 실패시
      console.log(err)//상품등록 실패시 콘솔모드에 에러 출력
      alert('상품 등록이 실패하였습니다.');
    })
  }
  return (
    <>
      <section>
        <h2>Bookstore 상품등록을 위한 페이지</h2>
        <form name="상품등록" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">서점명 : </label>
            <input type="text" name="name" id="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="area1">지역1(시) : </label>
            <select name="area1" id="area1"
              value={form.area1}
              onChange={handleChange}
              required
            >
              <option value="">지역을 선택하세요.</option>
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
            <select name="area2" id="area2"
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
            <select name="area3" id="area3"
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
            <input type="number" name="book_cnt" id="book_cnt"
              value={form.book_cnt}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="owner_nm">주문자 : </label>
            <input type="text" name="owner_nm" id="owner_nm"
              value={form.owner_nm}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="code">전화번호 : </label>
            <input type="tel" name="tel_num" id="tel_num"
              value={form.tel_num}
              onChange={handleChange}
              placeholder="02-1234-5678"
              required
            />
          </div>

          <button type="submit" className="btn submit_btn sub_post">신규 상품 등록</button>
        </form>
      </section>
    </>
  )
}

export default BookStoreCreate

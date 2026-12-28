import React,{useState, useContext} from 'react';
import {useNavigate} from 'react-router';
import axios from 'axios';
import QuestionList from './QuestionList';
import {AlterContext} from '../AlterContext';

function Question() {
  //상태변수
  const [formData, setFormData] =  useState({
    name:'',
    phone:'',
    email:'',
    content:'',
  });
  const [agree, setAgree] = useState(false); //기본값 미체크
  const {triggerRefresh} = useContext(AlterContext)
  const navigate = useNavigate();

  //입력폼에 데이터 입력시 입력데이터 저장 함수
  const handleChange=(e)=>{
    const {name, value} = e.target;
    setFormData(prev=>({
      ...prev,
      [name]:value
    }))
    // setFormData({
    //   [e.target.name]:e.target.value
    // })
  }

  //'문의하기' 버튼 클릭시 호출되어 저장한 입력값을 backend서버로 보내는 함수
  const handleSubmit=(e)=>{
    e.preventDefault()//새로고침 방지
    //체크박스 동의 되었는지 유효성검사
    if(!agree){//미체크시
      alert('개인정보처리 방침에 동의해주세요.');
      return;
    }

    //체크박스 동의 여부 체크 후, backend서버에 비동기 방식으로 데이터 전송
      axios.post(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/api/question`, formData)
      .then(()=>{//전송 성공시
        alert('문의사항이 접수되었습니다.');
        setFormData({//문의하기 성공시 입력값 초기화
          name:'',
          phone:'',
          email:'',
          content:''
        });
        // navigate('/question');//문의접수 완료되면 해당 경로의 페이지로 이동
        setAgree(false);
        triggerRefresh();
      })
      .catch(//전송 실패시
        err=>console.log(err) //에러 출력하기
      )}

  return (
    <div>
      <section>
        <h2>Question</h2>
        <form className="qna_form" onSubmit={handleSubmit}>
          <h3>정성을 다해 답변을 해드리겠습니다.</h3>
          <div className="qna">
            <div className="left_form">
              <p>
                <label htmlFor="name">성함</label>
                <input type="text" 
                  id="name"
                  name="name"
                  value={formData.name}
                  placeholder="성함을 입력해주세요."
                  onChange={handleChange}
                  required
                />
              </p>
              <p>
                <label htmlFor="phone">연락처</label>
                <input type="number" 
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  placeholder="예) 01012345678"
                  onChange={handleChange}
                  required
                />
              </p>
              <p>
                <label htmlFor="email">이메일</label>
                <input type="email" 
                  id="email"
                  name="email"
                  value={formData.email}
                  placeholder="이메일 주소를 입력해주세요."
                  onChange={handleChange}
                  required
                />
              </p>
            </div>
            <div className="right_form">
              <p>
                <label htmlFor="qna">문의 내용</label>
                <br/>
                <textarea
                  cols="30" rows="10"
                  name="content"
                  value={formData.content}
                  placeholder="문의 내용을 입력해주세요."
                  onChange={handleChange}
                  required
                ></textarea>
              </p>
            </div>

            {/* 체크박스 + submit버튼 */}
            <div className="button_box">
              <div className="checkbox_wrap">
                <input type="checkbox"
                  id="agree"
                  name="agree"
                  checked={agree}
                  onChange={(e)=>setAgree(e.target.checked)}
                />
                <label htmlFor="agree">개인정보처리 방침에 동의합니다</label>
              </div>
              <button type="submit">문의하기</button>
            </div>
          </div>
        </form>
      </section>
      <section>
        <QuestionList/>
      </section>
    </div>
  )
}

export default Question

import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import {AlterContext} from '../AlterContext';

function QuestionList() {
  //상태변수
  //조회해서 가져올 데이터 변수
  const [data, setData] = useState([]);
  const {setQuestionCount, triggerRefresh} = useContext(AlterContext);

  //오늘 날짜 출력하는 변수
  const today = new Date().toLocaleDateString('Ko-KR');
  
  //페이지번호 초기값
  const [currentPage, setCurrentPage] = useState(1);
  //한 페이지당 5개씩 출력하기
  const itemPerPage = 5;

  //문의하기 db에 등록된 글 조회하여 가져오기
  const loadData =()=>{
    axios.get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/api2/question')
    .then(res=>{
      setData(res.data);
      setQuestionCount(res.data.length);
    })
    .catch(err=>console.log(err))
  }

  //현재 컴포넌트 실행시 한 번만 데이터 불러오기
  useEffect(()=>{
    loadData();
  },[triggerRefresh])

  //날짜 데이터에서 시간을 제외한 날짜만 표시하는 함수
  const formatDate=(date)=>{
    const ex = new Date(date);
    return ex.toLocaleDateString('Ko-KR'); //국내 기준으로 날짜만 표시해줌
  }

  //페이지 번호 나오게 하기
  const indexOfLast = currentPage * itemPerPage;
  const indexOfFirst = indexOfLast - itemPerPage;

  //각 페이지 해당하는 데이터만 잘라내기
  const currentItems = data.slice(indexOfFirst, indexOfLast);

  //전체 페이지수 계산
  const totalPage = Math.ceil(data.length/itemPerPage);

  //시작번호와 끝번호 설정
  let startPage = 1;
  let lastPage = Math.min(totalPage-startPage);

  //페이지 번호 배열
  const pageNumbers = Array.from({length:lastPage - startPage +2}, (_, i)=>startPage+i);
  
  //글자수가 'length'만큼 초과시 생략기호 만드는 함수
  const sliceText =(text, length)=>{
    const contentText = String(text);
    if(contentText.length <= length) return contentText;
    return `${contentText.slice(0, length)}...`;
  }

  return (
    <section>
      <h2>관리자 페이지 - 문의하기</h2>
      <div className="tableBox">
        <table className="questionTable">
          <thead>
            <tr>
              <th>No</th>
              <th>이름</th>
              <th>연락처</th>
              <th>이메일</th>
              <th>문의내용</th>
              <th>접수일</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map(data=>(
              <tr key={data.id}>
                <td>{data.id}</td>
                <td>{data.name}</td>
                <td>{data.phone}</td>
                <td>{data.email}</td>
                <td className="qlContent">
                  {/* 조건부 렌더링 공식을 사용하여
                      현재 날짜인 경우에만 'new' 아이콘 삽입

                      조건부렌더링 => 조건식&&참인값
                      삼항조건연산자 => 조건식?참값:거짓값;
                  */}
                  {/* 현재 날짜를 구해서 가져와야  */}
                  {sliceText(data.content, 20)}
                  {formatDate(data.date)===today&&(<img src={`${process.env.PUBLIC_URL}/images/newIcon.gif`} alt="신규글 아이콘" className="newIcon"/>)}
                </td>
                <td>{formatDate(data.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* 페이지네이션 */}
        <div className="qlPaginationBox">
          {/* 이전 버튼 */}
          {currentPage>1?<button className="prevButton" onClick={()=>setCurrentPage(currentPage-1)}>이전</button>:<button className="prevButton deactiveButton">이전</button>}

          {/* 페이지 넘버 */}
          {pageNumbers.map(number=>(
            <div className="qlPagination"
              style={{
                backgroundColor:currentPage === number&&'#4caf50',
                color:currentPage === number&&'#fff'
              }}
              onClick={()=>setCurrentPage(number)}
              key={number}
            >
              {number}
            </div>
          ))}

          {/* 다음 버튼 */}
          {currentPage<totalPage?<button className="nextButton" onClick={()=>setCurrentPage(currentPage+1)}>다음</button>:<button className="nextButton deactiveButton">다음</button>}
        </div>
        {/* 검색품 */}
        <div className="qlSearchBox">
          <div>
            <input 
              type="text"
              placeholder="검색하실 내용을 입력해주세요."
            />
            <button>검색</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuestionList

import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router';
import {AlterContext} from '../AlterContext';

function BookStore() {
  //json 데이터값, url주소값 변수
  const [data2, setData2] = useState([]); //초기값 = 빈 배열, json데이터 파일 담을 변수
  const {setBookstoreCount} = useContext(AlterContext); 
  const navigate2 = useNavigate(); //url주소 가져오기 위한 변수

  //현재 페이지 값 변수
  const [currentPage, setCurrentPage] = useState(1); //페이지 초기값
  const itemPerPage = 7; //페이지당 표시되는 데이터 수

  //페이지 번호 출력 => 30/7 = 4 ...2 => 총 5개 페이지 필요
  //페이지에 표시되는 데이터의 마지막 인덱스값 변수
  const indexOfLast = currentPage * itemPerPage;
  //페이지 표시되는 데이터의 첫 인덱스값 변수
  const indexOfFirst = indexOfLast - itemPerPage;
  //data2 배열 중 현재 페이지에 해당하는 부분만 잘라내서 가져오기
  const currentItems = data2.slice(indexOfFirst, indexOfLast);

  //전체 페이지 수 구하기
  const totalPage = Math.ceil(data2.length/itemPerPage);

  //시작번호와 끝번호 계산
  let startPage = Math.max(1, currentPage-2);
  let lastPage = Math.min(totalPage, startPage+2);

  //페이지 번호 배열
  const pageNumbers = Array.from({length:lastPage - startPage +1}, (_,i)=>startPage+i)

  //1. 상품 리스트 조회하기(출력)
  const loadData2 =()=>{
    axios
      .get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/bookstore')
      //요청 성공시
      .then(res=>{
        setData2(res.data);
        setBookstoreCount(res.data.length);
      })
      //요청 실패시
      .catch(err=>console.log(err))
  }
  //2. useEffect로 loadData한번만 불러오기
  useEffect(()=>{
    loadData2();
  },[])

  //삭제 위한 함수
  const deleteData2=(code)=>{ //매개변수로 code값 받음
    if(window.confirm('정말로 삭제하시겠습니까?')){
      axios //서버에 delete 쿼리 전송
      .delete(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/bookstore/${code}`)
      //성공일때
      .then(()=>{
        alert('데이터가 성공적으로 삭제되었습니다.');
        loadData2(); //데이터 삭제가 이루어진 목록을 다시 갱신
      })
      //실패일때
      .catch(err=>console.log(err))
    }
  }
  return (
    <>
      <section>
        <h2>2. BookStore DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>
        <p>* MySQL DB에 있는 자료를 출력(SELECT)하고, 자료입력(INSERT), 삭제(DELETE), 수정(UPDATE),하기를 실습 응용</p>
        <br/>

        <h3>기능 추가 사항</h3>
        <ol>
          <li>1. create메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함</li>
          <li>2. update메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함</li>
          <li>3. delete메뉴 : 해당 id값에 일치하는 자료 삭제 요청(axios.delete)</li>
          <li>4. 삭제 후 목록을 다시 불러옴(자동갱신)</li>
          <li>5. 페이지네이션(Pagination)</li>
          <li>6. 글등록, 삭제시 해당 상태값을 불러와 ConText표시하기</li>
        </ol>
        <table>
          <caption>BookStore DB입력/출력/삭제/수정</caption>
          <thead>  
            <tr>
              <th>상품코드</th>
              <th>서점명</th>
              <th>지역1</th>
              <th>지역2</th>
              <th>지역3</th>
              <th>주문수량</th>
              <th>주문자</th>
              <th>전화번호</th>
              <th>편집</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((item)=>(
              <tr key={item.code}>
                <td>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.area1}</td>
                <td>{item.area2}</td>
                <td>{item.area3}</td>
                <td>{Number(item.book_cnt).toLocaleString()}</td>
                <td>{item.owner_nm}</td>
                <td>{item.tel_num}</td>
                <td>
                  <button className="btn update_btn" onClick={()=>navigate2(`/bookstore/${item.code}`)}
                  >수정</button>&nbsp;
                  <button className="btn del_btn" onClick={()=>deleteData2(item.code)}>삭제</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <button className="submit_btn btn"
            onClick={()=>navigate2('/bookstorecreate')}
          >상품등록</button>
        </div>
        
        {/* 페이지네이션 + 이전/다음 버튼 */}
        <div className="bookStorePagination">
          {/* 이전버튼 */}
          {currentPage>1?
          <button
            onClick={()=>setCurrentPage(currentPage-1)}
            style={{
              marginRight:'5px',
              backgroundColor:'#f0f0f0',
              color:'#000',
              padding:'2px 8px',
              border:'1px solid #ccc',
              borderRadius:'4px',
              cursor:'pointer',
            }}
          >이전</button>:<button
            style={{
              marginRight:'5px',
              backgroundColor:'#f0f0f0',
              color:'#000',
              padding:'2px 8px',
              border:'1px solid #ccc',
              borderRadius:'4px',
              filter:'opacity(60%)',
            }}
          >이전</button>}
          
          {/* 페이지네이션 */}
          {pageNumbers.map(number=>(
            <button key={number}
              style={{
                marginRight:'5px',
                backgroundColor:currentPage === number?'#4caf50':'#f0f0f0',
                color:currentPage === number?'#fff':'#000',
                padding:'5px 10px',
                border:'1px solid #ccc',
                borderRadius:'4px'
              }}
              onClick={()=>setCurrentPage(number)}
            >
              {number}
            </button>
          ))}

          {/* 다음버튼 */}
          {currentPage<totalPage?
          <button
            onClick={()=>setCurrentPage(currentPage+1)}
            style={{
              marginLeft:'5px',
              backgroundColor:'#f0f0f0',
              color:'#000',
              padding:'2px 8px',
              border:'1px solid #ccc',
              borderRadius:'4px',
              cursor:'pointer'
            }}
          >다음</button>:
          <button
            style={{
              marginLeft:'5px',
              backgroundColor:'#f0f0f0',
              color:'#000',
              padding:'2px 8px',
              border:'1px solid #ccc',
              borderRadius:'4px',
              filter:'opacity(60%)',
            }}
          >다음</button>}
        </div>

        {/* 검색기능 */}
        <div>
          <input 
            type="search"
            placeholder="상품명 검색"
            
          />
          <button></button>
        </div>
      </section>
    </>
  )
}

export default BookStore

import React, {useState, useEffect, useContext} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router';
import {AlterContext} from '../AlterContext';

function Fruits() {
  //json데이터값, url주소값 변수
  const [data, setData] = useState([]); //초기값 = 빈 배역, json데이터 파일 담을 변수
  const {setFruitsCount} = useContext(AlterContext)

  const navigate = useNavigate(); //url주소 가져오기 위한 변수

  //1. 상품 리스트 조회하기(출력)
  const loadData=()=>{
    axios
    .get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/fruits')
    //요청 성공시
    .then(res=>{
      setData(res.data);
      setFruitsCount(res.data.length);
    })
    //요청 실패시
    .catch(err=>console.log(err))
  }
  //2. useEffect로 loadData 한번만 불러오기
  useEffect(()=>{
    loadData();
  },[])

  //삭제 위한 함수
  const deleteData=(num)=>{
    if(window.confirm('정말로 해당 상품 목록을 삭제하시겠습니까?')){
      axios
      .delete(`https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/fruits/${num}`)
      //성공시
      .then(()=>{
        alert('데이터가 성공적으로 삭제되었습니다.');
        loadData();//데이터 삭제가 이루어지면 목록 갱신
      })
      //실패시
      .catch(err=>console.log(err))
    }
  }
  return (
    <>
      <section>
        <h2>3. Fruits DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>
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
          <caption>Fruits DB입력/출력/삭제/수정</caption>
          <thead>  
            <tr>
              <th>상품코드</th>
              <th>상품명</th>
              <th>가격</th>
              <th>색상</th>
              <th>원산지</th>
              <th>등록일시</th>
              <th>편집</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item)=>(
              <tr key={item.num}>
                <td>{item.num}</td>
                <td>{item.name}</td>
                <td>{Number(item.price).toLocaleString()}</td>
                <td>{item.color}</td>
                <td>{item.country}</td>
                <td>{item.reg_date}</td>
                <td>
                  <button className="btn update_btn" onClick={()=>navigate(`/fruits/${item.num}`)}>수정</button>&nbsp;
                  <button className="btn del_btn" onClick={()=>deleteData(item.num)}>삭제</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <button className="submit_btn btn" onClick={()=>navigate('/fruitscreate')}>상품등록</button>
        </div>
      </section>
    </>
  )
}

export default Fruits

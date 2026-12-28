import React, {useState, useEffect} from 'react';
import {Link, useNavigate} from 'react-router';

function Main() {

  const username = localStorage.getItem('username');
  console.log(username);
  const navigate = useNavigate();
  
  const handleLogout1=()=>{
    localStorage.removeItem('token');//기존 로그인 데이터 삭제
    localStorage.removeItem('username');//기존 아이디 데이터 삭제
    navigate('/'); //로그인 페이지로 이동하기
  }
  return (
    <>
      <main>
      {username?(
        <>
          <strong>{username}</strong>님, 환영합니다!
          <button type="button" onClick={handleLogout1}>로그아웃</button>
        </>
      ):(<Link to='/login2'>로그인</Link>)}
        <h2>첫페이지 - Main컴포넌트</h2>
        <p>MySQL DB에 있는 Table자료들을 React에 불러와 '입력/출력/수정/삭제' 기능 실습하기</p>
        <dl>
          <dt>기능 추가사항</dt>
          <dd>1. create메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함</dd>
          <dd>2. update메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함</dd>
          <dd>3. delete메뉴 : 해당 id값에 일치하는 자료 삭제 요청을 하여 삭제 할 수 있도록 함 (axios.delete)</dd>
          <dd>4. 삭제 후 목록을 다시 불러옴(자동갱신)</dd>
          <dd>5. 테이블 하단에 페이지네이션 추가하여 '이전' , '다음', '번호' 클릭시 해당 페이지 출력되도록 함</dd>
          <dd>6. 검색폼을 하단에 추가하여 '검색어' 입력 시 해당 자료 출력되도록 함(글입력시, 또는 검색 버튼 클릭시 실행되어야 함)</dd>
          <dd>7. 데이터베이스(DB)에서 자료가 변경되면 자동으로 인식하여 메뉴 목록 옆에 '숫자 뱃지'가 자동으로 카운트 되도록 함.</dd>
        </dl>

        <h3>페이지네이션(Pagination)</h3>
        <p>페이지네이션(Pagination)은 웹/앱에서 많은 양의 데이터를 페이지 단위로 나눠서 출력할 때 사용, 사용자가 컨텐츠를 한눈에 파악하고 관리할 수 있도록 돕는 UI디자인 기법, 데이터가 많을 경우 페이지별로 나누어 보여줌으로써 '사용자 경험(UX)'을 향상시키고 '서버의 부담'을 줄일 수 있음</p>

        <h4>페이지네이션의 주요 기능</h4>
        <ul>
          <li>데이터 분할 : 많은 양의 데이터를 여러 페이지로 나누어 보여줌</li>
          <li>페이지 이동 : 페이지 번호 링크를 통해 사용자가 원하는 페이지를 보여줄 수 있음</li>
          <li>현재페이지 표시 : 현재 사용자가 보고 있는 페이지를 강조표시(굵게)하여 사용자가 현재 페이지 위치를 쉽게 파악할 수 있게 함</li>
          <li>페이지간 이동 : 이전 페이지, 다음 페이지 등으로 이동할 수 있는 링크 기능 제공</li>
          <li>페이지당 게시물 개수 조정 : 사용자가 원하는 수의 페이지당 컨텐츠 수를 선택할 수 있도록 옵션을 제공할 수 있음</li>
          <li>페이지네이션은 사용자의 경험 향상, 서버 부담 감소, UI디자인의 단순화 등 장점이 있음</li>
        </ul>

        <h3>리액트 컨텍스트(React Context)</h3>
        <p>리액트 컨텍스트(React Context)는 컴포넌트 트리 전체에 데이터를 일일이 props로 넘겨주지 않고, 필요한 곳에서 바로 꺼내 쓸 수 있게 해 주는 리액트의 내장 상태 공유 기능</p>
        <p>보통 상위 컴포넌트에서 깊은 하위 컴포넌트로 데이터를 전달할 때 중간 넘포넌트들을 계속 거쳐야 하는 props drilling(드릴링) 문제를 해결할 때 사용</p>

        <dl>
          <dt>핵심 구성요소 3가지</dt>
          <dd>1. createdContext() : 공유할 데이터 공간(컨텍스트)을 생성</dd>
          <dd>2. Provider : 하위 컴포넌트들에게 어떤 값을 공유할 지(value) 감싸서 내려줌</dd>
          <dd>3. useContext : 하위 컴포넌트에서 해당 컨텍스트의 값을 꺼내옴</dd>
        </dl>

        <h3>실습 - 페이지 로딩시 각 메뉴옆에 '숫자뱃지' 표시하고, 게시물 삭제되거나 추가되면 '숫자뱃지' 자동으로 변경되게 하기</h3>
        <dl>
          <dt>구현 순서</dt>
          <dd>1. App.js 컴포넌트 문서가 있는 위치에 'AlterContext.js' 컴포넌트 문서 제작 = createContext();</dd>
          <dd>2. sql쿼리문으로 백엔드에서 자료 조회하여 각 결과값을 상태변수에 저장</dd>
          <dd>3. App.js 컴포넌트에 'AlterContext.js'에서 저장된 변수값을 useContext()로 가져옴 (부모에서 전달받음, Provider)</dd>
          <dd>4. 내비게이션 메뉴 목록에 각 메뉴 별로 옆에 '숫자뱃지' 상태변수를 넣어서 표시해줌</dd>
        </dl>
      </main>
    </>
  )
}

export default Main
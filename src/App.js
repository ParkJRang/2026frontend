import React from 'react';
import './App.css';
import {BrowserRouter, Routes, Route, Link} from 'react-router'
import Main from './components/Main'
import Goods from './components/Goods'
import Goodscreate from './components/Goodscreate'
import GoodsUpdate from './components/GoodsUpdate'
import BookStore from './components/BookStore';
import BookStoreCreate from './components/BookStoreCreate';
import BookStoreUpdate from './components/BookStoreUpdate';
import Fruits from './components/Fruits';
import FruitsCreate from './components/FruitsCreate';
import FruitsUpdate from './components/FruitsUpdate';
import Noodle from './components/Noodle';
import NoodleCreate from './components/NoodleCreate';
import NoodleUpdate from './components/NoodleUpdate';
import Login from './components/Login';
import Login2 from './components/Login2';
import Join from './components/Join';
import Join2 from './components/Join2';
import Question from './components/Question';
import {AlterContext, AlterProvider} from './AlterContext';

//자식 컴포넌트
function AppContent() {

  //1. 숫자 알림 카운트 변수
  const {goodsCount} = React.useContext(AlterContext)
  const {bookstoreCount} = React.useContext(AlterContext)
  const {fruitsCount} = React.useContext(AlterContext)
  const {noodleCount} = React.useContext(AlterContext)
  const {join2Count} = React.useContext(AlterContext)
  const {questionCount} = React.useContext(AlterContext)

  //2. 뱃지 스타일
  const badgeStyle={
    display:'inline-block',
    marginLeft:'6px',
    background:'#f00',
    color:'#fff',
    borderRadius:'50%',
    width:'22px',
    height:'22px',
    fontSize:'14px',
    textAlign:'center',
    lineHeight:'22px',
    fontWeight:'bold'
  }
  return (
    <>
      <BrowserRouter>
        <header>
          <h1>Frontend(react) + Backend(MySQL) Setting, DB데이터 입력(C)/수정(U)/출력(R)/삭제(D)</h1>
          <nav>
            <ul>
              <li><Link to='/'>Main</Link></li>
              <li><Link to='/goods'>Goods{goodsCount>0&&<span style={badgeStyle}>{goodsCount}</span>}</Link></li>
              <li><Link to='/bookstore'>BookStore{bookstoreCount>0&&<span style={badgeStyle}>{bookstoreCount}</span>}</Link></li>
              <li><Link to='/fruits'>Fruits{fruitsCount>0&&<span style={badgeStyle}>{fruitsCount}</span>}</Link></li>
              <li><Link to='/noodle'>Noodle{noodleCount>0&&<span style={badgeStyle}>{noodleCount}</span>}</Link></li>
              <li><Link to='/login'>Login</Link></li>
              <li><Link to='/login2'>Login2{join2Count>0&&<span style={badgeStyle}>{join2Count}</span>}</Link></li>
              <li><Link to='/question'>Q&A{questionCount>0&&<span style={badgeStyle}>{questionCount}</span>}</Link></li>
            </ul>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path='/' element={<Main />}></Route>
            <Route path='/goods' element={<Goods />}></Route>
            <Route path='/goodscreate' element={<Goodscreate />}></Route>
            <Route path='/goods/:g_code' element={<GoodsUpdate />}></Route>
            <Route path='/bookstore' element={<BookStore />}></Route>
            <Route path='/bookstorecreate' element={<BookStoreCreate />}></Route>
            <Route path='/bookstore/:code' element={<BookStoreUpdate />}></Route>
            <Route path='/fruits' element={<Fruits />}></Route>
            <Route path='/fruitscreate' element={<FruitsCreate />}></Route>
            <Route path='/fruits/:num' element={<FruitsUpdate />}></Route>
            <Route path='/noodle' element={<Noodle />}></Route>
            <Route path='/noodlecreate' element={<NoodleCreate />}></Route>
            <Route path='/noodle/:num' element={<NoodleUpdate />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/login/join' element={<Join />}></Route>
            <Route path='/login2' element={<Login2 />}></Route>
            <Route path='/login2/join2' element={<Join2 />}></Route>
            <Route path='/question' element={<Question />}></Route>
          </Routes>
        </main>

        <footer>
          <address>Copyright&copy;2026 React Frontend_Backend + MySQL allrights reserved.</address>
        </footer>
      </BrowserRouter>
    </>
  );
}

//부모 컴포넌트
function App(){
  return(
    <AlterProvider>
      <AppContent />
    </AlterProvider>
  );
}
export default App;

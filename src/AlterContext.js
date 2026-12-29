import React, {createContext, useState, useEffect} from 'react';
import axios from 'axios';

//1. 컨텍스트 생성 - 공유할 데이터 공간 생성
export const AlterContext = createContext();

//2. 전역변수를 전달하기 위한 함수(부모)
export function AlterProvider({children}) {
  //상태변수 선언
  const [goodsCount, setGoodsCount] = useState(0);
  const [bookstoreCount, setBookstoreCount] = useState(0);
  const [fruitsCount, setFruitsCount] = useState(0);
  const [noodleCount, setNoodleCount] = useState(0);
  const [join2Count, setJoin2Count] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);
  //post를 통해 데이터 입력시 바로 Context에 적용되지 않을 때 사용할 트리거변수
  const [trigger, setTrigger] = useState(0);

  const triggerRefresh =()=>{
    setTrigger((prev)=>prev+1);
  }

  //비동기 방식으로 백엔드에 접근하여 각 데이터 개수를 가져옵니다.
  //goods
  useEffect(()=>{
    axios.get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/goods')
    .then(
      res=>setGoodsCount(res.data.length))
    .catch(
      err=>console.log(err))
  },[])
  //bookstore
  useEffect(()=>{
    axios.get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/bookstore')
    .then(res=>setBookstoreCount(res.data.length))
    .catch(err=>console.log(err))
  },[])
  //fruits
  useEffect(()=>{
    axios.get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/fruits')
    .then(
      res=>setFruitsCount(res.data.length))
    .catch(
      err=>console.log(err))
  },[])
  //noodle
  useEffect(()=>{
    axios.get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/noodle')
    .then(res=>setNoodleCount(res.data.length))
    .catch(err=>console.log(err))
  })
  //join2
  useEffect(()=>{
    axios.get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/join2')
    .then(res=>setJoin2Count(res.data.length))
    .catch(err=>console.log(err))
  },[])
  //Q&A
  useEffect(()=>{
    axios.get('https://port-0-backend-my6r0mwm355c65e3.sel3.cloudtype.app/api2/question')
    .then(res=>setQuestionCount(res.data.length))
    .catch(err=>console.log(err))
  },[])
  return (
    <AlterContext.Provider value={{
      //전달할 변수와 함수명
      goodsCount, setGoodsCount,
      bookstoreCount, setBookstoreCount,
      fruitsCount, setFruitsCount,
      join2Count, setJoin2Count,
      noodleCount, setNoodleCount,
      questionCount, setQuestionCount,
      triggerRefresh,
    }}>
      {children}
    </AlterContext.Provider>
  )
}

export default AlterProvider

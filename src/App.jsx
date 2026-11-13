import { useReducer, useRef, useState } from 'react'

import './App.css'
import TestCom from './component/TestCom'
import TestCom1 from './component/TestCom1'
import Header from './component/Header'
 import TodoEditor from './component/TodoEditor'
 import TodoList from './component/TodoList'

const mockTodo = [
 {
    id : 0,
    isDone : false,
    content : 'React 공부하기',
    createdDate : new Date().getTime(),
 },
 {
    id : 1,
    isDone : false,
    content : '운동 1시간하기',
    createdDate : new Date().getTime(),
 },
 {
    id : 2,
    isDone : false,
    content : '노래연습하기',
    createdDate : new Date().getTime(),
 }
]

function reducer(state, action){
  switch(action.type){
    case 'CREATE':
      return [action.newItem , ...state]
    case 'DELETE':
      return   state.filter((item)=> item.id !== action.targetId)
    case 'UPDATE':
      return state.map((item) =>
          item.id ===action.targetId ? {...item, isDone : !item.isDone} : item )  
    default : {
      return state ;
    }  
  }

}

function App() {
  //state변수 , 상태변화촉발함수    상태변화함수, 초기값
  const [todos,dispatch] = useReducer(reducer,mockTodo)
  const idRef = useRef(3)
  //추가
  const onCreate = (content)=>{
    dispatch(
      {
        type : "CREATE",
        newItem : {
          id : idRef.current  ,
          content,                //content : content
          isDone :false,
          createdDate :new Date().getTime()
        }
      }
    )  //dispatch
     idRef.current++ 
  }
  //수정
  const onUpdate = (targetId)=>{
    dispatch(
      {
        type : 'UPDATE',
        targetId
      }
    )

  }
  //삭제
  const onDelete = (targetId)=>{
    dispatch({
      type: 'DELETE',
      targetId
    })

  }

  return (
    <div className='App'>
      <h3>useReducer :  컴포넌트에서 상태변화 코드 분리(외부)</h3>
      <Header />
      <TodoEditor onCreate ={onCreate} />
      <TodoList  todos = {todos} 
                 onDelete={onDelete}
                 onUpdate ={onUpdate}/>
        {/* <TestCom /> */}
        {/* <TestCom1 /> */}
    </div>
  )
}

export default App

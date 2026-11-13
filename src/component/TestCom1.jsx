import React, { useState } from 'react'
import  {useReducer} from "react"

//state  = 현재 state 값 저장
// action = dispatch를 호출하면서 인수로 전달된  action 객체 저장
function reducer(state, action){ //이 예제에서는 action 에 type, data 값 저장
  switch(action.type){
    case 'INCREASE' :
      return state + action.data ;
    case 'DECREASE' :
      return state - action.data ;
    case 'RESET':
      return action.data
  }

}
function TestCom1() {
  //  state변수  상태변화촉발함수        상태변화함수 초기값
  const [count, dispatch] = useReducer(reducer , 0); 
 
  return (
    <div>
       <h4>TestCom1</h4> 
       <div>
        count : {count}
       </div>
       <div>
         <button onClick={()=>dispatch({type:"INCREASE" ,data:1})}> + </button>
         <button onClick={()=>dispatch({type:"DECREASE" ,data:1})}> - </button>
         <button onClick={()=>dispatch({type:"RESET" ,data:0})}> 초기화 </button>
       </div>
    </div>
  )
}

export default TestCom1
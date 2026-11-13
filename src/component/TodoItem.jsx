import React from 'react'
import './TodoItem.css'

function TodoItem({id, content,isDone,createdDate,onDelete,onUpdate}) {

  // const onChangeCheckBox= ()=>{
  //   onUpdate(id)
  // }
  return (
    <div className='TodoItem'>
      <div className='checkbox_col'>
        {/* <input type='checkbox' 
              checked ={isDone}
              onChange={onChangeCheckBox}/> */}
         <input type='checkbox' 
              checked ={isDone}
              onChange={()=>onUpdate(id)}/> 
      </div>
      <div className='title_col'>{content}</div>
      <div className='date_col'>{new Date(createdDate).toLocaleDateString()}</div>
      {
         isDone ? <div></div> : (
                    <div className='btn_col'>
                          <button onClick={()=>onDelete(id)}>삭제</button>
                    </div>
         )
      }
   
    </div>
  )
}

export default TodoItem
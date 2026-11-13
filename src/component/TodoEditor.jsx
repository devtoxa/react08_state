import React, { useState } from 'react'
import './TodoEditor.css'

function TodoEditor({onCreate}) {
  const [content ,setContent] = useState('')
  const onChangeContent =(e)=>{
    setContent(e.target.value)
  } 
  //추가
  const onSubmit =()=>{
      onCreate(content)
      setContent('')
  } 
  return (
    <div className={'TodoEditor'}>
      <h4>새로운 Todo 작성하기</h4>
      <div className='editor_wrapper'>
        <input type='text'
        value={content}
        onChange={onChangeContent}
        placeholder='새로운 Todo..'
        />
       <button onClick={onSubmit}>추가</button>
     </div>
    </div>
  )
}

export default TodoEditor
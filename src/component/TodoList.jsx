import React from 'react'
import './TodoList.css'
import TodoItem from './TodoItem'

function TodoList({todos,onDelete,onUpdate}) {
  return (
    <div className='{TodoList}'>
      <h4>Todo List</h4>
      <div className ={'list_wrapper'}>
        {
          todos.map((todo)=>(
            <TodoItem key ={todo.id}
                      {...todo}
                      onDelete = {onDelete}
                      onUpdate = {onUpdate}/>
          
          ))
        }
      </div>
    </div>
  )
}

export default TodoList
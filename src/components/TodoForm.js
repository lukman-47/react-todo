import React from 'react'

const TodoForm = ({handleSubmit,todo,setTodo,editId}) => {
  return (
      <form className='todo_form' onSubmit={handleSubmit}>
            <input type='text'value={todo} onChange={(e)=>setTodo(e.target.value)}/>
            <button type='submit'>{editId ? "Edit" : "Done"}</button>
          </form >
  )
}

export default TodoForm
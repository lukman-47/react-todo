import React from 'react'

const TodoList = ({todos, handelEdit, handlDelete}) => {
  return (
     <ul className='todo-all'>
            {todos.map((t)=>(
            <li className='todo-singal'>
              <span className='todo-text' key={t.id}>{t.todo}</span>
              <button onClick={()=>handelEdit(t.id)}>Edit</button>
              <button onClick={() => handlDelete(t.id)}>Delete</button>
            </li>
            ))}
          </ul>
  )
}

export default TodoList
import React, { useState } from 'react'
import './App.css'

const App = () => {
  const[todo, setTodo] = useState("");
  const[todos, setTodos] = useState([]);
  const[editId, setEditId] = useState(0);
  const handleSubmit = (e) =>{
      e.preventDefault();

      if(editId){
        const editTodo = todos.find((i)=> i.id === editId);
        const updateTodods = todos.map((t)=>
         t.id === editTodo.id
        ? (t = {id:t.id,todo})
        :{id:t.id,todo:t.todo}
        );
        setTodos(updateTodods);
        setEditId(0);
        setTodo("");
        return;
      }


      if (todo !== ""){
        setTodos([{ id: `${todo}-${Date.now()}`,todo }, ...todos]);
        setTodo("");
      }
  };
  const handlDelete = (id) =>{
    const delTodo = todos.filter((to)=> to.id !== id);
    setTodos([...delTodo])
  };
  const handelEdit = (id) =>{
    const editTodo = todos.find((i)=>i.id === id);
    setTodo(editTodo.todo);
    setEditId(id);
  }

  return (
    <div className='app'>   
        <div className='container'> 
          <h1>Too Do List App</h1>
          <form className='todo_form' onSubmit={handleSubmit}>
            <input type='text'value={todo} onChange={(e)=>setTodo(e.target.value)}/>
            <button type='submit'>{editId ? "Edit" : "Done"}</button>
          </form >
          <ul className='todo-all'>
            {todos.map((t)=>(
            <li className='todo-singal'>
              <span className='todo-text' key={t.id}>{t.todo}</span>
              <button onClick={()=>handelEdit(t.id)}>Edit</button>
              <button onClick={() => handlDelete(t.id)}>Delete</button>
            </li>
            ))}
          </ul>
        </div>
     </div>
  )
}

export default App
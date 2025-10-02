import './App.css';
import {useState}   from 'react';

function App() {
  const [task,setTask] = useState("");
  const [todos,setTodo] = useState([]);
  let [number,setNumber] = useState(0);

  const addTask =()=>{
    if(task.trim() === "") return;    
    setTodo([...todos,task]);
    setTask("");
  };

  const deleteTask = (index) =>{
    const newTodo = todos.filter((_,i)=> i !== index);
    setTodo(newTodo);
  };
  const add = ()=>{
   setNumber(number +1);
  }
   const less = ()=>{
    if(number !== 0){
 setNumber(number--);
    }
      

  } 
  return (
    <div className="App">
      
    <h1>✅ Todo List</h1>
    {/* input box*/}
    <input value={task} type='text' onChange={(e)=> setTask(e.target.value)} placeholder='Enter a task'></input>

{/* add button */}
<button onClick={addTask}>add</button>

{/* Task list */}

<ul style={{listStyle:'none',padding: 0}}>
{todos.map((todo,index) => (
  <li key={index}>
  {todo}{""}
<button onClick={()=> deleteTask(index)} style={{color:"red"}}> ❌</button>
  </li>  
))}
</ul>
      <h1>{number}</h1>
   <button onClick={add}>add</button>
   
    <button onClick={less}>minus</button>

     </div>
  );
}

export default App;

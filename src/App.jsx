import "./style.css";
import React, { useState, useEffect } from 'react'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import Progresstracker from './Components/Progresstracker'

export default function App() {
  
  const [tasks, setTasks] = useState([]);

  useEffect (() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, completed: false }]);
  };

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = {
      ...newTasks[index],
      ...updatedTask
    };
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
  setTasks(tasks.filter((_, i) => i !== index));
};
  const clearTasks = () => {
    setTasks([]);
  }
  return (
    <div>
      <header>
        <h1>Welcome To Focus Tracker</h1>
        <p><i>your friendly task manager</i></p>
      </header>

      <Taskform addTask = {addTask}/>
      <Tasklist 
      tasks = {tasks}
      updateTask = {updateTask}
      deleteTask = {deleteTask}
      />
      <Progresstracker tasks = {tasks}/>
      
      {tasks.length>0 && (<button className='clear-btn'
      onClick={clearTasks}>clear all tasks</button>)}
      
    </div>
  )
}

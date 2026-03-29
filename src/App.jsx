import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [inputValue, setInputValue] = useState("")

  function handleAddButton() {
    if (inputValue.trim() === "") return
    setTasks([...tasks, inputValue])
    setInputValue("")
  }

  function handleDel(index) {
    return () => {
      const newTasks = tasks.filter((_, i) => i !== index)
      setTasks(newTasks)
    }
  }

  function handleCom(index) {
    return () => {
      const newTasks = tasks.map((task, i) =>
        i === index ? task + " (Completed)" : task
      )
      setTasks(newTasks)
    }
  }

  return (
    <div className="app-container">
      <h1>To Do App</h1>

      <div className="input-wrapper">
        <input
          type="text"
          placeholder="Enter your tasks...."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={handleAddButton}>Add</button>
      </div>

      <h2>Your Tasks</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <span>{task}</span>
            <div>
              <button onClick={handleCom(index)}>Complete</button>
              <button onClick={handleDel(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App

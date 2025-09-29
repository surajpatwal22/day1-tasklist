import { useState } from 'react'
import './App.css'
import TaskList from './components/TaskList';
import Controls from './components/Controls';
function App() {
  const [count, setCount] = useState(0)
  const tasks = [
    { id: 1, title: 'Buy groceries', status: 'todo' },
    { id: 2, title: 'Write blog post', status: 'in-progress' },
    { id: 3, title: 'Read React docs', status: 'done' },
  ];

  const increment = () => {
    setCount(count + 1)
  }

  const decrement = () => {
    setCount(count - 1)
  }

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Day 1 — Task List</h1>
      <TaskList tasks={tasks} />

      <hr />
      <Controls count={count} onIncrement={increment} onDecrement={decrement} />
    </div>
  );
}

export default App

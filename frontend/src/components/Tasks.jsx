import { useState, useEffect } from 'react'
import Task from './Task'
import TaskForm from './TaskForm'

const Tasks = () => {
  const [tasks, setTasks] = useState([])

  const fetchTasks = () => {
    fetch('http://localhost:1234/tasks')
      .then(r => r.json())
      .then(setTasks)
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <>
      <h2>Tasks</h2>
      {tasks.map(t => <Task data={t} key={t.id} onUpdate={fetchTasks} />)}
      <hr />
      <TaskForm onUpdate={fetchTasks} />
    </>
  )
}

export default Tasks

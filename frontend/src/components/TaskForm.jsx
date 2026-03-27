import {useRef} from 'react'

const TaskForm = ({onUpdate}) => {
  const inputRef = useRef()
  const handleSubmit = (e) => {
    e.preventDefault()
    const title = inputRef.current.value
    if(!title) return
    fetch('http://localhost:1234/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
    .then(onUpdate)
    .finally(inputRef.current.value = '')
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" ref={inputRef} />
        <button type="submit">Add</button>
      </form>
    </>
  )
}

export default TaskForm

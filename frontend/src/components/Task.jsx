import React from 'react'

const Task = ({ data, onUpdate }) => {
  const handleEdit = (id) => {
    const newTitle = prompt(`Edit ${id}`,data.title)
    if(!newTitle) return
    fetch(`http://localhost:1234/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle })
      })
      .then(onUpdate)
  }

  const handleToggle = (id) => {
    fetch(`http://localhost:1234/tasks/${id}/toggle`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_complete: !data.is_complete ? 1 : 0 })
    }).then(onUpdate)
  }

  const handleDelete = (id) => {
    fetch(`http://localhost:1234/tasks/${id}`, {
      method: 'DELETE'
    }).then(onUpdate)
  }

  return (
    <div>
      <div>
        <span className={data.is_complete && 'line-through'}>{data.title}</span>
        <button onClick={() => handleEdit(data.id)}>✎</button>
        <button onClick={() => handleToggle(data.id)}>{data.is_complete ? '-' : '✓'}</button>
        <button onClick={() => handleDelete(data.id)}>x</button>
      </div>
    </div>
  )
}

export default Task

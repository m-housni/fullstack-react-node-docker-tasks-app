import pool from '../config/db.js'


const createTask = async (req, res) => {
  const { title } = req.body
  const result = await pool.query(
    'INSERT INTO tasks(title) VALUES ($1) RETURNING *',
    [title])
  res.json(result.rows[0])
}

const getTasks = async (req, res) => {
  const results = await pool.query(
    'SELECT * FROM tasks ORDER BY id'
  )
  res.json(results.rows)
}

const updateTask = async (req, res) => {
  const { id } = req.params
  const { title, isComplete } = req.body
  const result = await pool.query(
    'UPDATE tasks SET title = $1 WHERE id = $2 RETURNING *',
    [title, parseInt(id)]
  )
  res.json(result.rows[0])
}

const updateIsComplete = async (req, res) => {
  const { id } = req.params
  const { is_complete } = req.body
  const result = await pool.query(
    'UPDATE tasks SET is_complete = $1 WHERE id = $2 RETURNING *',
    [is_complete, parseInt(id)]
  )
  res.json(result.rows[0])
}

const deleteTask = async (req, res) => {
  const { id } = req.params
  const result = await pool.query(
    'DELETE FROM tasks WHERE id = $1 RETURNING *',
    [parseInt(id)]
  )
  res.json(result.rows[0])
}

export default {
  getTasks,
  updateTask,
  updateIsComplete,
  createTask,
  deleteTask
}
import pool from '../config/db.js'
import jwt from 'jsonwebtoken'


const createUser = async (req, res) => {
  const { name, password } = req.body

  if(!name || !password) return

  const result = await pool.query(
    'INSERT INTO users(name, password) VALUES ($1, $2) RETURNING *',
    [name, password])

  const token = jwt.sign(
    {id: result.rows[0].id, name: result.rows[0].name},
    process.env.JWT_SECRET,
    { expiresIn: '1h'}
  )

  const result2 = await pool.query(
    'UPDATE users SET token = $1 WHERE id = $2 RETURNING *',
    [token, result.rows[0].id])

  res
    .cookie('token', token, {httpOnly: true})
    .json(result2.rows[0])
}

const loginUser = async (req, res) => {
  const { name, password } = req.body
  
  const result = await pool.query(
    'SELECT * FROM users WHERE name = $1 AND password = $2',
    [name, password]
  )

  const token = jwt.sign(
    {id: result.rows[0].id, name: result.rows[0].name},
    process.env.JWT_SECRET,
    { expiresIn: '1h'}
  )

  const result2 = await pool.query(
    'UPDATE users SET token = $1 WHERE id = $2 RETURNING *',
    [token, result.rows[0].id])

  res
    .cookie('token', token, {httpOnly: true})
    .json(result2.rows[0])
}

const logoutUser = async (req, res) => {
  const result = await pool.query(
    'UPDATE users SET token = $1 WHERE id = $2 RETURNING *',
    ['', req.user.id]
  )
  res
    .cookie('token', null)
    .json(result.rows[0])
}

export default {
  createUser,
  loginUser,
  logoutUser
}
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

const app = express()
app.use(cors())

app.use(express.json())

import { taskRoutes, userRoutes } from './routes/index.js'

app.use('/tasks', taskRoutes)
app.use('/users', userRoutes)

app.listen(process.env.PORT, () => console.info(`server running`));
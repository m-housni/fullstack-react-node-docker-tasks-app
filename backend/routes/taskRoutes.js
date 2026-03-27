import { Router } from 'express'
import tasksController from '../controllers/tasksController.js'

const router = Router()

router.post('/', tasksController.createTask)
router.get('/', tasksController.getTasks);
router.put('/:id', tasksController.updateTask)
router.put('/:id/toggle', tasksController.updateIsComplete)
router.delete('/:id', tasksController.deleteTask)

export default router
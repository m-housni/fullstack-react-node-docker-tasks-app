import { Router } from 'express'
import usersController from '../controllers/usersController.js'
import authMiddleware from '../middlewares/authMiddleware.js'

const router = Router()

router.post('/', usersController.createUser)
router.post('/login', usersController.loginUser);
router.post('/logout', authMiddleware, usersController.logoutUser)

export default router
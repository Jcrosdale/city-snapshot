// Login and registration

import express from 'express'
const router = express.Router()
import authController from '../controllers/auth.js'
import ensureAuth from '../middleware/auth.js'
import TaskController from '../controllers/taskController.js'

router.get('/login', authController.getLogin)
router.post('/login', authController.postLogin)
router.post('/logout', authController.logout)
router.get('/registration', authController.getRegistration)
router.post('/registration', authController.postRegistration)

export default router
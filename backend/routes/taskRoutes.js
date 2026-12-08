import express from 'express'
const router = express.Router()
import taskController from '../controllers/taskController.js'
import ensureAuth from '../middleware/auth.js'

router.get('/', ensureAuth, taskController.getTasks)

router.post('/createTask', taskController.createTask)

router.put('/markDone', taskController.markDone)

router.put('/markInProgress', taskController.markInProgress)

router.delete('/deleteTask', taskController.deleteTask)

export default router
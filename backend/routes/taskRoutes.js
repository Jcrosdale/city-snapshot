import express from 'express'
import taskController from '../controllers/taskController.js'

const router = express.Router();

router.get('/', ensureAuth, taskController.getTasks)

router.post('/tasks', taskController.createTask)

router.put('/markDone', taskController.markDone)

router.put('/markInProgress', taskController.markInProgress)

router.delete('/deleteTask', taskController.deleteTask)

export default router
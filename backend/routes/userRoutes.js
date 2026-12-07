const express = require('express')
const router = express.Router()
const taskController = require('../controllers/tasks')
const { ensureAuth } = require('../middleware/auth')

router.get('/', ensureAuth, taskController.getTasks)

router.post('/createTask', tasksController.createTask)

router.put('/markDone', tasksController.markDone)

router.put('/markInProgress', tasksController.markInProgress)

router.delete('/deleteTask', tasksController.deleteTask)

module.exports = router
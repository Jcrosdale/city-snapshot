import express from 'express'
import TaskController from '../controllers/taskController.js'

const router = express.Router();

router.get('/projects/:projectId/tasks', TaskController.getTasks);

router.post('/projects/:projectId/tasks', TaskController.createTask);

router.put('/tasks/:taskId/done', TaskController.markDone);

router.put('/tasks/:taskId/in-progress', TaskController.markInProgress);

router.delete('/tasks/:taskId', TaskController.deleteTask);

export default router
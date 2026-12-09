import express from 'express'
import TaskController from '../controllers/taskController.js'
import Task from '../models/Task.js'
import Project from '../models/Project.js';
import ensureAuth from '../middleware/auth.js';

const router = express.Router();

// Requiring valid JWT
router.use(ensureAuth);

// Verify project
const verifyProjectOwner = async (req, res, next) => {
    try {
        const project = await Project.findOne({
            _id: req.params.projectId,
            user: req.user.id
        });

        if (!project) {
            return res.status(404).json({ message: 'Project not found.' })
        }
        // Continue if confirmed
        next()
    } catch (error) {
        res.status(500).json({ message: 'Unable to verify account.' })
    }
}

// Verify task
const verifyTaskOwner = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.taskId);

        if (!task) {
            return res.status(404).json({ message: 'Task not found.' })
        }

        const project = await Project.findOne({
            _id: task.project,
            user: req.user.id
        });

        if (!project) {
            return res.status(404).json({ message: 'Task not found.' })
        }
        // Continue if confirmed
        next()
    } catch (error) {
        res.status(500).json({ message: 'Unable to verify account for this task.' })
    }
}


router.get('/projects/:projectId/tasks', verifyProjectOwner, TaskController.getTasks);

router.post('/projects/:projectId/tasks', verifyProjectOwner, TaskController.createTask);

router.put('/tasks/:taskId/done', verifyTaskOwner, TaskController.markDone);

router.put('/tasks/:taskId/in-progress', verifyTaskOwner, TaskController.markInProgress);

router.delete('/tasks/:taskId', verifyTaskOwner, TaskController.deleteTask);

export default router
import express from 'express'
import TaskController from '../controllers/taskController.js'
import Task from '../models/Task.js'
import Project from '../models/Project.js';
import ensureAuth from '../middleware/auth.js';

const router = express.Router();

// Requiring valid JWT
router.use(ensureAuth);

// Verify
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


router.get('/projects/:projectId/tasks', TaskController.getTasks);

router.post('/projects/:projectId/tasks', TaskController.createTask);

router.put('/tasks/:taskId/done', TaskController.markDone);

router.put('/tasks/:taskId/in-progress', TaskController.markInProgress);

router.delete('/tasks/:taskId', TaskController.deleteTask);

export default router
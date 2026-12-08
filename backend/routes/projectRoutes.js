// Import
import express from 'express'
import Project from '../models/Project.js'
import Task from '../models/Task.js'

const router = express.Router()

// Endpoints

router.get('/', (req, res) => {
    res.send('Project is running.')
})

// Create project
router.post('/projects', async(req, res) => {
    try {
        const project = await Project.create(req.body);
        console.log(req.body)
        res.status(201).json(project)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// Retrieve all projects
router.get('/projects', async(req, res) => {
    try {
        const projects = await Project.find();
        res.status(200).json(projects);
    } catch (err) {
        res.sendStatus(500).json({ message: err.message })
    }
})

// Retrieve single project
router.get('/projects/:projectId', async(req, res) => {
    try {
        const project = await Project.findById(req.params.projectId);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        res.status(200).json(project);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// Update project
router.put('/projects/:projectId', async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.projectId,
            req.body,
            { new: true, runValidators: true}
        );

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        res.status(200).json(project);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete project
router.delete('/projects/:projectId', async(req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.projectId);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        await Task.deleteMany({ project: project._id });
        await Project.findByIdAndDelete(req.params.projectId);

        res.status(200).json({ message: 'Project deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router
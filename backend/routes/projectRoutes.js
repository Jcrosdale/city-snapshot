// Import
import express from 'express'
import Project from '../models/Project.js'
import Task from '../models/Task.js'
import ensureAuth from '../middleware/auth.js'

const router = express.Router()

// Endpoints

// Requiring a valid JWT
router.use('/projects', ensureAuth);

// Create project
router.post('/projects', async(req, res) => {
    try {
        const project = await Project.create({
            title: req.body.title,
            description: req.body.description,
            savedCities: req.body.savedCities || [],
            user: req.user.id
        });
        
        res.status(201).json(project)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// Retrieve all projects
router.get('/projects', async(req, res) => {
    try {
        const projects = await Project.find({ user: req.user.id });
        res.status(200).json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
});

// Retrieve single project
router.get('/projects/:projectId', async(req, res) => {
    try {
        const project = await Project.findOne({
            _id: req.params.projectId,
            userL req.user.id
        });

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
        const project = await Project.findOneAndUpdate(
            {
                _id: req.params.projectId,
                user: req.user.id
            },
            {
                title: req.body.title,
                description: req.body.description,
                savedCities: req.body.savedCities
            },
            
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
        const project = await Project.findOneAndDelete({
            _id: req.params.projectId,
            user: req.user.id
        });

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        await Task.deleteMany({ project: project._id });

        res.status(200).json({ message: 'Project deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router
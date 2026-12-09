import Task from '../models/Task.js'

const TaskController = {

    // Retrieve tasks
    getTasks: async (req, res) => {
        try {
            const tasks = await Task.find({ project: req.params.projectId })
            res.status(200).json(tasks);
        }catch(err){
            console.error('Error fetching tasks:', err);
            res.status(500).json({ message: 'Unable to load tasks.' });
        }
    },

    // Create task
    createTask: async (req, res) => {
        try{
            const task = await Task.create({
                title: req.body.title, 
                description: req.body.description,
                status: req.body.status || 'To Do',
                project: req.params.projectId
            });
            res.status(201).json(task);
        }catch(err){
            res.status(500).json({ message: err.message });
        }
    },
    
    // Mark tasks as done
    markDone: async (req, res) => {
        try{
            const task = await Task.findOneAndUpdate(
                { _id: req.params.taskId },
                { status: 'Done' },
                { new: true, runValidators: true}
            );

            if (!task) {
                return res.status(404).json({ message: 'Task not found' });
            }

            res.status(200).json(task);
        } catch(err) {
            res.status(500).json({ message: err.message });
        }
    },

    // Mark task as in progress
    markInProgress: async (req, res) => {
        try {
            const task = await Task.findByIdAndUpdate(
                req.params.taskId,
                { status: 'In Progress' },
                { new: true, runValidators: true }
            );

            if (!task) {
                return res.status(404).json({ message: 'Task not found' });
            }

            res.status(200).json(task);
        } catch(err) {
            res.status(500).json({ message: err.message });
        }
    },

    // Delete a task
    deleteTask: async (req, res) => {
        try{
            const task = await Task.findByIdAndDelete(req.params.taskId);

            if (!task) {
                return res.status(404).json({ message: 'Task not found' });
            }
            
            res.status(200).json({ message: 'Task deleted successfully' });
        }catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
};

export default TaskController;
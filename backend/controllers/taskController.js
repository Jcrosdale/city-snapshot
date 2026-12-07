import Task from '../models/Task.js'

const TaskController = {
    getTasks: async (req, res)=> {
        console.log(req.user)
        try {
            const todoItems = await Task.find({userId:req.user.id})
            const itemsLeft = await Task.countDocuments({userId:req.user.id, completed: false})
            res.render('todos.ejs', {todos: todoItems, left: itemsLeft, user: req.user})
        }catch(err){
            console.log(err)
        }
    },
    createTask: async (req, res) => {
        try{
            await Task.create({task: req.body.taskItem, completed: false, userId: req.user.id})
            console.log('Task has been added!')
            res.redirect('/tasks')
        }catch(err){
            console.log(err)
        }
    },
    markDone: async (req, res) => {
        try{
            await Task.findOneAndUpdate({_id:req.body.taskIdFromJSFile}, {completed: true})
            console.log('Marked Done')
            res.json('Marked Done')
        }catch(err){
            console.log(err)
        }
    },
    markInProgress: async (req, res) => {
        try{
            await Task.findOneAndUpdate({_id:req.body.todoIdFromJSFile}, {
                completed: false
            })
            console.log('Marked In Progress')
            res.json('Marked In Progress')
        }catch(err){
            console.log(err)
        }
    },
    deleteTask: async (req, res) => {
        console.log(req.body.taskIdFromJSFile)
        try{
            await Task.findOneAndDelete({_id:req.body.taskIdFromJSFile})
            console.log('Deleted Task')
            res.json('Deleted Task')
        }catch(err){
            console.log(err)
        }
    }
}

export default TaskController
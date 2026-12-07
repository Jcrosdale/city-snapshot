const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    description: {
        type: String,
        required: true
    },
    status: {
        enum: ['pending', 'completed'],
        default: 'pending'
    }

})

const Task = mongoose.model('Task', taskSchema);
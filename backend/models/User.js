const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    email: {
        type: String, 
        required: true,
        unique: true,
        match: [/.+@.+\..+/, "Must be an email address!"],
    },
    password: {
        type: String,
        required: function() {minlength: 8}
    },
    // Field for user roles (authorization)
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
});

// Pre-save middleware to create password

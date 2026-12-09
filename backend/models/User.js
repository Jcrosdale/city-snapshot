import mongoose, {model} from "mongoose";
import bcrypt from "bcrypt";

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
        required: true,
        minlength: 8,
    },
    // Field for user roles (authorization)
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
});

// Pre-save middleware to create password
UserSchema.pre("save", async function () {
    if (this.isNew || this.isModified("password")) {
        const saltRounds = 10;
        this.password = await bcrypt.hash(this.password, saltRounds);
    }
});

// Comparing submitted password with stored hash
UserSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

const User = model("User", UserSchema);
  
export default User;
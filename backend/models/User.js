import mongoose, {model} from "mongoose";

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
UserSchema.pre("save", async function(next) {
    console.log("Initial Password: " + this.password)

    // If there's a password and it's a new document or password was modified
    if (this.password && this.isNew || this.isModified("password")) {
        // Salt rounds = cost factor, controls how much time is needed to calculate a single bcrypt hash
        const saltRounds = 10;

        // Encrypt password before storing/submitting
        this.password = await bcrypt.hash(this.password, saltRounds);
        console.log("Hashed Password: "+this.password)
    }
});

// Compare incoming password with hashed password
UserSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

const User = model("User", UserSchema);

export default User;
// Import Express
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config();

import cityRoutes from './routes/cityRoutes.js'
import projectRoutes from './routes/projectRoutes.js'
import taskRoutes from './routes/taskRoutes.js'
import userRoutes from './routes/userRoutes.js'

// Import Passport
//import passport from 'passport'

// Import Strategy
//import { Strategy as LocalStrategy } from 'passport-local'

// Mongoose
import mongoose from 'mongoose'

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error("MongoDB connection error:", err));

//import mainRoutes from './routes/mainRoutes.js'

const app = express()

app.use(cors());

// Parse incoming JSON data
app.use(express.json());


const PORT = process.env.PORT || 4000

// Endpoints 


//app.use(passport.initialize())
// Register authentication routes
app.use('/', userRoutes)

app.use('/', projectRoutes);
app.use('/', taskRoutes);

app.use('/', cityRoutes);


app.listen(PORT, () => {
    console.log(`The server is running on http://localhost:${PORT}`)
})

//app.use('/', mainRoutes);
//app.use('/users', userRoutes);

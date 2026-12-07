// Import Express
import express from 'express'
import cities from './config/database.js'
const app = express()

// Import Passport
import passport from 'passport'

// Import Strategy
import { Strategy as LocalStrategy } from 'passport-local'

// Mongoose
import mongoose from 'mongoose'

const PORT = process.env.PORT || 400

app.use(passport.initialize())

import userRoutes from './routes/userRoutes.js'
import mainRoutes from './routes/mainRoutes.js'

app.use('/', mainRoutes);
app.use('/users', userRoutes);

// // Connect To Database
// connectDB();

// Endpoints 

// Parse incoming JSON data
app.use(express.json());

app.get('/', (req, res) => {
    
})

app.get('/api/:cityName', (req, res) => {
    console.log(req.params.cityName)
    res.json(cities)
})

app.listen(PORT, () => {
    console.log(`The server is running on ${PORT}.`)
})
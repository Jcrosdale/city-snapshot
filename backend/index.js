// Import Express
const express = require('express')
const cities = require('./config/database.js')
const app = express()

// Import Passport
const passport = require('passport')
require('./config/passport.js')(passport);

// Import Strategy
const LocalStrategy = require('passport-local').Strategy

// Mongoose
const mongoose = require('mongoose')

const connectDB = require('./config/database');
const PORT = process.env.PORT || 4000

app.use(passport.initialize())

const userRoutes = require('./routes/userRoutes')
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
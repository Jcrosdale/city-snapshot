// Import Express
import express from 'express'
import cityRoutes from './routes/cityRoutes.js'

//import cities, {findById} from './config/database.js'

// Import Passport
//import passport from 'passport'

// Import Strategy
//import { Strategy as LocalStrategy } from 'passport-local'

// Mongoose
//import mongoose from 'mongoose'

//import userRoutes from './routes/userRoutes.js'
//import mainRoutes from './routes/mainRoutes.js'

const app = express()

const PORT = process.env.PORT || 4000

// Endpoints 

// Parse incoming JSON data
//app.use(express.json());

//app.use(passport.initialize())

// app.get('/', (req, res) => {
//     res.send('Database is running.')
// })

// app.get('/api/cities', (req, res) => {
//     res.status(200).json(cities)
// })

// app.get('/api/cities/:cityId', (req, res) => {
//     const city = findById(req.params.cityId);

//     if (!city) {
//         return res.status(404).json({ message: "City not found" })
//     }

//     return res.status(200).json(city)
// })

app.use('/', cityRoutes);

app.listen(PORT, () => {
    console.log(`The server is running on http://localhost:${PORT}`)
})

//app.use('/', mainRoutes);
//app.use('/users', userRoutes);

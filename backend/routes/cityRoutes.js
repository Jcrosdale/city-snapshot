// Pull city information

// Import Express
import express from 'express'
import cities, {findById} from '../config/database.js'

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Database is running.')
})

router.get('/api/cities', (req, res) => {
    res.status(200).json(cities)
})

router.get('/api/cities/:cityId', (req, res) => {
    const city = findById(req.params.cityId);

    if (!city) {
        return res.status(404).json({ message: "City not found" })
    }

    return res.status(200).json(city)
})

export default router
// Login and registration

import express from 'express'
import authController from '../controllers/auth.js'

const router = express.Router()

// Register new account
router.post('/registration', authController.postRegistration)

// Login existing user
router.post('/login', authController.postLogin)

// Logout by clearing token
router.post('/logout', authController.logout)


export default router
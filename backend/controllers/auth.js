// Registration, login, and logout

import jwt from 'jsonwebtoken';
import User from '../models/User.js'

// Generating a JWT containg the user's identity
const createToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            username: user.username,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    )
}

const authController = {

    // User login
    postLogin: async (req, res) => {
        try {
            const { email, password } = req.body;

            // Find the account by email
            const user = await User.findOne({ email });

            // Check if account and password are correct
            if (!user || !(await user.isCorrectPassword(password))) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                })
            }

            // Generates token after successful login
            const token = createToken(user);

            // Return token and user info
            res.json({
                token,
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role
                }
            })
        } catch (error) {
            res.status(500).json({ message: 'Login failed.' })
        }
    },

    // Register a new user
    postRegistration: async (req, res) => {
        try {
            const {username, email, password } = req.body;

            // Check if email or username is registered
            const existingUser = await User.findOne({
                $or: [{ email }, { username }]
            });

            if (existingUser) {
                return res.status(409).json({
                    message: 'Username or email already exists.'
                });
            }

            // Create account
            const user = await User.create({
                username,
                email, 
                password
            });

            // Automatically login new user
            const token = createToken(user);

            res.status(201).json({
                token,
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role
                }
            })
        } catch (error) {
            // Handle duplicate username or email
            if (error.code === 11000) {
                return res.status(409).json({
                    message: 'Username or email already exists.'
                });
            }
            
            res.status(400).json({
                message: error.message || 'Registration failed.'
            });
        }
    },

    // JWT logout
    logout: (req, res) => {
        res.json({ message: 'Logged out successfully.' });
    }
}

export default authController;

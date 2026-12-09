// For routes and checking for authentication

import jwt from 'jsonwebtoken'

// Verify JWT before access
const ensureAuth = (req, res, next) => {
    try {
        // Read Authorization header
        const authHeader = req.headers.authorization;

        // Require a Bearer token
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Authentication required.'
            });
        }

        // Extract token from header
        const token = authHeader.split(' ')[1];

        // Verify token is using secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach authenticated user info
        req.user = decoded;

        // Continue to protected route
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token.'
        });
    }
};
        

export default ensureAuth
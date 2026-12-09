// For routes and checking for authentication
const ensureAuth = (req, res, next) => {
        if (req.isAuthenticated()) {
            return next()
        } else {
            res.redirect('/')
        }
    }

export default ensureAuth
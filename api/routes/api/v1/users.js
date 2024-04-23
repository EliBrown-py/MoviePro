const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');

// Login route
router.post('/login',
    passport.authenticate('login', { session: false }),
    (req, res) => {
        const payload = {
            id: req.user._id,
            email: req.user.email,
            name: req.user.name, 
        };

        const token = jwt.sign(payload, process.env.TOP_SECRET_KEY, { expiresIn: '1d' }); 
        res.status(200).json({ accessToken: token });
    },
    (err, req, res) => {
        // Handle authentication errors
        res.status(401).json({ message: 'Authentication failed' });
    }
); 

module.exports = router;
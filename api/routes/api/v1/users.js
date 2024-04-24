const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');

<<<<<<< HEAD
// Login route
=======

>>>>>>> upstream/main
router.post('/login',
    passport.authenticate('login', { session: false }),
    (req, res) => {
        const payload = {
<<<<<<< HEAD
            id: req.user._id,
            email: req.user.email,
            name: req.user.name, 
        };

        const token = jwt.sign(payload, process.env.TOP_SECRET_KEY, { expiresIn: '1d' }); 
        res.status(200).json({ accessToken: token });
    },
    (err, req, res) => {
=======
            name: req.user.name,
            username: req.user.username
        };
        const token = jwt.sign(payload, process.env.TOP_SECRET_KEY, { expiresIn: '1d' }); 
        res.status(200).json({ accessToken: token });
    },
    (err, req, res, next) => {
>>>>>>> upstream/main
        // Handle authentication errors
        res.status(401).json({ message: 'Authentication failed' });
    }
); 

<<<<<<< HEAD
module.exports = router;
=======
module.exports = router;
>>>>>>> upstream/main

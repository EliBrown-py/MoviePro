const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
//const User = require('../../../models/User');
const UserModel = require('../../../models/User');



router.get('/', (req, res) => {
    res.send('Root API route users')
});

// router.post('/register', passport.authenticate('register', {session: false}), async(req, res) => {
//     res.status(200).json({
//         message: 'Registration successful',
//         user: req.user
//     });
// });

router.post('/register', async (req, res) => {
    try {
        const { name, email, username, password } = req.body;

        // Create a new user document using the UserModel schema
        const newUser = await UserModel.create({ name, email, username, password });

        // Send a success response
        res.status(201).json({ message: 'Registration successful', user: newUser });
    } catch (error) {
        // If an error occurs, send an error response
        console.error(error);
        res.status(500).json({ message: 'Registration failed, fill required fields', error: error.message });
    }
});


router.post('/login',
    passport.authenticate('login', { session: false }),
    (req, res) => {
        const payload = {
            name: req.user.name,
            username: req.user.username
        };
        const token = jwt.sign(payload, process.env.TOP_SECRET_KEY, { expiresIn: '1d' }); 
        res.status(200).json({ accessToken: token });
    },
    (err, req, res, next) => {
        // Handle authentication errors
        res.status(401).json({ message: 'Authentication failed' });
    }
); 

module.exports = router;


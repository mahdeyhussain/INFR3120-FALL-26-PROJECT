var express = require('express');
var router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/user');

// Display the registration page
router.get('/register', function(req, res) {
    res.render('register', {
        title: 'Register - CineScout',
        error: null
    });
});

// Create a new user account
router.post('/register', async function(req, res, next) {
    try {
        const { username, password } = req.body;

        if (typeof username !== 'string' ||
            typeof password !== 'string' ||
            !username.trim() ||
            password.length < 8 ||
            Buffer.byteLength(password, 'utf8') > 72) {
            return res.render('register', {
                title: 'Register - CineScout',
                error: 'Enter a username and a password of at least 8 characters (maximum 72 bytes).'
            });
        }

        const existingUser = await User.findOne({
            username: username.trim()
        });

        if (existingUser) {
            return res.render('register', {
                title: 'Register - CineScout',
                error: 'Username already exists.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username: username.trim(),
            password: hashedPassword
        });

        await newUser.save();
        res.redirect('/users/login');

    } catch (err) {
        if (err.code === 11000) {
            return res.render('register', {
                title: 'Register - CineScout',
                error: 'Username already exists.'
            });
        }

        next(err);
    }
});
// Display the login page
router.get('/login', function(req, res) {
    res.render('login', {
        title: 'Login - CineScout',
        error: null
    });
});

// Authenticate the user
router.post('/login', async function(req, res, next) {
    try {
        const { username, password } = req.body;

        if (typeof username !== 'string' ||
            typeof password !== 'string' ||
            Buffer.byteLength(password, 'utf8') > 72) {
            return res.render('login', {
                title: 'Login - CineScout',
                error: 'Invalid username or password.'
            });
        }

        const user = await User.findOne({
            username: username.trim()
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.render('login', {
                title: 'Login - CineScout',
                error: 'Invalid username or password.'
            });
        }

        // Create a new session after successful login
        req.session.regenerate(function(err) {
            if (err) return next(err);

            req.session.user = {
                id: user._id.toString(),
                username: user.username
            };

            req.session.save(function(err) {
                if (err) return next(err);
                res.redirect('/');
            });
        });

    } catch (err) {
        next(err);
    }
});

// Log out the user
router.post('/logout', function(req, res, next) {
    req.session.destroy(function(err) {
        if (err) return next(err);

        res.clearCookie('connect.sid');
        res.redirect('/users/login');
    });
});
module.exports = router;
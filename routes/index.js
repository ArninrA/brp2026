var express = require('express');
var router = express.Router();
var User = require('../models/user').User;

/* GET home page. */
router.get('/', function (req, res, next) {
    res.render('index', { title: 'BoardRhythmPlay', counter: req.session.counter, theme: 'home' });
});

/* GET login/registration page. */
router.get('/logreg', function (req, res, next) {
    res.render('logreg', { title: 'Вход', error: null, theme: 'auth' });
});

/* POST login/registration page. */
router.post('/logreg', async function (req, res, next) {
    var username = req.body.username
    var password = req.body.password
    var users = await User.find({ username: username });
    if (!users.length) {
        var user = new User({ username: username, password: password })
        await user.save();
        req.session.user_id = user._id;
        res.redirect('/');
    } else {
        var foundUser = users[0];
        if (foundUser.checkPassword(password)) {
            req.session.user_id = foundUser._id
            res.redirect('/')
        } else {
            res.render('logreg', { title: 'Вход', error: 'Пароль не верный', theme: 'auth' });
        }
    }
});

/* GET about page. */
router.get('/about', function (req, res, next) {
    res.render('about', { title: 'О проекте', theme: 'about' });
});

/* POST logout. */
router.post('/logout', function (req, res, next) {
    req.session.destroy();
    res.locals.user = null;
    res.redirect('/');
});

module.exports = router;
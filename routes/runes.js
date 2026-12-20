var express = require('express');
var router = express.Router();
var Rune = require('../models/rune').Rune;
var checkAuth = require("../middlewares/checkAuth.js");

router.get('/', function (req, res, next) {
    res.send('Новый маршрутизатор, для маршрутов, начинающихся с runes');
});

router.get("/:nick", checkAuth, async function (req, res, next) {
    var runes = await Rune.find({ nick: req.params.nick });
    console.log(runes)
    if (!runes.length) return next(new Error("Стиль не существует"))
    var rune = runes[0];
    res.render('brp', {
        title: rune.title,
        picture: rune.avatar,
        desc: rune.desc,
        theme: rune.nick
    })
});

module.exports = router;
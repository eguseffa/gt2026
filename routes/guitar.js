var express = require('express');
var router = express.Router();
var Guitar = require('../models/guitar').Guitar;

/* GET users listing. */
router.get('/', function(req, res, next) {
    res.send('новый маршрутизатор, для маршрутов, начинающихся с guitar');
});


 router.get("/:nick", async function (req, res, next) {
    var guitars = await Guitar.find({nick: req.params.nick});
    console.log(guitars)
    if (!guitars.length) return next(new Error('Такой гитары нет'))
    var guitar = guitars[0];
    res.render('guitar', {
        title: guitar.title,
        picture: guitar.avatar,
        desc: guitar.desc
    })
 })


module.exports = router;

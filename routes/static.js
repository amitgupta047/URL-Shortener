const express = require('express');

const router = express.Router();

router.get('/' , async(req ,res) => {
    if(!req.user) return res.redirect('/login')
    const allUrls = await URL.find({ createdBy: req.user._id});
    return res.render('home.ejs' , {
        urls : allUrls
    })
})

router.get('/signup' , (req , res) => {
    return res.render('userSign')
});

router.get('/login' , (req , res) => {
    return res.render('login')
})

module.exports = router;
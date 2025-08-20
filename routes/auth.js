const express=require('express');
const User = require('../models/User');
const router=express.Router();
const passport = require('passport');
router.get('/signup', (req, res) => {
    res.render('auth/signup');
});

//actually register a user
router.post('/signup', async (req, res) => {
    try {
    const { username, email,password } = req.body;

    const user = new User({ username ,email});
    await User.register(user, password);
    req.flash("success", "✅ Registration successful! Please log in.");
    res.redirect("/login");

  } catch (err) {
    if (err.name === "UserExistsError") {
      req.flash("error","❌ User already exists. Please try a different username.");
    } else {
      console.error(err);
      req.flash("error","⚠️ Something went wrong. Please try again later.");
    }
    res.redirect('/signup');
  }

})

// to get login form
router.get('/login', (req, res) => {
    res.render('auth/login');
});

// to actually login
router.post('/login',passport.authenticate('local',{
    failureRedirect: '/login',
    failureFlash: true
}) ,(req, res) => {
    req.flash('success', 'Welcome back!');
    res.redirect('/products');
})

// to logout

router.get('/logout', (req, res, next) => {
    req.logout(function(err) {
        if (err) { return next(err); }
        req.flash('success', 'Logged out successfully!');
        res.redirect('/login');
    });
});
module.exports=router;
const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const seedDB = require('./seed');
const productRoutes = require('./routes/product');
const ejsMate=require('ejs-mate');
const methodOverride=require('method-override');
const reviewRoutes=require('./routes/review');
const authRoutes=require('./routes/auth');
const flash=require('connect-flash');
const session = require('express-session');
const passport = require('passport');
const localStrategy = require('passport-local');
const User = require('./models/User');


mongoose.connect('mongodb://127.0.0.1:27017/shopping').then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log('Error:', err);
});
// ejs is templating language to set engine we have to use ejs-mate

let configSession={
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie:{
    httpOnly: true,
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 1 week
    maxAge: 1000 * 60 * 60 * 24 * 7 // 1 week
  }
};

app.engine('ejs',ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
// Public folder
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('public'));
app.use(methodOverride('_method'));
app.use(session(configSession));
app.use(flash());



app.use(passport.initialize());
app.use(passport.session());
app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
});
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(new localStrategy(User.authenticate()));

// Seeding database
// seedDB();

// app.get('/', (req, res) => {
//     res.send('This is the home page');
// });

app.use(productRoutes);
app.use(reviewRoutes);
app.use(authRoutes);

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});


// while making project keep in mind seperation of concern.
// we make models folder for schema or collections.
// model means we have product, users, reviews, cart, etc

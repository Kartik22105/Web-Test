const express = require('express');
const bcrypt = require('bcrypt');
const passport = require('passport');
const User = require('../models/user');
const router = express.Router();

router.get('/register', (req, res) => {
  res.render('register');
});

router.post('/register', async (req, res) => {
  const { email, location, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    email,
    address: { location },
    password: hashedPassword
  });

  res.redirect('/login');
});

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', passport.authenticate('local', {
     successRedirect: '/blogs',
  failureRedirect: '/login'
}));

module.exports = router;
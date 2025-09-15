const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

router.post('/signup',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
      const { email, password, name } = req.body;
      let user = await User.findOne({ email });
      if (user) return res.status(400).json({ msg: 'Email already used' });
      const passwordHash = await bcrypt.hash(password, 10);
      user = new User({ email, passwordHash, name });
      await user.save();
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.TOKEN_EXPIRES_IN || '7d' });
      res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
    } catch (err) { console.error(err); res.status(500).json({ msg: 'Server error' }); }
  }
);

router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
      const ok = await bcrypt.compare(password, user.passwordHash);
      if (!ok) return res.status(400).json({ msg: 'Invalid credentials' });
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.TOKEN_EXPIRES_IN || '7d' });
      res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
    } catch (err) { console.error(err); res.status(500).json({ msg: 'Server error' }); }
  }
);

module.exports = router;

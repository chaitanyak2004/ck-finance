const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const { JWT_SECRET } = require('../middleware/auth');

const usersPath = path.join(__dirname, '../data/users.json');

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { password: _, ...userWithoutPassword } = user;
  res.json({ token, user: userWithoutPassword });
});

// Register customer
router.post('/register', (req, res) => {
  const { username, password, name, email, phone } = req.body;
  
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
  
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ error: 'Username already exists' });
  }

  const newUser = {
    id: users.length + 1,
    username,
    password,
    role: 'customer',
    name,
    email,
    phone,
    accountNo: `CKF001${String(users.length + 1).padStart(5, '0')}`,
    balance: 0,
    creditScore: Math.floor(Math.random() * 200) + 600
  };

  users.push(newUser);
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  const token = jwt.sign(
    { id: newUser.id, username: newUser.username, role: newUser.role, name: newUser.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { password: _, ...userWithoutPassword } = newUser;
  res.json({ token, user: userWithoutPassword });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { authenticateToken } = require('../middleware/auth');

const loansPath = path.join(__dirname, '../data/loans.json');
const usersPath = path.join(__dirname, '../data/users.json');

// Get customer profile
router.get('/profile', authenticateToken, (req, res) => {
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

// Apply for loan
router.post('/loans/apply', authenticateToken, (req, res) => {
  const { loanType, amount, tenure, purpose, monthlyIncome, employment } = req.body;
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
  const user = users.find(u => u.id === req.user.id);
  const loans = JSON.parse(fs.readFileSync(loansPath, 'utf8'));

  const newLoan = {
    id: `LN${String(loans.length + 1).padStart(3, '0')}`,
    customerId: req.user.id,
    customerName: user.name,
    loanType,
    amount: parseFloat(amount),
    tenure: parseInt(tenure),
    purpose,
    status: 'pending',
    creditScore: user.creditScore || 700,
    appliedDate: new Date().toISOString().split('T')[0],
    monthlyIncome: parseFloat(monthlyIncome),
    employment
  };

  loans.push(newLoan);
  fs.writeFileSync(loansPath, JSON.stringify(loans, null, 2));
  res.json(newLoan);
});

// Get my loans
router.get('/loans', authenticateToken, (req, res) => {
  const loans = JSON.parse(fs.readFileSync(loansPath, 'utf8'));
  const myLoans = loans.filter(l => l.customerId === req.user.id);
  res.json(myLoans);
});

// Deposit amount
router.post('/deposit', authenticateToken, (req, res) => {
  const { amount, type } = req.body;
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
  const idx = users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'User not found' });

  users[idx].balance = (users[idx].balance || 0) + parseFloat(amount);
  if (type === 'fd') {
    users[idx].fdBalance = (users[idx].fdBalance || 0) + parseFloat(amount);
  }
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
  const { password: _, ...safeUser } = users[idx];
  res.json(safeUser);
});

module.exports = router;

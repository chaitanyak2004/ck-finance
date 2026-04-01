const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const loansPath = path.join(__dirname, '../data/loans.json');
const usersPath = path.join(__dirname, '../data/users.json');

// Get all loans
router.get('/loans', authenticateToken, requireAdmin, (req, res) => {
  const loans = JSON.parse(fs.readFileSync(loansPath, 'utf8'));
  res.json(loans);
});

// Approve/Reject loan
router.put('/loans/:id/status', authenticateToken, requireAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const loans = JSON.parse(fs.readFileSync(loansPath, 'utf8'));
  const idx = loans.findIndex(l => l.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Loan not found' });
  loans[idx].status = status;
  fs.writeFileSync(loansPath, JSON.stringify(loans, null, 2));
  res.json(loans[idx]);
});

// Dashboard stats
router.get('/dashboard', authenticateToken, requireAdmin, (req, res) => {
  const loans = JSON.parse(fs.readFileSync(loansPath, 'utf8'));
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
  const customers = users.filter(u => u.role === 'customer');

  const stats = {
    totalLoans: loans.length,
    approved: loans.filter(l => l.status === 'approved').length,
    pending: loans.filter(l => l.status === 'pending').length,
    rejected: loans.filter(l => l.status === 'rejected').length,
    totalAmount: loans.reduce((sum, l) => sum + l.amount, 0),
    totalCustomers: customers.length,
    monthlyData: [
      { month: 'Oct', applications: 12, amount: 4500000 },
      { month: 'Nov', applications: 18, amount: 6200000 },
      { month: 'Dec', applications: 15, amount: 5100000 },
      { month: 'Jan', applications: 22, amount: 8900000 },
      { month: 'Feb', applications: 19, amount: 7300000 },
      { month: 'Mar', applications: loans.length, amount: loans.reduce((s,l)=>s+l.amount,0) }
    ],
    loanTypeBreakdown: [
      { type: 'Personal Loan', count: loans.filter(l => l.loanType === 'Personal Loan').length },
      { type: 'Home Loan', count: loans.filter(l => l.loanType === 'Home Loan').length },
      { type: 'Business Loan', count: loans.filter(l => l.loanType === 'Business Loan').length },
      { type: 'Vehicle Loan', count: loans.filter(l => l.loanType === 'Vehicle Loan').length },
      { type: 'Education Loan', count: loans.filter(l => l.loanType === 'Education Loan').length }
    ]
  };
  res.json(stats);
});

// Credit score analysis
router.get('/credit-scores', authenticateToken, requireAdmin, (req, res) => {
  const loans = JSON.parse(fs.readFileSync(loansPath, 'utf8'));
  const analysis = loans.map(l => ({
    id: l.id,
    customerName: l.customerName,
    creditScore: l.creditScore,
    loanType: l.loanType,
    amount: l.amount,
    status: l.status,
    risk: l.creditScore >= 750 ? 'Low' : l.creditScore >= 650 ? 'Medium' : 'High'
  }));
  res.json(analysis);
});

module.exports = router;

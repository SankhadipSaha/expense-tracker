const express = require('express');
const { addExpense, getExpense, deleteExpense } = require('../controllers/expenseController');
const { addIncome, getIncome, deleteIncome } = require('../controllers/incomeController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/add-income', protect, addIncome)
    .get('/get-incomes', protect, getIncome)
    .delete('/delete-income/:id', protect, deleteIncome)
    .post('/add-expense', protect, addExpense)
    .get('/get-expenses', protect, getExpense)
    .delete('/delete-expense/:id', protect, deleteExpense);

module.exports = router;

const Expense = require('../models/ExpenseModel');

exports.addExpense = async (req, res) => {
    const { title, amount, category, description, date } = req.body;
    try {
        if (!title || !category || !date) {
            return res.status(400).json({ message: 'Title, category and date are required!' });
        }
        if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({ message: 'Amount must be a positive number!' });
        }

        const expense = new Expense({
            title, amount, category, description, date, user: req.user.id
        });

        await expense.save();
        res.status(201).json({ message: 'Expense Added Successfully', expense });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getExpense = async (req, res) => {
    try {
        const expenses = await Expense.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.deleteExpense = async (req, res) => {
    const { id } = req.params;
    try {
        const expense = await Expense.findOne({ _id: id, user: req.user.id });
        if (!expense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        await expense.deleteOne();
        res.status(200).json({ message: 'Expense Deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

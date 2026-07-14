const Income = require('../models/IncomeModel');

exports.addIncome = async (req, res) => {
    const { title, amount, category, description, date } = req.body;
    try {
        if (!title || !category || !date) {
            return res.status(400).json({ message: 'Title, category and date are required!' });
        }
        if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({ message: 'Amount must be a positive number!' });
        }

        const income = new Income({
            title, amount, category, description, date, user: req.user.id
        });

        await income.save();
        res.status(201).json({ message: 'Income Added Successfully', income });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getIncome = async (req, res) => {
    try {
        const incomes = await Income.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(incomes);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.deleteIncome = async (req, res) => {
    const { id } = req.params;
    try {
        const income = await Income.findOne({ _id: id, user: req.user.id });
        if (!income) {
            return res.status(404).json({ message: 'Income not found' });
        }
        await income.deleteOne();
        res.status(200).json({ message: 'Income Deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

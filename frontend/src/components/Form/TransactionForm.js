import React, { useState } from 'react';

const categoryOptions = {
    income: ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other'],
    expense: ['Food', 'Transport', 'Rent', 'Utilities', 'Entertainment', 'Health', 'Other']
};

function TransactionForm({ type, onSubmit }) {
    const [form, setForm] = useState({
        title: '',
        amount: '',
        date: '',
        category: '',
        description: ''
    });
    const [formError, setFormError] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormError('');

        if (!form.title || !form.amount || !form.date || !form.category) {
            setFormError('Please fill in all required fields.');
            return;
        }
        if (Number(form.amount) <= 0) {
            setFormError('Amount must be greater than zero.');
            return;
        }

        onSubmit({ ...form, amount: Number(form.amount) });
        setForm({ title: '', amount: '', date: '', category: '', description: '' });
    };

    return (
        <form className="transaction-form" onSubmit={handleSubmit}>
            {formError && <p className="form-error">{formError}</p>}
            <input
                type="text"
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
            />
            <input
                type="number"
                name="amount"
                placeholder="Amount"
                value={form.amount}
                onChange={handleChange}
                min="0.01"
                step="0.01"
            />
            <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
            />
            <select name="category" value={form.category} onChange={handleChange}>
                <option value="" disabled>Select category</option>
                {categoryOptions[type].map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>
            <textarea
                name="description"
                placeholder="Description (optional)"
                value={form.description}
                onChange={handleChange}
            />
            <button type="submit">Add {type === 'income' ? 'Income' : 'Expense'}</button>
        </form>
    );
}

export default TransactionForm;

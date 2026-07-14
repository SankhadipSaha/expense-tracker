import React from 'react';
import { useGlobalContext } from '../context/globalContext';
import TransactionForm from '../components/Form/TransactionForm';
import TransactionItem from '../components/Form/TransactionItem';

function Expenses() {
    const { expenses, addExpense, deleteExpense, totalExpense, error } = useGlobalContext();

    return (
        <div className="transactions-page">
            <h1>Expenses</h1>
            <p className="page-total">Total Expense: <strong>₹{totalExpense()}</strong></p>
            {error && <p className="form-error">{error}</p>}
            <div className="transactions-layout">
                <TransactionForm type="expense" onSubmit={addExpense} />
                <div className="transaction-list">
                    {expenses.length === 0 && <p>No expense records yet.</p>}
                    {expenses.map((expense) => (
                        <TransactionItem key={expense._id} item={{ ...expense, type: 'expense' }} onDelete={deleteExpense} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Expenses;

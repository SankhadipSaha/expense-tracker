import React from 'react';
import { useGlobalContext } from '../context/globalContext';
import TransactionForm from '../components/Form/TransactionForm';
import TransactionItem from '../components/Form/TransactionItem';

function Income() {
    const { incomes, addIncome, deleteIncome, totalIncome, error } = useGlobalContext();

    return (
        <div className="transactions-page">
            <h1>Incomes</h1>
            <p className="page-total">Total Income: <strong>₹{totalIncome()}</strong></p>
            {error && <p className="form-error">{error}</p>}
            <div className="transactions-layout">
                <TransactionForm type="income" onSubmit={addIncome} />
                <div className="transaction-list">
                    {incomes.length === 0 && <p>No income records yet.</p>}
                    {incomes.map((income) => (
                        <TransactionItem key={income._id} item={{ ...income, type: 'income' }} onDelete={deleteIncome} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Income;

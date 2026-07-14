import React from 'react';
import { useGlobalContext } from '../context/globalContext';

function Dashboard() {
    const { incomes, expenses, totalIncome, totalExpense, totalBalance } = useGlobalContext();

    const recentTransactions = [...incomes, ...expenses]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <div className="stats-cards">
                <div className="stat-card balance">
                    <h3>Total Balance</h3>
                    <p>₹{totalBalance()}</p>
                </div>
                <div className="stat-card income">
                    <h3>Total Income</h3>
                    <p>₹{totalIncome()}</p>
                </div>
                <div className="stat-card expense">
                    <h3>Total Expense</h3>
                    <p>₹{totalExpense()}</p>
                </div>
            </div>

            <div className="recent-transactions">
                <h2>Recent Transactions</h2>
                {recentTransactions.length === 0 && <p>No transactions yet. Add an income or expense to get started.</p>}
                <ul>
                    {recentTransactions.map((t) => (
                        <li key={t._id} className={t.type}>
                            <span>{t.title}</span>
                            <span>{t.type === 'expense' ? '-' : '+'}₹{t.amount}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Dashboard;

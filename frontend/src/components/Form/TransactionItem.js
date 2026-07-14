import React from 'react';

function TransactionItem({ item, onDelete }) {
    const { _id, title, amount, date, category, description, type } = item;

    return (
        <div className={`transaction-item ${type}`}>
            <div className="transaction-info">
                <h4>{title}</h4>
                <p className="transaction-meta">
                    {category} · {new Date(date).toLocaleDateString()}
                </p>
                {description && <p className="transaction-desc">{description}</p>}
            </div>
            <div className="transaction-actions">
                <span className={`transaction-amount ${type}`}>
                    {type === 'expense' ? '-' : '+'}₹{amount}
                </span>
                <button className="delete-btn" onClick={() => onDelete(_id)}>✕</button>
            </div>
        </div>
    );
}

export default TransactionItem;

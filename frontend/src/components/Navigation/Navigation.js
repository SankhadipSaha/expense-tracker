import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useGlobalContext } from '../../context/globalContext';

function Navigation() {
    const { user, logout } = useGlobalContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navigation">
            <div className="nav-brand">💰 Expense Tracker</div>
            <div className="nav-links">
                <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                    Dashboard
                </NavLink>
                <NavLink to="/incomes" className={({ isActive }) => isActive ? 'active' : ''}>
                    Incomes
                </NavLink>
                <NavLink to="/expenses" className={({ isActive }) => isActive ? 'active' : ''}>
                    Expenses
                </NavLink>
            </div>
            <div className="nav-user">
                <span>{user?.name}</span>
                <button onClick={handleLogout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navigation;

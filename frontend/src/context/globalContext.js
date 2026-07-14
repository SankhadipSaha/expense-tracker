import React, { useContext, useState, useEffect, useCallback } from "react";
import axios from 'axios';

const BASE_URL = "http://localhost:5000/api/v1/";
const GlobalContext = React.createContext();

export const GlobalProvider = ({ children }) => {
    const [incomes, setIncomes] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('user');
        return stored ? JSON.parse(stored) : null;
    });

    const authHeader = () => ({
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });

    // ---- Auth ----
    const register = async (form) => {
        const res = await axios.post(`${BASE_URL}auth/register`, form);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data));
        setUser(res.data);
        return res.data;
    };

    const login = async (form) => {
        const res = await axios.post(`${BASE_URL}auth/login`, form);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data));
        setUser(res.data);
        return res.data;
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setIncomes([]);
        setExpenses([]);
    };

    // ---- Incomes ----
    const addIncome = async (income) => {
        try {
            await axios.post(`${BASE_URL}add-income`, income, authHeader());
            getIncomes();
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    };

    const getIncomes = useCallback(async () => {
        try {
            const response = await axios.get(`${BASE_URL}get-incomes`, authHeader());
            setIncomes(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    }, []);

    const deleteIncome = async (id) => {
        try {
            await axios.delete(`${BASE_URL}delete-income/${id}`, authHeader());
            getIncomes();
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    };

    // ---- Expenses ----
    const addExpense = async (expense) => {
        try {
            await axios.post(`${BASE_URL}add-expense`, expense, authHeader());
            getExpenses();
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    };

    const getExpenses = useCallback(async () => {
        try {
            const response = await axios.get(`${BASE_URL}get-expenses`, authHeader());
            setExpenses(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    }, []);

    const deleteExpense = async (id) => {
        try {
            await axios.delete(`${BASE_URL}delete-expense/${id}`, authHeader());
            getExpenses();
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    };

    // ---- Totals ----
    const totalIncome = () => incomes.reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpense = () => expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const totalBalance = () => totalIncome() - totalExpense();

    // Load data once logged in
    useEffect(() => {
        if (user) {
            getIncomes();
            getExpenses();
        }
    }, [user, getIncomes, getExpenses]);

    return (
        <GlobalContext.Provider value={{
            user, register, login, logout,
            addIncome, getIncomes, incomes, deleteIncome,
            addExpense, getExpenses, expenses, deleteExpense,
            totalIncome, totalExpense, totalBalance,
            error, setError
        }}>
            {children}
        </GlobalContext.Provider>
    );
};

export const useGlobalContext = () => {
    return useContext(GlobalContext);
};

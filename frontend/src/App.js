import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Income from './pages/Income';
import Expenses from './pages/Expenses';
import Login from './pages/Login';
import Register from './pages/Register';
import Navigation from './components/Navigation/Navigation';
import { useGlobalContext } from './context/globalContext';

function ProtectedRoute({ children }) {
  const { user } = useGlobalContext();
  return user ? children : <Navigate to="/login" replace />;
}

function AppLayout({ children }) {
  const { user } = useGlobalContext();
  return (
    <div className="app-shell">
      {user && <Navigation />}
      <main className="app-content">{children}</main>
    </div>
  );
}

function App() {
  const { user } = useGlobalContext();

  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/incomes" element={<ProtectedRoute><Income /></ProtectedRoute>} />
          <Route path="/expenses" element={<ProtectedRoute><Expenses /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;

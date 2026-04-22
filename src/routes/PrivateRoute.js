import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoginPage from '../pages/LoginPage';

const PrivateRoute = ({ children, requiredRole }) => {
  const { user, loading, role } = useAuth();

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to={role === 'admin' ? '/dashboard-admin' : '/dashboard-user'} />;
  }

  return children;
};

export default PrivateRoute;

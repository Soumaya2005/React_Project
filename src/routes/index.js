import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import PrivateRoute from './PrivateRoute';
import Layout from '../components/Layout';
import LoginPage from '../pages/LoginPage';
import UserDashboard from '../pages/UserDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import InvoiceListPage from '../pages/InvoiceListPage';
import TrackingPage from '../pages/TrackingPage';
import ValidationPage from '../pages/ValidationPage';
import SettingsPage from '../pages/SettingsPage';

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={user ? <Navigate to="/" /> : <LoginPage />}
      />

      {/* Protected Routes */}
      <Route
        path="/dashboard-user"
        element={
          <PrivateRoute requiredRole="user">
            <Layout>
              <UserDashboard />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/dashboard-admin"
        element={
          <PrivateRoute requiredRole="admin">
            <Layout>
              <AdminDashboard />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/invoices"
        element={
          <PrivateRoute>
            <Layout>
              <InvoiceListPage />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/tracking"
        element={
          <PrivateRoute requiredRole="user">
            <Layout>
              <TrackingPage />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/validation"
        element={
          <PrivateRoute requiredRole="admin">
            <Layout>
              <ValidationPage />
            </Layout>
          </PrivateRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <PrivateRoute requiredRole="admin">
            <Layout>
              <SettingsPage />
            </Layout>
          </PrivateRoute>
        }
      />

      {/* Default Route */}
      <Route
        path="/"
        element={
          user ? (
            <Navigate to={user.role === 'admin' ? '/dashboard-admin' : '/dashboard-user'} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Not Found */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;

// components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const user = sessionStorage.getItem('adminData');

  return user ? children : <Navigate to="/admin-login" />;
};

export default ProtectedRoute;

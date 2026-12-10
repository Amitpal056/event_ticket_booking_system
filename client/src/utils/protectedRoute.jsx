import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return <h2>Checking Authentication...</h2>;
  }
  if (!user) {
    return <Navigate to="/homepage" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;

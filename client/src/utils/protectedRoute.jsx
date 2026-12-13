// Prevents unauthenticated users from entering pages nested under this route.
import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet, useNavigate } from "react-router-dom";

const ProtectedRoute = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  if (loading) {
    return <h2>Checking Authentication...</h2>;
  }
  if (!user) {
    return <Navigate to="/" replace />;
  }
  
  return <Outlet />;
};

export default ProtectedRoute;

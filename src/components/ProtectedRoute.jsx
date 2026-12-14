import React from "react";
import { useAuth } from "../context/auth";
import { Navigate, Outlet, useLocation } from "react-router";

export default function ProtectedRoute() {
  const { user } = useAuth();
  const location = useLocation();
  return !user ? (
    <Navigate to="/login" replace state={{ from: location.pathname }} />
  ) : (
    <Outlet />
  );
}

import React from "react";
import { useAuth } from "../context/auth";
import { Navigate, Outlet, useLocation } from "react-router";

export default function PublicOnlyRoute() {
  const { user } = useAuth();
  const location = useLocation();

  const from = location.state?.from || "/movies";
  return user ? <Navigate to={from} replace /> : <Outlet />;
}

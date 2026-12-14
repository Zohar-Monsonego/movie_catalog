import React from "react";
import { NavLink } from "react-router";
import { useAuth } from "../context/auth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
        Home
      </NavLink>

      <NavLink
        to="/movies"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Movies
      </NavLink>

      {!user ? (
        <NavLink to="/login" replace>
          Login
        </NavLink>
      ) : (
        <>
          <span>{user}</span>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  );
}

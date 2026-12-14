import React from "react";
import { useState } from "react";
import { useAuth } from "../context/auth";
import { useNavigate, useLocation } from "react-router";

export default function Login() {
  const [name, setName] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const location = useLocation();
  const from = location.state?.from || "/movies";

  function handleSubmit(event) {
    event.preventDefault();
    login(name);
    navigate(from, { replace: true });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>
      <button type="submit">Login</button>
    </form>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (email === "admin@example.com" && password === "admin123") {
      // For demo, put provided token so dashboard API works even with hardcoded creds
      const demoToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInBob25lIjoiNzc2ODg2MDk3NiIsImlhdCI6MTc2MTkxMjc5NCwiZXhwIjoxNzYxOTE2Mzk0fQ.sezrMgXmNDS4WEj_x_7aMIpeJwcdtSY7GKdy0ixwWX8";
      localStorage.setItem("auth", "true");
      localStorage.setItem("token", demoToken);
      setLoading(false);
      navigate("/dashboard");
      return;
    }

    try {
      const body = { phone: email, password };
      const res = await axiosInstance.post("api/auth/login", body, {
        headers: { "Content-Type": "application/json" },
      });
      const token = res?.data?.token || res?.data?.accessToken || res?.data?.data?.token;
      if (token) {
        localStorage.setItem("token", token);
      }
      localStorage.setItem("auth", "true");
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow">
        <h1 className="text-2xl font-semibold text-center">Login</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-700">Phone or Email</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded-md border px-3 h-11 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="7768860976 or admin@example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full rounded-md border px-3 h-11 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

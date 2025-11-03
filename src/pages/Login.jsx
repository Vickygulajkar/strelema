import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const demoToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInBob25lIjoiNzc2ODg2MDk3NiIsImlhdCI6MTc2MTkxMjc5NCwiZXhwIjoxNzYxOTE2Mzk0fQ.sezrMgXmNDS4WEj_x_7aMIpeJwcdtSY7GKdy0ixwWX8";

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
      localStorage.setItem("auth", "true");
      localStorage.setItem("token", demoToken);
      setLoading(false);
      navigate("/dashboard", { state: { skipApiCall: true } });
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
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-50">
      <div className="mx-auto max-w-6xl px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        {/* Left brand/illustration */}
        <div className="hidden md:block mr-10">
          <div className="relative rounded-3xl bg-white/60 backdrop-blur shadow-[0_10px_30px_rgba(25,25,25,0.08)] p-10">
            <p className="text-4xl font-extrabold tracking-tight" style={{ fontFamily: 'DynaPuff, system-ui, serif' }}>Travello</p>
            <p className="mt-3 text-[#5E6282] max-w-md">Sign in to manage your trips, view bookings, and access the admin dashboard.</p>
          </div>
        </div>

        {/* Right form card */}
        <div className="w-full max-w-md md:ml-auto">
          <div className="rounded-2xl bg-white p-8 shadow-[0_10px_30px_rgba(25,25,25,0.08)] ">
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
                  placeholder="Enter Phone Number"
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
                className="w-full h-11 rounded-md bg-[#F2994A] text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useState } from "react";

export default function Login() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Placeholder login logic
    if (credentials.email && credentials.password) {
      alert("Login successful!");
      // Redirect to Home page or dashboard
    } else {
      alert("Please enter valid email and password.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-primary-light">
      <div className="card max-w-md w-full p-8">
        <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          FinanceGuide Login
        </h2>
        <form onSubmit={handleLogin}>
          <label className="block mb-2 font-semibold text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={credentials.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="border p-2 w-full rounded mb-4"
            required
          />

          <label className="block mb-2 font-semibold text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="border p-2 w-full rounded mb-6"
            required
          />

          <button
            type="submit"
            className="bg-primary-blue hover:bg-primary-dark text-white font-semibold py-2 px-4 w-full rounded-lg transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

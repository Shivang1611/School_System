import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import logo from "../../assets/logo.jpg";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("STUDENT"); // default role
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", { email, password, role });
      alert("Registered successfully! Please login.");
      navigate("/login");
    } catch (err: any) {
      alert(err.response?.data?.msg || "Register failed");
    }
  };

  return (
    <div
      className={`flex items-center justify-center h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      {/* Dark/Light Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium 
                   border shadow-md transition 
                   bg-white hover:bg-gray-100 dark:bg-gray-800 dark:text-white"
      >
        {darkMode ? "🌞" : "🌙"}
      </button>

      {/* Register Card */}
      <div
        className={`relative z-10 w-full max-w-md rounded-xl shadow-2xl p-8 transition-colors duration-300 ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img
            src={logo}
            alt="Logo"
            className="w-20 h-20 object-cover mb-4 rounded-full shadow-md"
          />
          <h2 className="text-xl font-bold uppercase tracking-wide">
            abc School
          </h2>
        </div>

    
          {/* Role */}
          <h3 className="text-xl font-bold  uppercase tracking-wide">
            select role
          </h3>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border-b-2 border-gray-300 dark:border-gray-600 
                       focus:border-red-500
                       focus:outline-none py-3 px-2 
                       bg-transparent dark:bg-gray-800 text-black dark:text-white"
          >
            <option value="STUDENT">Student</option>
            <option value="PARENT">Parent</option>
            <option value="TEACHER">Teacher</option>
            <option value="ADMIN">Admin</option>
            
          </select>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          {/* Email */}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="w-full border-b-2 border-gray-300 dark:border-gray-600 
                       focus:border-red-500 focus:outline-none py-3 px-2 
                       bg-transparent placeholder-gray-400 dark:placeholder-gray-500"
          />

          {/* Password */}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="w-full border-b-2 border-gray-300 dark:border-gray-600 
                       focus:border-red-500 focus:outline-none py-3 px-2 
                       bg-transparent placeholder-gray-400 dark:placeholder-gray-500"
          />

        
          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold
                       hover:bg-red-700 transition"
          >
            REGISTER
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <span className="flex-1 border-t border-gray-300 dark:border-gray-600"></span>
            <span className="text-xs text-gray-500 dark:text-gray-400">or</span>
            <span className="flex-1 border-t border-gray-300 dark:border-gray-600"></span>
          </div>

          {/* Login Link */}
          <p className="text-sm text-center text-gray-600 dark:text-gray-400 mt-4">
            Already have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

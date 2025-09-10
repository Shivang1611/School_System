
import { useNavigate } from "react-router-dom";
import { useEffect } from 'react';

export default function LandingPage() {
  const navigate = useNavigate();
   useEffect(() => {
    const registered = localStorage.getItem("registered");
    if (!registered) {
      navigate("/login"); // or "/register" if you prefer
    }
  }, [navigate]);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6">
        <h1 className="text-2xl font-bold">School Management System</h1>
        <button
          onClick={() => navigate("/login")}
          className="px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg shadow-md hover:bg-gray-200 transition"
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center flex-grow text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Manage Your School Efficiently 🚀
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          A complete platform for Admins, Teachers, Students, and Parents —
          attendance, reports, fees, and communication in one place.
        </p>
        <button
          onClick={() => navigate("/login")}
          className="px-8 py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg shadow-lg hover:bg-yellow-500 transition"
        >
          Get Started
        </button>
      </div>

      {/* Footer */}
      <footer className="text-center p-4 bg-black bg-opacity-20">
        © {new Date().getFullYear()} School Management System. All rights reserved.
      </footer>
    </div>
  );
}

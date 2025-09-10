import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login/Login";
import Register from "./pages/login/Register";
import LandingPage from "./pages/home/LandingPage";
import type { JSX } from "react";
import Dashboard from "./pages/home/dashboard";
import Teacher from "./pages/home/Teacher";
import Students from "./pages/home/Students";



function Protected({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem("registered");
  return token ? children : <Navigate to="/login" />;
}



export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/LandingPage" element={<LandingPage />} />
        <Route path="/Teacher" element={<Teacher />} />
        <Route path="/Students" element={<Students />} />

        <Route
          path="/dashboard"
          element={
            <Protected>
              <Dashboard />
            </Protected>
          }
        />
        
      </Routes>
    </BrowserRouter>
  );
}

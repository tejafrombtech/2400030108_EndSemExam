import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import "./App.css";

import Login from "./login.jsx";
import Dashboard from "./dashboard.jsx";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* When opening "/", redirect to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Open login normally */}
          <Route path="/login" element={<Login />} />

          {/* Dashboard protected */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

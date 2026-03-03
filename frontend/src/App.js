import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/Login/LoginPage';
import AdmissionsPage from './pages/Admissions/AdmissionsPage';
import PublicAboutPage from './pages/PublicAboutPage';
import Dashboard from './pages/Dashboard/Dashboard';
import './index.css';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/" />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<PublicAboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route
            path="/dashboard/:role"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

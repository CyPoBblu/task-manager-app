import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import { HomeDashboard, ActiveSprint, AdminPanel, Login, NotFound } from './components/pages';
import './App.module.css';

/**
 * Главный компонент приложения
 * @returns {JSX.Element} Корневой компонент
 */
function App() {
  return (
    <div className="app">
      <Router>
        <AuthProvider>
          <AppProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                  <Route index element={<Navigate to="/dashboard" />} />
                  <Route path="/dashboard" element={<HomeDashboard />} />
                  <Route path="/sprint" element={<ActiveSprint />} />
                  <Route path="/admin" element={<AdminPanel />} />
                </Route>
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppProvider>
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;
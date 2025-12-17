import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './layout/Auth';
import Home from './layout/Home';
import Dashboard from './layout/Dashboard';
import ProfilePage from './layout/ProfilePage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/Profile" element={<ProfilePage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

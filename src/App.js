import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UploadFile1 from './pages/UploadFile1';
import Navigation from './components/Navbar';
import Footer from './components/Footer';

const AppContent = () => {
  const location = useLocation();

  // Hide Navigation and Footer only on /dashboard
  const hideLayout = location.pathname === '/dashboard';

  return (
    <>
      {!hideLayout && <Navigation />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/UploadFile1" element={<UploadFile1 />} />
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import JobPortal from './pages/JobPortal';
import Preparation from './pages/Preparation';
import Companies from './pages/Companies';
import DSASheets from './pages/DSASheets';
import './App.css';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <Router>
      <div className={`app-container ${theme}`}>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<JobPortal />} />
            <Route path="/prep" element={<Preparation />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/dsa" element={<DSASheets />} />
          </Routes>
        </main>
        <footer className="footer glass-panel">
          <div className="container">
            <p>&copy; 2026 CareerFuel. Elevate your professional journey.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Sample from './pages/sample';
import Team from './pages/Team';
import Member from './pages/Member';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-container">
      <ScrollToTop />
      <Header theme={theme} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sample" element={<Sample />} />
        <Route path="/team" element={<Team />} />
        <Route path="/team/:slug" element={<Member />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}
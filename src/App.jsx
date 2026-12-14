import React, { lazy, Suspense, useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Sample from './pages/sample';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

// Downloaded only when someone opens a team page, so the home page stays light.
const Team = lazy(() => import('./pages/Team'));
const Member = lazy(() => import('./pages/Member'));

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
      {/* The empty page keeps the footer in place while a team page downloads. */}
      <Suspense fallback={<main className="team-page" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sample" element={<Sample />} />
          <Route path="/team" element={<Team />} />
          <Route path="/team/:slug" element={<Member />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}
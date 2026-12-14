import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="team-page">
      <title>Page not found · BitSavvy</title>
      <h1 className="section-title">404</h1>
      <p className="team-intro">This page doesn't exist.</p>
      <Link to="/" className="btn-secondary">
        <ArrowLeft size={18} /> Back home
      </Link>
    </main>
  );
}

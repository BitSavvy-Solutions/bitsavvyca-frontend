import React, { useState, useEffect } from 'react';
import { Database, Globe, Server, ArrowUpRight } from 'lucide-react'; // Clean icons
import Sidebar from '../components/Sidebar';
import Section from '../components/Section';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [activeSection, setActiveSection] = useState('manifesto');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.5 }
    );

    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      // Offset for the 80px header + 40px padding
      const y = element.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="page-body">
      <Sidebar activeSection={activeSection} onNavClick={scrollToSection} />

      <main className="main-content">
        
        <Section id="manifesto" title="Our Manifesto">
          <h3 style={{ marginBottom: '1rem' }}>Sovereign AI Infrastructure for the Open Web</h3>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem', maxWidth: '600px' }}>
            No data harvesting. No hidden code. No black boxes. We build utility-first AI infrastructure for organizations that demand absolute privacy.
          </p>
          <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span style={{ color: '#10b981' }}>○ 100% Open Source</span>
            <span style={{ color: '#f59e0b' }}>🔒 Local-First Architecture</span>
          </div>

          {/* CTA BUTTONS */}
          <div className="manifesto-ctas">
            <a href="https://example.com/how-it-works" target="_blank" rel="noopener noreferrer" className="btn-primary">
              See how it works <ArrowUpRight size={18} />
            </a>
            <a href="https://example.com/tech-specs" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              View Technical Specs <ArrowUpRight size={18} />
            </a>
          </div>
        </Section>

        <Section id="principles" title="Our Principles">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <ProductCard 
              icon={<><Database size={24} style={{margin: '0 auto 8px'}}/>  
Data Sovereignty</>}
              description="We believe your data belongs on your machine. Our tools are designed to run locally, ensuring your insights remain yours."
            />
            <ProductCard 
              icon={<><Globe size={24} style={{margin: '0 auto 8px'}}/>  
Radical Transparency</>}
              description="Every line of code we write is public. We invite audit, contribution, and scrutiny."
            />
            <ProductCard 
              icon={<><Server size={24} style={{margin: '0 auto 8px'}}/>  
Independent Infrastructure</>}
              description="We are not beholden to outside investors or corporate data-brokers. We are a self-funded engineering team focused on building reliable tools that last."
            />
          </div>
        </Section>

        <Section id="pow" title="Proof of Work">
          <p style={{ color: '#10b981', marginBottom: '1rem' }}>○ In beta...</p>
          <div className="pow-grid">
            <ProductCard title="AIDA" description="Open-source, multi-model AI agent." />
            <ProductCard title="AI Tutor" description="Lightweight tech infrastructure, powered by AI." />
          </div>

          <p style={{ color: '#f59e0b', marginBottom: '1rem', marginTop: '2rem' }}>•••• In development...</p>
          <div className="pow-grid">
            <ProductCard title="Deepmask" description="Defending against deepfakes with unique, AI-generated virtual personas." />
          </div>
        </Section>

        <Section id="architecture" title="Our Local-First Architecture">
          <p style={{ marginBottom: '2rem' }}>Learn how BitSavvy Ecosystem works</p>
          <div style={{ width: '100%', height: '400px', border: '1px dashed var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            [ Architecture Diagram Component Goes Here ]
          </div>
        </Section>

      </main>
    </div>
  );
}
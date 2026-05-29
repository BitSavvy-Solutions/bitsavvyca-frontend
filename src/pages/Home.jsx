import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Section from '../components/Section';
import ProductCard from '../components/ProductCard';
import ArchitectureDiagram from '../components/ArchitectureDiagram';

export default function Home() {
  const [activeSection, setActiveSection] = useState('principles');
  const heroRef = useRef(null);

  // Added mouse move handler for the spotlight
  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    heroRef.current.style.setProperty('--mouse-x', `${x}px`);
    heroRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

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
    //   // Offset for the 80px header + 40px padding
    //   const y = element.getBoundingClientRect().top + window.scrollY - 120;
    //   window.scrollTo({ top: y, behavior: 'smooth' });
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
        {/* HERO SECTION: Full width, no sidebar */}
        <section 
            id="manifesto" 
            className="hero-section"
            ref={heroRef}
            onMouseMove={handleMouseMove}
        >
            <h1 className="hero-title">
                Open, 
                <br></br>
                <span style={{ fontSize: '.8em', verticalAlign: 'middle' }}>but</span> Private.
            </h1>
            <h3 style={{ marginBottom: '1rem' }}>Sovereign AI Infrastructure for the Open Web.</h3>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
            No data harvesting. No hidden code. No black boxes. We build utility-first AI infrastructure for organizations that demand absolute privacy.
            </p>
            
            <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img src="/in_progress.svg" alt="Open Source" style={{ width: '24px', height: '24px' }} />
                <span style={{ fontWeight: 500 }}>100% Open Source</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img src="/private_data.svg" alt="Local First" style={{ width: '24px', height: '24px' }} />
                <span style={{ fontWeight: 500 }}>Local-First Architecture</span>
            </div>
            </div>

            {/* <div className="manifesto-ctas">
            <a href="https://example.com/how-it-works" target="_blank" rel="noopener noreferrer" className="btn-primary">
                See how it works <ArrowUpRight size={18} />
            </a>
            <a href="https://example.com/tech-specs" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View Technical Specs <ArrowUpRight size={18} />
            </a>
            </div> */}
            <div style={{ marginTop: '2.5rem', color: 'var(--text-muted)', fontSize: '1rem' }}>Full details coming soon.</div>
        </section>

        {/* PAGE BODY: Contains Sidebar and remaining sections */}
        <div className="page-body">
        <Sidebar activeSection={activeSection} onNavClick={scrollToSection} />

        <main className="main-content">
            <Section id="principles" title="Our Principles">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <ProductCard 
                icon={
                    <div className="principle-icon-title">
                    <img src="/data_sovereignty.svg" alt="Data Sovereignty" className="theme-icon" />
                    <span>Data  
    Sovereignty</span>
                    </div>
                }
                description="We believe your data belongs on your machine. Our tools are designed to run locally, ensuring your insights remain yours."
                />
                <ProductCard 
                icon={
                    <div className="principle-icon-title">
                    <img src="/radical_transparency.svg" alt="Radical Transparency" className="theme-icon" />
                    <span>Radical  
    Transparency</span>
                    </div>
                }
                description="Every line of code we write is public. We invite audit, contribution, and scrutiny."
                />
                <ProductCard 
                icon={
                    <div className="principle-icon-title">
                    <img src="/independent_infra.svg" alt="Independent Infrastructure" className="theme-icon" />
                    <span>Independent  
    Infrastructure</span>
                    </div>
                }
                description="We are not beholden to outside investors or corporate data-brokers. We are a self-funded engineering team focused on building reliable tools for the community that last."
                />
            </div>
            </Section>

            <Section id="pow" title="Proof of Work">
            <p style={{ color: '#07B807', marginBottom: '1rem' }}>○ In beta...</p>
            <div className="pow-grid">
                <a href="https://aida.iverse.space/" target="_blank" rel="noopener noreferrer">
                    <ProductCard title="AIDA" description="Open-source, multi-model AI agent." />
                </a>
                <a href="https://beta-aitut.iverse.space/" target="_blank" rel="noopener noreferrer">
                    <ProductCard title="AI Tutor" description="Lightweight tech infrastructure, powered by AI." />
                </a>
            </div>

            <p style={{ color: '#C77100', marginBottom: '1rem', marginTop: '2rem' }}>•••• In development...</p>
            <div className="pow-grid">
                <a href="http://deepmask.ai" target="_blank" rel="noopener noreferrer">
                    <ProductCard title="Deepmask" description="Defending against deepfakes with unique, AI-generated virtual personas." />
                </a>
            </div>
            </Section>

            {/* <Section id="architecture" title="Our Local-First Architecture">
            <p style={{ marginBottom: '2rem' }}>Learn how BitSavvy Ecosystem works</p>
            <div style={{ width: '100%', maxWidth: '100%', overflowX: 'auto' }}>
                <ArchitectureDiagram />
            </div>
            </Section> */}

        </main>
        </div>
    </>
  );
}
import React, { useState, useEffect } from 'react';
import { portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialAccounts } from './components/SocialAccounts';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { CursorTrail } from './components/CursorTrail';
import './App.css';

const getInitialTheme = () => {
  // 1. Check localStorage
  const saved = localStorage.getItem('sk-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  // 2. Fall back to OS preference
  if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
  return 'dark';
};

export function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sk-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const hideToast = () => {
    setToast({ message: '', type: 'success' });
  };

  return (
    <div className="portfolio-app">
      <CursorTrail />

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        <Hero
          personalData={portfolioData.personal}
          stats={portfolioData.stats}
          showToast={showToast}
        />

        <SocialAccounts
          accounts={portfolioData.accounts}
          showToast={showToast}
        />

        <Projects
          projects={portfolioData.projects}
        />

        <Skills
          skillGroups={portfolioData.skills}
        />

        <Experience
          experienceList={portfolioData.experience}
          educationList={portfolioData.education}
        />

        <Contact
          personalData={portfolioData.personal}
          showToast={showToast}
        />
      </main>

      <Footer
        personalData={portfolioData.personal}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />
    </div>
  );
}

export default App;

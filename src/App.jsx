import React, { useState, useEffect, useRef } from 'react';
import { Info, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Fellowship from './components/Fellowship';
import GenAIJourney from './components/GenAIJourney';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import AmbientCanvas from './components/AmbientCanvas';

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [resumeNotice, setResumeNotice] = useState(false);
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b0f19' : '#f8fafc');
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleResumeMissing = () => {
    setResumeNotice(true);
    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = setTimeout(() => {
      setResumeNotice(false);
    }, 6500);
  };

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <AmbientCanvas theme={theme} />
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onResumeMissing={handleResumeMissing}
      />

      <main id="main-content">
        <Hero onResumeMissing={handleResumeMissing} />
        <About />
        <Fellowship />
        <GenAIJourney />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>

      {resumeNotice && (
        <div
          className="resume-toast"
          role="status"
          aria-live="polite"
        >
          <Info size={18} aria-hidden="true" className="resume-toast-icon" />
          <div className="resume-toast-text">
            <strong>Resume PDF pending upload</strong>
            <span>
              <code>public/resume.pdf</code> has not been added yet. You can reach out via{' '}
              <a href="#contact" onClick={() => setResumeNotice(false)}>
                Contact
              </a>{' '}
              to request a copy.
            </span>
          </div>
          <button
            type="button"
            className="resume-toast-close"
            onClick={() => setResumeNotice(false)}
            aria-label="Dismiss notification"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            &copy; {new Date().getFullYear()} Christy Marrya George. Built with React &amp; Vite.
          </p>
          <div className="footer-links">
            <a href="#fellowship">Fellowship</a>
            <a href="#projects">Projects</a>
            <a href="https://github.com/chxisty" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/christy-marrya-george/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

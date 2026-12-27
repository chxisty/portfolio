import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';
import logoImg from '../assets/logo.jpg';
import { RESUME_PATH, RESUME_FILENAME, handleResumeDownload } from '../utils/resume';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Fellowship', href: '#fellowship' },
  { name: 'Journey', href: '#journey' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ theme, toggleTheme, onResumeMissing }) => {
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 220;

      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = section;
            break;
          }
        }
      }
      if (current) {
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const onResumeClick = (e) => {
    setMobileMenuOpen(false);
    handleResumeDownload(e, onResumeMissing);
  };

  return (
    <header>
      <nav className="navbar" aria-label="Primary Navigation">
        <div className="nav-container">
          <a
            href="#top"
            className="nav-logo"
            aria-label="Christy Marrya George — Back to top"
          >
            <img
              src={logoImg}
              alt="Christy Marrya George logo"
              className="nav-logo-img"
            />
            <span className="nav-logo-text">
              Christy<span className="nav-logo-dot">.</span>
            </span>
          </a>

          <div className="nav-right-group">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                    aria-current={
                      activeSection === link.href.substring(1) ? 'location' : undefined
                    }
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                onClick={onResumeClick}
                className="nav-resume-btn"
                title="Download Resume (PDF)"
              >
                <Download size={15} aria-hidden="true" />
                <span>Resume</span>
              </a>

              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              >
                {theme === 'dark' ? (
                  <Sun size={18} aria-hidden="true" />
                ) : (
                  <Moon size={18} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? (
                  <X size={22} aria-hidden="true" />
                ) : (
                  <Menu size={22} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="mobile-menu-drawer">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`mobile-nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              onClick={onResumeClick}
              className="shimmer-btn mobile-resume-btn"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

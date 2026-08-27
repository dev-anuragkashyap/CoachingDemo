import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Dynamic Navigation Configuration Array
  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Results', path: '/results' },
    { label: 'Contact', path: '/contact' }
  ];

  // Handles state reset, smooth scroll to top, and page transition
  const handleNavigation = (path) => {
    setIsMobileMenuOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar-wrapper">
      <div className="container">
        <nav className="navbar">
          {/* Dynamic Brand Logo linking back to root */}
          <Link
            to="/"
            className="navbar-logo"
            onClick={() => handleNavigation('/')}
            aria-label="Excel Academy Home"
          >
            <div className="logo-shield-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L1 7l11 5 9-4.09V17h2V7L12 2zM3.45 10.55L12 14.44l7.55-3.43L12 7.56 3.45 10.55zM12 16.5l-6-2.73v3.73c0 2.21 2.69 4 6 4s6-1.79 6-4v-3.73l-6 2.73z" />
              </svg>
            </div>
            <div className="logo-text-group">
              <span className="logo-title">EXCEL ACADEMY</span>
              <span className="logo-tagline">Achieve. Excel. Succeed.</span>
            </div>
          </Link>

          {/* Dynamic Links Drawer */}
          <div className={`navbar-menu-drawer ${isMobileMenuOpen ? 'active' : ''}`}>
            <ul className="navbar-nav-links">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `nav-item-link ${isActive ? 'active' : ''}`
                    }
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Direct CTA Button linking to Contact */}
            <div className="navbar-cta-wrapper">
              <button
                type="button"
                className="btn btn-navy nav-enquire-btn"
                onClick={() => handleNavigation('/contact')}
              >
                Enquire Now
              </button>
            </div>
          </div>

          {/* Mobile Hamburger Drawer Toggle */}
          <button
            type="button"
            className={`navbar-hamburger ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </nav>
      </div>
    </header>
  );
}
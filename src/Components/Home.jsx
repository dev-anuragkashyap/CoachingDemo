import React from 'react';
import { Link } from 'react-router-dom'; // 1. Ensure Link is imported
import './Home.css';

export default function Home() {
  const courses = [
    {
      id: 'c1',
      title: 'Class 9 – 10',
      description: 'Foundation courses for strong concepts and better future.',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
        </svg>
      )
    },
    {
      id: 'c2',
      title: 'Class 11 – 12',
      description: 'Boards preparation with concept clarity and exam strategies.',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
        </svg>
      )
    },
    {
      id: 'c3',
      title: 'IIT-JEE',
      description: 'Advanced preparation for JEE Main & JEE Advanced.',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      )
    },
    {
      id: 'c4',
      title: 'NEET',
      description: 'Complete preparation for NEET with practice & tests.',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
        </svg>
      )
    },
    {
      id: 'c5',
      title: 'Competitive Exams',
      description: 'Preparation for various government and competitive exams.',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
        </svg>
      )
    }
  ];

  const whyChoosePoints = [
    'Experienced & Qualified Faculty',
    'Personalized Attention',
    'Regular Tests & Performance Analysis',
    'Updated Study Material',
    'Excellent Results Every Year',
    'Conducive Learning Environment'
  ];

  const toppers = [
    {
      id: 't1',
      name: 'Rohan Sharma',
      exam: 'JEE Advanced',
      badge: 'AIR 243',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80'
    },
    {
      id: 't2',
      name: 'Ananya Singh',
      exam: 'NEET',
      badge: 'AIR 523',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
    },
    {
      id: 't3',
      name: 'Kartik Verma',
      exam: 'Class 12 (PCM)',
      badge: '98.6%',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-headline">
                SHAPING SKILLS.<br />
                <span className="text-gold">BUILDING FUTURES.</span>
              </h1>
              <p className="hero-subtitle">
                Quality Education | Expert Faculty | Proven Results
              </p>

              <div className="hero-buttons">
                <Link
                  to="/contact"
                  className="btn btn-gold"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Enquire Now
                </Link>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-navy hero-whatsapp-btn"
                >
                  <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2z" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>

              <div className="hero-features-strip">
                <div className="feature-pill">
                  <div className="pill-icon">🎓</div>
                  <span>Expert Faculty</span>
                </div>
                <div className="feature-pill">
                  <div className="pill-icon">💻</div>
                  <span>Smart Classes</span>
                </div>
                <div className="feature-pill">
                  <div className="pill-icon">📚</div>
                  <span>Study Material</span>
                </div>
                <div className="feature-pill">
                  <div className="pill-icon">📝</div>
                  <span>Regular Tests</span>
                </div>
              </div>
            </div>

            <div className="hero-graphic-col">
              <div className="hero-image-card">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&auto=format&fit=crop&q=80"
                  alt="Excel Academy Student"
                  className="hero-main-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR COURSES SECTION */}
      <section className="courses-section">
        <div className="container">
          <h2 className="section-title">OUR COURSES</h2>
          <div className="grid-5 courses-grid">
            {courses.map((course) => (
              <div key={course.id} className="card-box course-card">
                <div className="course-icon-box">{course.icon}</div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-desc">{course.description}</p>
                
                {/* 2. DYNAMIC ROUTE TO /courses WITH SMOOTH SCROLL */}
                <Link
                  to="/courses"
                  className="course-btn"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SPLIT SECTION: WHY CHOOSE US & TOP RESULTS */}
      <section className="why-and-results-section">
        <div className="container">
          <div className="grid-2 dual-col-layout">
            <div className="why-choose-col">
              <h2 className="sub-section-title">WHY CHOOSE EXCEL ACADEMY?</h2>
              <ul className="why-choose-list">
                {whyChoosePoints.map((point, index) => (
                  <li key={index} className="why-choose-item">
                    <span className="check-badge">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </span>
                    <span className="why-choose-text">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="results-col">
              <h2 className="sub-section-title">OUR TOP RESULTS</h2>
              <div className="toppers-row">
                {toppers.map((topper) => (
                  <div key={topper.id} className="topper-card">
                    <div className="topper-img-wrapper">
                      <img src={topper.image} alt={topper.name} />
                    </div>
                    <div className="rank-badge-tag">
                      <span className="rank-value">{topper.badge}</span>
                    </div>
                    <div className="exam-target-pill">{topper.exam}</div>
                    <h4 className="topper-name">{topper.name}</h4>
                    <span className="topper-year">{topper.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ADMISSIONS CTA BANNER */}
      <section className="admissions-banner">
        <div className="container">
          <div className="admissions-banner-inner">
            <div className="admissions-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
              </svg>
            </div>
            <div className="admissions-text">
              <h3>ADMISSIONS OPEN 2024–25</h3>
              <p>Start your journey towards success with the best coaching and guidance.</p>
            </div>
            <Link
              to="/contact"
              className="btn btn-gold admissions-cta-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FOOTER SECTION */}
      <footer className="footer-section">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col brand-col">
              <div className="footer-logo">
                <svg viewBox="0 0 24 24" fill="currentColor" className="footer-logo-icon">
                  <path d="M12 2L1 7l11 5 9-4.09V17h2V7L12 2zM3.45 10.55L12 14.44l7.55-3.43L12 7.56 3.45 10.55zM12 16.5l-6-2.73v3.73c0 2.21 2.69 4 6 4s6-1.79 6-4v-3.73l-6 2.73z" />
                </svg>
                <div>
                  <h4>EXCEL ACADEMY</h4>
                  <span>Achieve. Excel. Succeed.</span>
                </div>
              </div>
              <p className="footer-about">
                We are committed to providing quality education and guidance to help students achieve their dreams and build a successful future.
              </p>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</Link></li>
                <li><Link to="/about" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>About Us</Link></li>
                <li><Link to="/courses" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Courses</Link></li>
                <li><Link to="/results" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Results</Link></li>
                <li><Link to="/contact" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Contact</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Courses</h4>
              <ul className="footer-links">
                <li><Link to="/courses" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Class 9 – 10</Link></li>
                <li><Link to="/courses" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Class 11 – 12</Link></li>
                <li><Link to="/courses" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>IIT-JEE</Link></li>
                <li><Link to="/courses" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>NEET</Link></li>
                <li><Link to="/courses" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Competitive Exams</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Contact Us</h4>
              <p className="footer-contact-item">📞 +91 98765 43210</p>
              <p className="footer-contact-item">✉️ info@excelacademy.in</p>
              <p className="footer-contact-item">📍 123, Education Street, Your City - 400001</p>

              <div className="footer-socials-group">
                <span className="social-label">Follow Us</span>
                <div className="social-icons-row">
                  <a href="#facebook" className="social-circle-btn">f</a>
                  <a href="#instagram" className="social-circle-btn">ig</a>
                  <a href="#youtube" className="social-circle-btn">yt</a>
                  <a href="#linkedin" className="social-circle-btn">in</a>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <p>© 2024 Excel Academy. All Rights Reserved.</p>
            <div className="footer-policy-links">
              <a href="#privacy">Privacy Policy</a>
              <span>|</span>
              <a href="#terms">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  // Four Pillars Data directly from the design
  const pillars = [
    {
      id: 'mission',
      title: 'Our Mission',
      description: 'To empower students with quality education and strong values.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )
    },
    {
      id: 'vision',
      title: 'Our Vision',
      description: 'To be a leading institute known for excellence in education.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    },
    {
      id: 'values',
      title: 'Our Values',
      description: 'Integrity, dedication and commitment towards students.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      )
    },
    {
      id: 'goal',
      title: 'Our Goal',
      description: 'To create successful professionals and responsible citizens.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )
    }
  ];

  // Faculty Data directly from the design
  const facultyList = [
    {
      id: 'f1',
      name: 'Mr. Anil Kumar',
      subject: 'Physics',
      experience: 'Exp. 12+ Years',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'
    },
    {
      id: 'f2',
      name: 'Ms. Pooja Sharma',
      subject: 'Chemistry',
      experience: 'Exp. 10+ Years',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80'
    },
    {
      id: 'f3',
      name: 'Mr. Rahul Verma',
      subject: 'Mathematics',
      experience: 'Exp. 8+ Years',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'
    },
    {
      id: 'f4',
      name: 'Ms. Neha Singh',
      subject: 'Biology',
      experience: 'Exp. 9+ Years',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="about-page">
      {/* 1. Header Breadcrumb Banner */}
      <section className="about-hero-banner">
        <div className="container">
          <h1 className="about-banner-title">ABOUT US</h1>
          <p className="about-breadcrumb">
            <Link to="/">Home</Link> &gt; <span>About Us</span>
          </p>
        </div>
      </section>

      {/* 2. Welcome Section */}
      <section className="about-welcome-section">
        <div className="container">
          <div className="about-welcome-grid">
            <div className="about-welcome-image-box">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=700&auto=format&fit=crop&q=80"
                alt="Excel Academy Campus"
                className="about-campus-img"
              />
            </div>
            <div className="about-welcome-text-box">
              <h2 className="about-welcome-heading">Welcome to Excel Academy</h2>
              <p className="about-welcome-desc">
                Excel Academy was established with a mission to provide the best quality education and guidance to students preparing for Board Exams, IIT-JEE, NEET and other Competitive Exams.
              </p>
              <p className="about-welcome-desc">
                We believe in providing conceptual clarity, personalized attention and continuous motivation to help students achieve excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Pillars (Mission, Vision, Values, Goal) */}
      <section className="about-pillars-section">
        <div className="container">
          <div className="about-pillars-grid">
            {pillars.map((item) => (
              <div key={item.id} className="about-pillar-card">
                <div className="about-pillar-icon">{item.icon}</div>
                <h3 className="about-pillar-title">{item.title}</h3>
                <p className="about-pillar-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Director's Message */}
      <section className="about-director-section">
        <div className="container">
          <div className="about-director-card">
            <div className="about-director-content">
              <h2 className="about-director-heading">Our Director's Message</h2>
              <p className="about-director-quote">
                "At Excel Academy, we focus on building strong concepts, boosting confidence and shaping the future of every student. Our expert faculty and proven teaching methods ensure the best results year after year."
              </p>
              <span className="about-director-signature">– Director</span>
            </div>
            <div className="about-director-img-wrapper">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=450&auto=format&fit=crop&q=80"
                alt="Academy Director"
                className="about-director-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Faculty Showcase */}
      <section className="about-faculty-section">
        <div className="container">
          <h2 className="about-section-heading">Our Faculty</h2>
          <div className="about-faculty-grid">
            {facultyList.map((faculty) => (
              <div key={faculty.id} className="about-faculty-card">
                <div className="about-faculty-avatar">
                  <img src={faculty.image} alt={faculty.name} />
                </div>
                <h3 className="about-faculty-name">{faculty.name}</h3>
                <p className="about-faculty-subject">{faculty.subject}</p>
                <span className="about-faculty-exp">{faculty.experience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
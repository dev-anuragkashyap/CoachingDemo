import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Courses.css';

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState('All');

  // Course categories matching navigation tabs
  const categories = ['All', 'School (9–10)', 'Senior (11–12)', 'IIT-JEE', 'NEET', 'Competitive Exams'];

  // Courses data mapped directly from your design wireframe (Page 3)
  const coursesList = [
    {
      id: 'course-1',
      category: 'School (9–10)',
      title: 'Class 9 – 10 (Foundation)',
      description: 'Build a strong foundation with conceptual clarity, regular practice and comprehensive study material.',
      features: ['All Subjects Covered', 'Regular Weekly Tests', 'Doubt Clearing Sessions', 'Foundation for Olympiads'],
      duration: '1 Year',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      )
    },
    {
      id: 'course-2',
      category: 'Senior (11–12)',
      title: 'Class 11 – 12 (Board)',
      description: 'Complete preparation for Board Exams with focus on core concepts, numericals and important questions.',
      features: ['PCM / PCB / Commerce', 'Board + Competitive Preparation', 'Sample Paper Drill', 'Individual Mentorship'],
      duration: '2 Years',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    },
    {
      id: 'course-3',
      category: 'IIT-JEE',
      title: 'IIT-JEE Preparation',
      description: 'Advanced preparation for JEE Main & JEE Advanced with expert guidance and problem-solving techniques.',
      features: ['Expert Engineering Faculty', 'DPP & Mock Tests', 'Performance Analysis', 'Previous 15 Years PYQ Solved'],
      duration: '2 Years',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M22 12A10 10 0 0 0 12 2v10z" />
        </svg>
      )
    },
    {
      id: 'course-4',
      category: 'NEET',
      title: 'NEET Preparation',
      description: 'Comprehensive preparation for NEET with focus on NCERT, tests and doubt clearing sessions.',
      features: ['Expert Medical Faculty', 'Regular Test Series', 'NCERT Based In-depth Study', 'Speed & Accuracy Training'],
      duration: '2 Years',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
          <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
          <circle cx="20" cy="10" r="2" />
        </svg>
      )
    },
    {
      id: 'course-5',
      category: 'Competitive Exams',
      title: 'Competitive Exams',
      description: 'Preparation for various government exams with the best study material and test series.',
      features: ['SSC, Bank, Railway & State PSC', 'Comprehensive Study Material', 'Speed Math & Reasoning Tricks', 'Full-Length Mock Tests'],
      duration: 'As per Exam',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      )
    }
  ];

  // Filter courses based on active pill tab
  const filteredCourses =
    activeFilter === 'All'
      ? coursesList
      : coursesList.filter((course) => course.category === activeFilter);

  return (
    <div className="courses-page">
      {/* 1. Header Breadcrumb Banner */}
      <section className="courses-hero-banner">
        <div className="container">
          <h1 className="courses-banner-title">OUR COURSES</h1>
          <p className="courses-breadcrumb">
            <Link to="/">Home</Link> &gt; <span>Courses</span>
          </p>
        </div>
      </section>

      {/* 2. Main Course Directory Section */}
      <section className="courses-directory-section">
        <div className="container">
          {/* Filter Tabs */}
          <div className="courses-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`courses-tab-pill ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Course List Layout */}
          <div className="courses-list-stack">
            {filteredCourses.map((course) => (
              <div key={course.id} className="course-list-row-card">
                {/* Left: Icon */}
                <div className="course-row-icon-box">
                  {course.icon}
                </div>

                {/* Center: Details */}
                <div className="course-row-content">
                  <h3 className="course-row-title">{course.title}</h3>
                  <p className="course-row-desc">{course.description}</p>
                  <ul className="course-row-bullets">
                    {course.features.map((feat, idx) => (
                      <li key={idx}>• {feat}</li>
                    ))}
                  </ul>
                </div>

                {/* Right: Duration & CTA Action */}
                <div className="course-row-action-box">
                  <div className="duration-meta">
                    <span className="duration-label">Duration</span>
                    <span className="duration-val">{course.duration}</span>
                  </div>
                  <Link to="/contact" className="btn btn-navy course-join-btn">
                    Join Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
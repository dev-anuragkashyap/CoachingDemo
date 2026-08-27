import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    emailAddress: '',
    courseInterest: '',
    yourMessage: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const courseOptions = [
    'Class 9 – 10 (Foundation)',
    'Class 11 – 12 (Board Prep)',
    'IIT-JEE (Main & Advanced)',
    'NEET Medical Entrance',
    'Competitive Exams'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.fullName && formData.phoneNumber) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({
          fullName: '',
          phoneNumber: '',
          emailAddress: '',
          courseInterest: '',
          yourMessage: ''
        });
      }, 4000);
    }
  };

  return (
    <div className="contact-page">
      {/* 1. HERO BREADCRUMB BANNER */}
      <section className="contact-hero-banner">
        <div className="container">
          <h1 className="contact-banner-title">CONTACT / ADMISSION</h1>
          <p className="contact-breadcrumb">
            <Link to="/">Home</Link> &gt; <span>Contact Us</span>
          </p>
        </div>
      </section>

      {/* 2. MAIN SPLIT CONTACT SECTION */}
      <section className="contact-main-section">
        <div className="container">
          <div className="contact-grid-wrapper">
            {/* Left Column: Admission Enquiry Form */}
            <div className="contact-form-container">
              <div className="form-header-group">
                <h2 className="form-main-heading">Get in Touch</h2>
                <p className="form-sub-heading">
                  Have any query? Fill out the form and our admissions team will get back to you soon.
                </p>
              </div>

              {formSubmitted ? (
                <div className="form-success-banner">
                  <div className="success-icon-badge">✓</div>
                  <h4>Thank You, {formData.fullName || 'Student'}!</h4>
                  <p>Your enquiry has been received. Our counselor will contact you within 24 hours.</p>
                </div>
              ) : (
                <form className="admission-enquiry-form" onSubmit={handleFormSubmit}>
                  <div className="input-field-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="e.g. Saurabh Sharma"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="input-field-group">
                    <label htmlFor="phoneNumber">Phone Number</label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="input-field-group">
                    <label htmlFor="emailAddress">Email Address</label>
                    <input
                      type="email"
                      id="emailAddress"
                      name="emailAddress"
                      placeholder="e.g. student@gmail.com"
                      value={formData.emailAddress}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="input-field-group">
                    <label htmlFor="courseInterest">Course Interested In</label>
                    <select
                      id="courseInterest"
                      name="courseInterest"
                      value={formData.courseInterest}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="" disabled>
                        Select a Course
                      </option>
                      {courseOptions.map((course, idx) => (
                        <option key={idx} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="input-field-group">
                    <label htmlFor="yourMessage">Your Message / Query</label>
                    <textarea
                      id="yourMessage"
                      name="yourMessage"
                      rows="4"
                      placeholder="Ask about batch timings, fee structures, or syllabus details..."
                      value={formData.yourMessage}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-navy submit-enquiry-btn">
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Contact Information Cards & Map */}
            <div className="contact-details-container">
              <h2 className="details-main-heading">Contact Information</h2>

              <div className="contact-info-cards-stack">
                {/* Phone */}
                <div className="info-card-item">
                  <div className="info-icon-badge">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01l-2.21 2.2z" />
                    </svg>
                  </div>
                  <div className="info-text-group">
                    <span className="info-label">Phone Support</span>
                    <p className="info-val">+91 98765 43210</p>
                    <p className="info-val">+91 98765 43211</p>
                  </div>
                </div>

                {/* Email */}
                <div className="info-card-item">
                  <div className="info-icon-badge">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                  <div className="info-text-group">
                    <span className="info-label">Email Address</span>
                    <p className="info-val">info@excelacademy.in</p>
                    <p className="info-val">admissions@excelacademy.in</p>
                  </div>
                </div>

                {/* Address */}
                <div className="info-card-item">
                  <div className="info-icon-badge">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <div className="info-text-group">
                    <span className="info-label">Campus Address</span>
                    <p className="info-val">123, Education Street, Central Zone, Your City - 400001</p>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="info-card-item">
                  <div className="info-icon-badge">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                  </div>
                  <div className="info-text-group">
                    <span className="info-label">Office & Counseling Hours</span>
                    <p className="info-val">Monday – Saturday: 9:00 AM – 6:00 PM</p>
                    <p className="info-val">Sunday: Closed (Available on WhatsApp)</p>
                  </div>
                </div>
              </div>

              {/* Find Us Interactive Map Frame */}
              <div className="map-embed-wrapper">
                <span className="map-title-label">Find Us On Google Maps</span>
                <div className="map-frame">
                  <iframe
                    title="Excel Academy Campus Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114000!2d80.9!3d26.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDUxJzAwLjAiTiA4MMKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                    width="100%"
                    height="170"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUICK CONNECT DUAL ACTION BAR */}
      <section className="quick-reach-bar">
        <div className="container">
          <div className="reach-bar-grid">
            {/* WhatsApp Direct Action */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="reach-card reach-whatsapp"
            >
              <div className="reach-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2z" />
                </svg>
              </div>
              <div className="reach-text">
                <h3>Enquire on WhatsApp</h3>
                <p>Chat with us on WhatsApp for quick assistance and syllabus PDFs.</p>
              </div>
            </a>

            {/* Direct Call Action */}
            <a href="tel:+919876543210" className="reach-card reach-call">
              <div className="reach-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.053 15.053 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 3.99c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-.99-1.11z" />
                </svg>
              </div>
              <div className="reach-text">
                <h3>Call Us Now</h3>
                <p>Speak directly with our academic counselors for admission advice.</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
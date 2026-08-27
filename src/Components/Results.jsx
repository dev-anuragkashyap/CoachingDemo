import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Results.css';

export default function Results() {
  const [activeGalleryTab, setActiveGalleryTab] = useState('All');

  // Top Achievers Data mapped from Design Wireframe (Page 4)
  const toppers = [
    {
      id: 't1',
      name: 'Arjun Adveced',
      exam: 'JEE Advanced',
      badge: 'AIR 132',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 't2',
      name: 'Rahul Mehed',
      exam: 'JEE Main',
      badge: 'AIR 256',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 't3',
      name: 'Priya Patel',
      exam: 'NEET UG',
      badge: 'AIR 45',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 't4',
      name: 'Siddharth Jain',
      exam: 'Class 12 (PCM)',
      badge: '98.2%',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 't5',
      name: 'Megha Yadav',
      exam: 'Class 10 (CBSE)',
      badge: '97.6%',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80'
    }
  ];

  // Gallery Filter Tabs
  const galleryTabs = ['All', 'Classroom', 'Events', 'Achievements', 'Students'];

  // Gallery Items with Indian student context
  const galleryItems = [
    {
      id: 'g1',
      category: 'Classroom',
      title: 'Interactive Physics Lecture',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'g2',
      category: 'Events',
      title: 'Annual Felicitation Ceremony',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'g3',
      category: 'Achievements',
      title: 'NEET Rankers Award Meet',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'g4',
      category: 'Students',
      title: 'Group Study & Discussion Lab',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'g5',
      category: 'Classroom',
      title: 'Chemistry Lab Practical Sessions',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'g6',
      category: 'Events',
      title: 'Parent-Teacher Orientation',
      image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'g7',
      category: 'Achievements',
      title: 'Board Exam Toppers Trophy Handover',
      image: 'https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'g8',
      category: 'Students',
      title: 'Mentorship & Doubt Clearing Session',
      image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&auto=format&fit=crop&q=80'
    }
  ];

  // Filter logic for Gallery
  const filteredGallery =
    activeGalleryTab === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeGalleryTab);

  return (
    <div className="results-page">
      {/* 1. HERO BREADCRUMB BANNER */}
      <section className="results-hero-banner">
        <div className="container">
          <h1 className="results-banner-title">RESULTS &amp; GALLERY</h1>
          <p className="results-breadcrumb">
            <Link to="/">Home</Link> &gt; <span>Results</span>
          </p>
        </div>
      </section>

      {/* 2. TOPPERS SHOWCASE SECTION */}
      <section className="toppers-section">
        <div className="container">
          <h2 className="section-title">OUR TOPPERS</h2>
          <div className="toppers-grid">
            {toppers.map((topper) => (
              <div key={topper.id} className="topper-result-card">
                <div className="topper-avatar-box">
                  <img src={topper.image} alt={topper.name} />
                </div>
                <div className="topper-rank-tag">
                  <span className="rank-text">{topper.badge}</span>
                </div>
                <div className="topper-exam-pill">{topper.exam}</div>
                <h3 className="topper-full-name">{topper.name}</h3>
                <span className="topper-session-year">Class of {topper.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GALLERY SHOWCASE SECTION */}
      <section className="gallery-section">
        <div className="container">
          <h2 className="section-title">GALLERY</h2>

          {/* Gallery Category Filter Tabs */}
          <div className="gallery-tabs-bar">
            {galleryTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`gallery-tab-btn ${activeGalleryTab === tab ? 'active' : ''}`}
                onClick={() => setActiveGalleryTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Filtered Gallery Photo Grid */}
          <div className="gallery-photo-grid">
            {filteredGallery.map((item) => (
              <div key={item.id} className="gallery-card-item">
                <div className="gallery-image-wrapper">
                  <img src={item.image} alt={item.title} />
                  <div className="gallery-overlay">
                    <span className="gallery-category-badge">{item.category}</span>
                    <h4 className="gallery-image-title">{item.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
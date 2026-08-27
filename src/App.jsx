import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Component imports from Components folder matching academy pages
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Courses from './Components/Courses';
import Results from './Components/Results';
import Contact from './Components/Contact';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="page-container">
        {/* Background visual layers */}
        <div className="bg-grid-overlay" />
        <div className="glow-circle-1" />
        <div className="glow-circle-2" />

        {/* Global Navigation Header */}
        <Navbar />

        {/* Dynamic Route Switcher */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/results" element={<Results />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
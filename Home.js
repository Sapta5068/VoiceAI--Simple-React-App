import React from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">✨</span>
          VoiceAI
        </div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="home-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">VoiceAI</span> Assistant
          </h1>
          <p className="hero-subtitle">
            Your personal speech-powered smart assistant. Experience the future of voice interaction with advanced AI technology.
          </p>
          
          <button onClick={() => navigate('/assistant')} className="start-btn">
            <span className="btn-content">
              🎤 Start Voice Assistant ✨
            </span>
          </button>
        </div>

        {/* Services Section */}
        <div id="services" className="section services-section">
          <h2>Our Services</h2>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon blue">🎤</div>
              <h3>Voice Recognition</h3>
              <p>Advanced speech-to-text with high accuracy and natural language processing</p>
            </div>

            <div className="service-card">
              <div className="service-icon purple">🔊</div>
              <h3>Text-to-Speech Responses</h3>
              <p>Natural-sounding voice responses with multiple language support</p>
            </div>

            <div className="service-card">
              <div className="service-icon pink">⚡</div>
              <h3>Fast & Lightweight</h3>
              <p>Lightning-fast processing with minimal latency for seamless conversations</p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div id="contact" className="section contact-section">
          <h2>Contact Us</h2>
          <p className="contact-info">
            💬 Email: <a href="mailto:support@voiceai.com">support@voiceai.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
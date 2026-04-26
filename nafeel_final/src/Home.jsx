import React from 'react'
import './Home.css'

const Home = ({ onGetStarted }) => {
  return (
    <div className="home-page">

      {/* HERO */}
      <section id="home" className="home-section">
        <div className="quote-container">
          <h1 className="quote-text">
            "Save Money, Save Time, Earn Points—All with Famouser!"
          </h1>
          <button className="btn-get-started" onClick={onGetStarted}>
            Get Started
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="info-section">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon">📱</div>
            <h3>1. Order Ahead</h3>
            <p>Browse local favorites and place your order in seconds.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">⚡</div>
            <h3>2. Skip the Line</h3>
            <p>Your food is ready when you arrive. No waiting, just eating.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">🎁</div>
            <h3>3. Earn Rewards</h3>
            <p>Collect points on every pickup and redeem for free meals.</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Famouser?</h2>
        <div className="cards-container">
          <div className="feature-card card-blue">
            <h3>Exclusive Deals</h3>
            <p>Unlock discounts you won't find on other delivery apps.</p>
          </div>
          <div className="feature-card card-purple">
            <h3>Curated Menu</h3>
            <p>We partner with top-rated restaurants for the best quality.</p>
          </div>
          <div className="feature-card card-orange">
            <h3>Support Local</h3>
            <p>Empower your community by ordering directly from local chefs.</p>
          </div>
        </div>
      </section>

      {/* ✅ FOOTER */}
      <footer className="footer">
        <div className="footer-container">

          {/* LEFT */}
          <div className="footer-section">
            <h2>FAMOUSER</h2>
            <p>
              Your favorite place to explore stores, order products,
              and earn rewards effortlessly.
            </p>
          </div>

          {/* CENTER */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>Explore</li>
              <li>Orders</li>
              <li>Rewards</li>
            </ul>
          </div>

          {/* RIGHT */}
          <div className="footer-section">
            <h3>Contact</h3>
            <p>📧 support@famouser.com</p>
            <p>📍 Chennai, India</p>

            <div className="socials">
              <span>🌐</span>
              <span>📘</span>
              <span>📸</span>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} FAMOUSER. All rights reserved.
        </div>
      </footer>

    </div>
  )
}

export default Home

"use client";

import { useState } from "react";

const services = [
  { icon: "❄", title: "Air Conditioning", text: "Professional AC installation, repair and maintenance for dependable cooling." },
  { icon: "🔥", title: "Heating Systems", text: "Reliable heating solutions to keep your space comfortable in colder months." },
  { icon: "🛠", title: "HVAC Maintenance", text: "Routine inspections and servicing to help your equipment run efficiently." },
  { icon: "🌬", title: "Indoor Air Quality", text: "Air filtration and ventilation solutions for a fresher indoor environment." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <div className="topbar">
        <span>Professional Heating & Cooling Solutions</span>
        <span>Comfort • Quality • Reliability</span>
      </div>

      <header className="header">
        <a className="logo" href="#">AIR<span>PRO</span><small>HVAC SERVICES</small></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
          <a className="nav-button" href="#contact" onClick={() => setMenuOpen(false)}>Get a Quote</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2000&q=85"
          alt="Professional HVAC technician at work"
        />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="eyebrow">COMFORT YOU CAN COUNT ON</span>
          <h1>Perfect Comfort.<br /><span>Professional Care.</span></h1>
          <p>Reliable heating and cooling solutions for your home and business.</p>
          <div className="hero-actions">
            <a className="gold-button" href="#contact">REQUEST A QUOTE <span>→</span></a>
            <a className="text-button" href="#services">Explore Services</a>
          </div>
        </div>
        <div className="hero-caption">ENGINEERED FOR COMFORT</div>
      </section>

      <section className="trust-strip">
        <div><strong>01</strong><span>Professional Service</span></div>
        <div><strong>02</strong><span>Quality Workmanship</span></div>
        <div><strong>03</strong><span>Customer Focused</span></div>
        <div><strong>04</strong><span>Comfort Solutions</span></div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <span className="eyebrow dark">WHAT WE DO</span>
          <h2>Complete Climate<br /><em>Control Solutions</em></h2>
          <p>Thoughtful heating, cooling and air quality services designed around your comfort.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <span className="service-number">0{index + 1}</span>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact">LEARN MORE →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=85"
            alt="Technical professional working on equipment"
          />
          <div className="image-label">COMMITTED TO QUALITY</div>
        </div>
        <div className="about-copy">
          <span className="eyebrow dark">ABOUT AIRPRO</span>
          <h2>Comfort Is More<br /><em>Than a Temperature.</em></h2>
          <p>Comfort means feeling at ease in the spaces where life happens. AIRPRO represents a commitment to dependable heating, cooling and indoor comfort solutions.</p>
          <p>From everyday maintenance to system installation, our goal is to make comfort simple, reliable and convenient.</p>
          <a className="dark-button" href="#contact">GET IN TOUCH →</a>
        </div>
      </section>

      <section className="benefits-section">
        <div className="section-heading">
          <span className="eyebrow">THE AIRPRO DIFFERENCE</span>
          <h2>Service Built Around You</h2>
        </div>
        <div className="benefit-grid">
          <div><span>✦</span><h3>Attention to Detail</h3><p>Careful work with a focus on quality.</p></div>
          <div><span>◈</span><h3>Dependable Solutions</h3><p>Practical options for your comfort needs.</p></div>
          <div><span>◎</span><h3>Clear Communication</h3><p>A straightforward and customer-focused approach.</p></div>
        </div>
      </section>

      <section className="reviews-section" id="reviews">
        <div className="section-heading">
          <span className="eyebrow dark">CUSTOMER EXPERIENCE</span>
          <h2>A Better Comfort Experience</h2>
          <p>Our service philosophy is built on care, communication and quality.</p>
        </div>
        <div className="review-grid">
          <blockquote>“Professional service and a clear approach from start to finish.”<strong>— Sample customer review</strong></blockquote>
          <blockquote>“A smooth experience with attention to the details that matter.”<strong>— Sample customer review</strong></blockquote>
          <blockquote>“A helpful team focused on comfort and customer care.”<strong>— Sample customer review</strong></blockquote>
        </div>
        <p className="demo-note">Portfolio demo: sample review text, not verified customer testimonials.</p>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <span className="eyebrow">LET'S TALK COMFORT</span>
          <h2>Ready for a More<br /><em>Comfortable Space?</em></h2>
          <p>Tell us what you need. Get in touch to discuss your heating and cooling requirements.</p>
          <div className="contact-detail"><span>✉</span><div><small>EMAIL</small><strong>hello@airpro.example</strong></div></div>
          <div className="contact-detail"><span>☎</span><div><small>PHONE</small><strong>+1 (000) 000-0000</strong></div></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Request a Consultation</h3>
          <p>Share a few details and we'll be ready to discuss your project.</p>
          <label>Your Name<input required type="text" placeholder="Enter your name" /></label>
          <label>Email Address<input required type="email" placeholder="Enter your email" /></label>
          <label>Service Needed
            <select defaultValue="">
              <option value="" disabled>Select a service</option>
              <option>Air Conditioning</option>
              <option>Heating Systems</option>
              <option>HVAC Maintenance</option>
              <option>Indoor Air Quality</option>
              <option>Other</option>
            </select>
          </label>
          <label>Message<textarea rows="4" placeholder="Tell us about your requirements" /></label>
          <button className="gold-button form-button" type="submit">SUBMIT REQUEST →</button>
          {submitted && <p className="form-notice">Demo form submitted. Connect a form service or backend to receive enquiries.</p>}
        </form>
      </section>

      <footer className="footer">
        <a className="logo footer-logo" href="#">AIR<span>PRO</span><small>HVAC SERVICES</small></a>
        <p>Comfort-focused heating and cooling solutions for modern spaces.</p>
        <div className="footer-links"><a href="#home">Home</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <div className="footer-bottom">© {new Date().getFullYear()} AIRPRO HVAC. Portfolio demonstration website.</div>
      </footer>
    </main>
  );
            }

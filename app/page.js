"use client";

import { useState } from "react";

const services = [
  {
    title: "AC Installation",
    desc: "Professional air conditioning installation for homes and businesses.",
    icon: "❄",
  },
  {
    title: "AC Repair",
    desc: "Reliable cooling system diagnostics and repair services.",
    icon: "🔧",
  },
  {
    title: "Heating Services",
    desc: "Heating system installation, maintenance and repair.",
    icon: "♨",
  },
  {
    title: "HVAC Maintenance",
    desc: "Routine maintenance to help keep your HVAC system running efficiently.",
    icon: "⚙",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "AC Installation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setForm({
      name: "",
      phone: "",
      email: "",
      service: "AC Installation",
      message: "",
    });
  }

  return (
    <>
      <div className="topbar">
        <span>PROFESSIONAL HEATING & COOLING SERVICES</span>
        <span>Call us: (555) 123-4567</span>
      </div>

      <header className="header">
        <a href="#home" className="logo">
          AIR<span>PRO</span>
          <small>HEATING & COOLING</small>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav active" : "nav"}>
          {["Home", "Services", "About", "Reviews", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            )
          )}
          <a href="#quote" className="nav-cta">GET A FREE QUOTE</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <video autoPlay muted loop playsInline preload="metadata">
            <source
              src="https://videos.pexels.com/video-files/5699471/5699471-hd_1920_1080_25fps.mp4"
              type="video/mp4"
            />
          </video>

          <div className="hero-overlay" />

          <div className="hero-content">
            <span className="eyebrow">
              COMFORT YOU CAN COUNT ON
            </span>
            <h1>
              Perfect Comfort.
              <br />
              <span>Professional Care.</span>
            </h1>
            <p>
              Reliable heating and cooling solutions for your
              home and business.
            </p>
            <div className="hero-buttons">
              <a href="#quote" className="gold-button">
                REQUEST A FREE QUOTE →
              </a>
              <a href="#services" className="outline-button">
                EXPLORE SERVICES
              </a>
            </div>
            <div className="hero-note">
              RESIDENTIAL • COMMERCIAL • HVAC SERVICES
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div><strong>01</strong><span>Professional Service</span></div>
          <div><strong>02</strong><span>Customer Focused</span></div>
          <div><strong>03</strong><span>Quality Workmanship</span></div>
          <div><strong>04</strong><span>Comfort Solutions</span></div>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <span>WHAT WE DO</span>
            <h2>Complete HVAC Solutions</h2>
            <p>
              Heating and cooling services designed around your comfort.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="#quote">REQUEST SERVICE ↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1631545806609-1a6e7a7f5b0a?auto=format&fit=crop&w=1200&q=85"
              alt="Professional HVAC equipment"
              loading="lazy"
            />
            <div className="image-label">
              <strong>AIRPRO</strong>
              <span>COMFORT STARTS HERE</span>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">ABOUT AIRPRO</span>
            <h2>Your Comfort Is Our Priority.</h2>
            <p>
              Every home and business deserves a comfortable
              environment. Our goal is to make heating and
              cooling service simple, dependable and convenient.
            </p>
            <p>
              From system installation to routine maintenance,
              AIRPRO is designed to deliver solutions that put
              customer comfort first.
            </p>
            <a href="#quote" className="gold-button">
              TALK TO OUR TEAM →
            </a>
          </div>
        </section>

        <section className="why-section">
          <div className="section-heading">
            <span>THE AIRPRO DIFFERENCE</span>
            <h2>Service Built Around You</h2>
          </div>
          <div className="why-grid">
            <div><b>01</b><h3>Clear Communication</h3><p>Understand your options before making a decision.</p></div>
            <div><b>02</b><h3>Professional Approach</h3><p>Respectful service and attention to your property.</p></div>
            <div><b>03</b><h3>Convenient Scheduling</h3><p>Request a service appointment at a time that works for you.</p></div>
          </div>
        </section>

        <section className="service-area" id="service-areas">
          <span className="eyebrow">WHERE WE WORK</span>
          <h2>Local Comfort. Professional Service.</h2>
          <p>
            Serving residential and commercial customers
            across our local service area.
          </p>
          <a href="#quote" className="gold-button">
            CHECK SERVICE AVAILABILITY →
          </a>
        </section>

        <section className="section reviews" id="reviews">
          <div className="section-heading">
            <span>CLIENT EXPERIENCE</span>
            <h2>What Customers Value</h2>
          </div>
          <div className="review-grid">
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>“Professional communication and a smooth service experience.”</p>
              <strong>— Sample Customer</strong>
            </div>
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>“The team explained the available options clearly.”</p>
              <strong>— Sample Customer</strong>
            </div>
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>“A convenient way to request heating and cooling service.”</p>
              <strong>— Sample Customer</strong>
            </div>
          </div>
          <p className="demo-note">
            Demonstration testimonials. Replace with verified customer reviews.
          </p>
        </section>

        <section className="quote-section" id="quote">
          <div className="quote-info">
            <span className="eyebrow">LET'S GET STARTED</span>
            <h2>Request Your Free Quote.</h2>
            <p>
              Tell us what you need. Our team can follow up
              to discuss your heating and cooling requirements.
            </p>
            <div className="quote-contact">
              <p>☎ &nbsp; (555) 123-4567</p>
              <p>✉ &nbsp; hello@airproexample.com</p>
            </div>
          </div>

          <form className="quote-form" onSubmit={handleSubmit}>
            <h3>Tell Us About Your Project</h3>

            <label>
              Full Name
              <input
                required
                value={form.name}
                placeholder="Your name"
                onChange={(e) => setForm({...form, name: e.target.value})}
              />
            </label>

            <label>
              Phone Number
              <input
                required
                type="tel"
                value={form.phone}
                placeholder="Your phone number"
                onChange={(e) => setForm({...form, phone: e.target.value})}
              />
            </label>

            <label>
              Email Address
              <input
                required
                type="email"
                value={form.email}
                placeholder="Your email"
                onChange={(e) => setForm({...form, email: e.target.value})}
              />
            </label>

            <label>
              Service Needed
              <select
                value={form.service}
                onChange={(e) => setForm({...form, service: e.target.value})}
              >
                {services.map((s) => (
                  <option key={s.title}>{s.title}</option>
                ))}
                <option>Other HVAC Service</option>
              </select>
            </label>

            <label>
              Project Details
              <textarea
                rows="4"
                value={form.message}
                placeholder="Tell us how we can help..."
                onChange={(e) => setForm({...form, message: e.target.value})}
              />
            </label>

            <button className="gold-button" type="submit">
              SUBMIT QUOTE REQUEST →
            </button>

            {submitted && (
              <p className="demo-message">
                Demo form submitted. Database connection will be
                configured in the next step.
              </p>
            )}
          </form>
        </section>

        <section className="final-cta">
          <span>YOUR COMFORT MATTERS</span>
          <h2>Let's Make Your Space Comfortable.</h2>
          <a href="#quote" className="gold-button">
            GET STARTED TODAY →
          </a>
        </section>
      </main>

      <footer id="contact">
        <a href="#home" className="footer-logo">AIRPRO</a>
        <p>Professional Heating & Cooling Solutions</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#quote">Get a Quote</a>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} AIRPRO HVAC. Demo website.
          All rights reserved.
        </p>
      </footer>
    </>
  );
                }

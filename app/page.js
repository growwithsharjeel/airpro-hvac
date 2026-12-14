"use client";

import { useState } from "react";

const services = [
  {
    icon: "❄",
    title: "AC Installation",
    description:
      "Professional air conditioning installation designed for comfort, efficiency, and dependable performance.",
  },
  {
    icon: "🔧",
    title: "AC Repair",
    description:
      "Troubleshooting and repair services to help restore your cooling system when you need it.",
  },
  {
    icon: "♨",
    title: "Heating Services",
    description:
      "Heating system installation, maintenance, and repair for a comfortable indoor environment.",
  },
  {
    icon: "⚙",
    title: "HVAC Maintenance",
    description:
      "Routine system inspections and maintenance to support reliable year-round operation.",
  },
];

const benefits = [
  {
    title: "Professional Service",
    description:
      "A customer-focused approach with attention to detail at every stage of the job.",
  },
  {
    title: "Clear Communication",
    description:
      "Straightforward updates and clear explanations before work begins.",
  },
  {
    title: "Comfort First",
    description:
      "Solutions focused on indoor comfort and dependable system performance.",
  },
];

const reviews = [
  {
    quote:
      "The team was professional, explained the process clearly, and made the experience simple.",
    name: "Sample Customer",
  },
  {
    quote:
      "Communication was clear and the service experience was smooth from start to finish.",
    name: "Sample Customer",
  },
  {
    quote:
      "A clean, professional experience. I appreciated the attention to detail.",
    name: "Sample Customer",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <div className="topbar">
        <span>HVAC INSTALLATION</span>
        <span className="topbar-divider">•</span>
        <span>REPAIR</span>
        <span className="topbar-divider">•</span>
        <span>MAINTENANCE</span>
      </div>

      <header className="header">
        <a href="#home" className="logo" onClick={closeMenu}>
          AIRPRO
          <span>HEATING & COOLING</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#reviews" onClick={closeMenu}>Reviews</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Get a Quote
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="https://images.unsplash.com/photo-1631545806609-4b7c6b8e4b1b?auto=format&fit=crop&w=1600&q=85"
          >
            <source
              src="https://videos.pexels.com/video-files/5699471/5699471-hd_1920_1080_25fps.mp4"
              type="video/mp4"
            />
          </video>

          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="eyebrow">COMFORT STARTS HERE</div>

            <h1>
              Your Comfort.
              <br />
              Our Priority.
            </h1>

            <p>
              Professional heating and cooling solutions designed to keep
              your home comfortable throughout every season.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="gold-button">
                Request a Quote
              </a>
              <a href="#services" className="outline-button">
                Explore Services
              </a>
            </div>

            <div className="hero-note">
              RELIABLE SERVICE · PROFESSIONAL CARE
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div>✓ Professional Service</div>
          <div>✓ Clear Communication</div>
          <div>✓ Comfort Focused</div>
          <div>✓ HVAC Solutions</div>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <div className="eyebrow">WHAT WE DO</div>
            <h2>Complete HVAC Solutions</h2>
            <p>
              From installation to ongoing maintenance, explore our heating
              and cooling services.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="text-link">
                  Request Service →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="about-image-wrap">
            <img
              className="about-image"
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1100&q=85"
              alt="HVAC technician working on an air conditioning system"
            />
            <div className="image-caption">COMFORT YOU CAN COUNT ON</div>
          </div>

          <div className="about-content">
            <div className="eyebrow">ABOUT AIRPRO</div>
            <h2>Comfort Is More Than a Temperature.</h2>
            <p>
              Your indoor environment matters. AIRPRO is a website concept
              for a heating and cooling service company focused on practical
              HVAC solutions and a professional customer experience.
            </p>
            <p>
              From cooling and heating to routine maintenance, our goal is
              to make finding the right service straightforward.
            </p>
            <a href="#contact" className="gold-button">
              Talk to Our Team
            </a>
          </div>
        </section>

        <section className="section why-section">
          <div className="section-heading">
            <div className="eyebrow">THE AIRPRO APPROACH</div>
            <h2>A Better Service Experience</h2>
            <p>
              A thoughtful approach to comfort, communication, and care.
            </p>
          </div>

          <div className="why-grid">
            {benefits.map((benefit, index) => (
              <article className="why-card" key={benefit.title}>
                <div className="why-number">0{index + 1}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="service-area">
          <div className="eyebrow">LOCAL HVAC SUPPORT</div>
          <h2>Comfort Begins at Home.</h2>
          <p>
            Contact our team to discuss HVAC service availability in your area.
          </p>
          <a href="#contact" className="gold-button">
            Check Service Availability
          </a>
        </section>

        <section className="section reviews" id="reviews">
          <div className="section-heading">
            <div className="eyebrow">CUSTOMER EXPERIENCE</div>
            <h2>What Customers Say</h2>
            <p>
              Example testimonial content shown for this portfolio demo.
            </p>
          </div>

          <div className="review-grid">
            {reviews.map((review, index) => (
              <article className="review-card" key={index}>
                <div className="stars">★★★★★</div>
                <p>“{review.quote}”</p>
                <h4>{review.name}</h4>
              </article>
            ))}
          </div>

          <p className="demo-note">
            Portfolio demonstration: testimonials are illustrative, not verified customer reviews.
          </p>
        </section>

        <section className="quote-section" id="contact">
          <div className="quote-info">
            <div className="eyebrow">LET'S TALK COMFORT</div>
            <h2>Request Your HVAC Quote.</h2>
            <p>
              Have a heating or cooling question? Send us your details and
              tell us what service you are looking for.
            </p>

            <div className="quote-contact">
              <div>☎ (555) 123-4567</div>
              <div>✉ hello@airproexample.com</div>
              <div>⌖ Service area confirmation required</div>
            </div>

            <p className="demo-note">
              Demo contact details — replace with the real business details
              before using this website for a client.
            </p>
          </div>

          <form className="quote-form" onSubmit={handleSubmit}>
            <h3>Get in Touch</h3>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
            />

            <select name="service" defaultValue="" required>
              <option value="" disabled>
                Select a Service
              </option>
              <option>AC Installation</option>
              <option>AC Repair</option>
              <option>Heating Services</option>
              <option>HVAC Maintenance</option>
              <option>Other</option>
            </select>

            <textarea
              name="message"
              placeholder="Tell us how we can help..."
              required
            />

            <button type="submit" className="gold-button">
              Send Request
            </button>

            {submitted && (
              <p className="demo-message">
                This is a demo form. Connect a backend to receive real enquiries.
              </p>
            )}
          </form>
        </section>

        <section className="final-cta">
          <div className="eyebrow">YOUR COMFORT MATTERS</div>
          <h2>Let's Make Your Space More Comfortable.</h2>
          <p>
            Explore HVAC solutions for your home or business.
          </p>
          <a href="#contact" className="gold-button">
            Request a Quote
          </a>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div>
            <a href="#home" className="footer-logo">AIRPRO</a>
            <p>
              Heating and cooling website concept built to demonstrate a
              modern, professional HVAC business website.
            </p>
          </div>

          <div>
            <h4>QUICK LINKS</h4>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h4>OUR SERVICES</h4>
            <div className="footer-links">
              <a href="#services">AC Installation</a>
              <a href="#services">AC Repair</a>
              <a href="#services">Heating</a>
              <a href="#services">Maintenance</a>
            </div>
          </div>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} AIRPRO HVAC · PORTFOLIO DEMO
        </div>
      </footer>
    </>
  );
                }

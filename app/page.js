
"use client";

import { useState } from "react";

const services = [
  { icon: "❄", title: "AC Installation", text: "Professional air conditioning installation for lasting indoor comfort." },
  { icon: "⚙", title: "AC Repair", text: "Reliable troubleshooting and repair for your cooling system." },
  { icon: "♨", title: "Heating Services", text: "Heating solutions to keep your home comfortable in every season." },
  { icon: "✦", title: "HVAC Maintenance", text: "Routine care to help your heating and cooling system perform smoothly." }
];

const benefits = [
  { icon: "01", title: "Professional Care", text: "Attention to detail at every stage of service." },
  { icon: "02", title: "Clear Communication", text: "Straightforward updates and helpful guidance." },
  { icon: "03", title: "Comfort Focused", text: "Solutions designed around your indoor comfort." }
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
    <main>
      <div className="topbar">
        PREMIUM HEATING <span>✦</span> COOLING <span>✦</span> HVAC CARE
      </div>

      <header className="header">
        <a href="#home" className="logo" onClick={closeMenu}>
          AIRPRO
          <small>HEATING &amp; COOLING</small>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>GET A QUOTE</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1631545806609-4b7c6b8e4b1b?auto=format&fit=crop&w=2000&q=90"
          alt="Modern heating and cooling equipment"
        />
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">COMFORT IN EVERY SEASON</span>
          <h1>Perfect Climate.<br /><em>Exceptional Comfort.</em></h1>
          <p>
            Professional heating and cooling solutions
            <br />
            for your home and business.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn">REQUEST A QUOTE <span>→</span></a>
            <a href="#services" className="text-link">EXPLORE SERVICES</a>
          </div>
          <div className="hero-caption">AIRPRO · HEATING &amp; COOLING SPECIALISTS</div>
        </div>
      </section>

      <section className="trust-strip">
        <div>✦ PROFESSIONAL SERVICE</div>
        <div>✦ HEATING &amp; COOLING</div>
        <div>✦ COMFORT FOCUSED</div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <span>WHAT WE DO</span>
          <h2>Comfort Starts <em>Here.</em></h2>
          <p>Complete heating and cooling care for comfortable indoor spaces.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact">DISCOVER MORE <span>→</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1100&q=85"
            alt="HVAC technician working on equipment"
          />
          <div className="image-label">THE AIRPRO STANDARD</div>
        </div>

        <div className="about-content">
          <span className="eyebrow">ABOUT AIRPRO</span>
          <h2>More Than Cooling.<br /><em>It's Comfort.</em></h2>
          <p>
            Your indoor environment matters. AIRPRO represents a
            professional HVAC experience focused on thoughtful
            solutions, clear communication and dependable care.
          </p>
          <p>
            From installation and repairs to regular maintenance,
            discover heating and cooling services designed around your needs.
          </p>
          <a href="#contact" className="btn">GET IN TOUCH <span>→</span></a>
        </div>
      </section>

      <section className="section why-section">
        <div className="section-heading">
          <span>THE AIRPRO DIFFERENCE</span>
          <h2>Why Choose <em>AIRPRO?</em></h2>
        </div>

        <div className="benefits-grid">
          {benefits.map((item) => (
            <article className="benefit-card" key={item.title}>
              <span className="benefit-number">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-area">
        <div className="service-area-content">
          <span className="eyebrow">YOUR COMFORT MATTERS</span>
          <h2>Ready for a Better<br /><em>Indoor Climate?</em></h2>
          <p>Tell us what you need. Let's discuss the right HVAC solution for your space.</p>
          <a href="#contact" className="btn">REQUEST YOUR QUOTE <span>→</span></a>
        </div>
      </section>

      <section className="section reviews-section" id="reviews">
        <div className="section-heading">
          <span>CLIENT FEEDBACK</span>
          <h2>Customer <em>Experiences</em></h2>
        </div>

        <div className="reviews-grid">
          <article className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>“The service experience was smooth and communication was clear.”</p>
            <h4>Sample Customer</h4>
          </article>
          <article className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>“The team explained the service process in a professional way.”</p>
            <h4>Sample Customer</h4>
          </article>
          <article className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>“A clean and straightforward service experience.”</p>
            <h4>Sample Customer</h4>
          </article>
        </div>
        <p className="demo-note">Portfolio demo: sample reviews, not verified customer testimonials.</p>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <span>LET'S CONNECT</span>
          <h2>Request a <em>Free Quote.</em></h2>
          <p>Share your requirements and tell us how we can help.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <span className="eyebrow">GET IN TOUCH</span>
            <h3>Let's Make Your Space More Comfortable.</h3>
            <p>Have a heating or cooling requirement? Send us an enquiry to discuss your needs.</p>

            <div className="contact-detail">
              <span>PHONE</span>
              <strong>(555) 123-4567</strong>
            </div>
            <div className="contact-detail">
              <span>EMAIL</span>
              <strong>hello@airproexample.com</strong>
            </div>
            <p className="demo-note">Demo contact details. Replace with the real business details before launch.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Email Address" required />
            </div>
            <input type="tel" name="phone" placeholder="Phone Number" />

            <select name="service" defaultValue="" required>
              <option value="" disabled>Select a Service</option>
              <option>AC Installation</option>
              <option>AC Repair</option>
              <option>Heating Services</option>
              <option>HVAC Maintenance</option>
              <option>Other</option>
            </select>

            <textarea name="message" rows="5" placeholder="Tell us about your requirements..." required></textarea>

            <button type="submit" className="btn">SEND YOUR ENQUIRY <span>→</span></button>

            {submitted && (
              <p className="form-message">
                Demo form only. Connect a backend to receive real enquiries.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <a href="#home" className="footer-logo">AIRPRO</a>
            <p>Heating and cooling solutions for comfortable indoor spaces.</p>
          </div>
          <div>
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h4>SERVICES</h4>
            <a href="#services">AC Installation</a>
            <a href="#services">AC Repair</a>
            <a href="#services">Heating</a>
            <a href="#services">Maintenance</a>
          </div>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} AIRPRO HVAC · Portfolio Demo Concept
        </div>
      </footer>
    </main>
  );
            }

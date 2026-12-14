
"use client";

import { useState } from "react";

const services = [
  {
    icon: "❄️",
    title: "AC Installation",
    description:
      "Professional air conditioning installation designed for reliable cooling and comfort.",
  },
  {
    icon: "🛠️",
    title: "AC Repair",
    description:
      "Troubleshooting and repair support for common air conditioning problems.",
  },
  {
    icon: "🔥",
    title: "Heating Services",
    description:
      "Heating system service to help keep your indoor space comfortable.",
  },
  {
    icon: "⚙️",
    title: "HVAC Maintenance",
    description:
      "Routine maintenance to help your heating and cooling system run smoothly.",
  },
];

const benefits = [
  {
    icon: "✓",
    title: "Professional Service",
    description: "Careful work and attention to detail.",
  },
  {
    icon: "◷",
    title: "Clear Communication",
    description: "Straightforward updates throughout the process.",
  },
  {
    icon: "✦",
    title: "Comfort First",
    description: "Solutions focused on your indoor comfort.",
  },
];

const reviews = [
  {
    name: "Sample Customer",
    text: "The service experience was smooth and communication was clear.",
  },
  {
    name: "Sample Customer",
    text: "The team explained the service process in a professional way.",
  },
  {
    name: "Sample Customer",
    text: "A clean and straightforward service experience.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      <div className="topbar">
        HVAC INSTALLATION <span>•</span> REPAIR <span>•</span> MAINTENANCE
      </div>

      <header className="header">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span>AIRPRO</span>
          <small>HEATING &amp; COOLING</small>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#reviews" onClick={closeMenu}>Reviews</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Get a Quote
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1631545806609-4b7c6b8e4b1b?auto=format&fit=crop&w=1600&q=85"
        >
          <source
            src="/7614406-uhd_3840_2160_30fps.mp4"
            type="video/mp4"
          />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">COMFORT IN EVERY SEASON</span>
          <h1>Your Comfort.<br />Our Priority.</h1>
          <p>
            Professional Heating &amp; Cooling Solutions
            <br />
            For Your Home and Business
          </p>
          <a href="#contact" className="btn">
            REQUEST A FREE QUOTE
          </a>
        </div>
      </section>

      <section className="trust-strip">
        <div>✓ Professional Service</div>
        <div>✓ Heating &amp; Cooling</div>
        <div>✓ Comfort Focused</div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <span>WHAT WE DO</span>
          <h2>Our HVAC Services</h2>
          <p>
            Heating and cooling solutions designed around your comfort.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">Learn More →</a>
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
        </div>

        <div className="about-content">
          <span className="eyebrow">ABOUT AIRPRO</span>
          <h2>Comfort You Can Count On</h2>
          <p>
            Your indoor comfort matters. AIRPRO represents a professional
            HVAC service experience focused on clear communication,
            thoughtful solutions, and dependable care.
          </p>
          <p>
            From installation and repairs to routine maintenance, explore
            heating and cooling services built around your needs.
          </p>
          <a href="#contact" className="btn">
            CONTACT OUR TEAM
          </a>
        </div>
      </section>

      <section className="section why-section">
        <div className="section-heading">
          <span>THE AIRPRO DIFFERENCE</span>
          <h2>Why Choose Us?</h2>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.title}>
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-area">
        <div>
          <span className="eyebrow">SERVICE AREA</span>
          <h2>Keeping Your Space Comfortable</h2>
          <p>
            Looking for heating or cooling support? Send an enquiry to
            discuss your service needs and location.
          </p>
          <a href="#contact" className="btn">
            CHECK SERVICE AVAILABILITY
          </a>
        </div>
      </section>

      <section className="section reviews-section" id="reviews">
        <div className="section-heading">
          <span>CLIENT FEEDBACK</span>
          <h2>What Customers Say</h2>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <article className="review-card" key={index}>
              <div className="review-stars">★★★★★</div>
              <p>“{review.text}”</p>
              <h4>{review.name}</h4>
            </article>
          ))}
        </div>

        <p className="demo-note">
          Portfolio demo: these are illustrative sample reviews, not verified
          customer testimonials.
        </p>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <span>GET IN TOUCH</span>
          <h2>Request a Free Quote</h2>
          <p>Tell us a little about the HVAC service you need.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's Talk About Your Comfort</h3>
            <p>
              Send your details through the form and let us know what
              service you are looking for.
            </p>

            <div className="contact-detail">
              <strong>Phone</strong>
              <span>(555) 123-4567</span>
            </div>

            <div className="contact-detail">
              <strong>Email</strong>
              <span>hello@airproexample.com</span>
            </div>

            <p className="demo-note">
              Demo contact details — replace these with the real business
              contact information before launch.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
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
              <option value="" disabled>Select a Service</option>
              <option>AC Installation</option>
              <option>AC Repair</option>
              <option>Heating Services</option>
              <option>HVAC Maintenance</option>
              <option>Other</option>
            </select>

            <textarea
              name="message"
              rows="5"
              placeholder="Tell us about your requirements"
              required
            ></textarea>

            <button type="submit" className="btn">
              SEND ENQUIRY
            </button>

            {submitted && (
              <p className="form-message">
                This is a demo form. Connect a backend to receive real enquiries.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <a href="#home" className="footer-logo">AIRPRO</a>
            <p>
              Heating and cooling solutions for comfortable indoor spaces.
            </p>
          </div>

          <div>
            <h4>QUICK LINKS</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <div>
            <h4>OUR SERVICES</h4>
            <a href="#services">AC Installation</a>
            <a href="#services">AC Repair</a>
            <a href="#services">Heating</a>
            <a href="#services">Maintenance</a>
          </div>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} AIRPRO HVAC. Portfolio demo concept.
        </div>
      </footer>
    </main>
  );
            }

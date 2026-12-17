import "../styles/Contact.css";
import { Mail, Github, Linkedin, FileText } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="contact-section section">
      <div className="section-inner contact-inner">
        <div className="contact-grid">
          {/* LEFT — FORM */}
          <div className="contact-form">
            <h2>Contact Me</h2>
            <p className="contact-subtext">
              Any questions, ideas, or discussions? Just drop me a message.
            </p>

            <form>
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows="4"
                  placeholder="What would you like to discuss?"
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>

            <span className="response-note">
              I usually respond within 24–48 hours.
            </span>
          </div>

          {/* RIGHT — CTA */}
          <div className="contact-cta">
            <h3>Let’s Work Together</h3>

            <p>
              Prefer reaching out directly? You can email me, connect on LinkedIn,
              or explore my work and resume below.
            </p>

            <a
              href="mailto:sushantshinde2024@gmail.com"
              className="direct-mail"
            >
              sushantshinde2024@gmail.com
            </a>

            <div className="cta-actions">
              <a
                href="/Sushant-Shinde-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Resume
              </a>

              <div className="social-links">
                <a
                  href="https://github.com/sushantshinde7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/sushantshinde7/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export default Contact;

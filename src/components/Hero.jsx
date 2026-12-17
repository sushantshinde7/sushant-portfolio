import { useEffect } from "react";
import "../styles/Hero.css";
import { Github, Linkedin } from "lucide-react";

export default function Hero() {
  useEffect(() => {
  const hero = document.querySelector(".hero");
  const canvas = document.querySelector(".hero-canvas");
  if (!hero || !canvas) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) return;

  let ticking = false;

  const handleScroll = () => {
    if (ticking) return;

    window.requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      /* Only animate while hero is visible */
      if (rect.bottom > 0 && rect.top < viewportHeight) {
        const progress = 1 - rect.top / viewportHeight;

        /* VERY subtle drift */
        const driftY = progress * 18; // px
        const driftX = progress * 8;  // px

        canvas.style.transform = `
          translate3d(${driftX}px, ${driftY}px, 0)
        `;
      }

      ticking = false;
    });

    ticking = true;
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <section className="hero section" data-low-contrast id="home">
      {/* Atmospheric background layers */}
      <div className="hero-bg">
        <div className="hero-canvas" />
        <div className="hero-noise" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            Open to junior front-end &amp; React roles · Mumbai, India
          </p>

          <span className="hero-intro">Hi, I’m</span>

          <h1 className="hero-name">Sushant Shinde</h1>

          <p className="hero-role">Front-End Developer · React</p>

          <p className="hero-description">
            I build accessible, responsive React applications, from
            authenticated finance dashboards to offline-first PWAs. I care about
            clean component architecture, thoughtful UX, and code a team can
            maintain.
          </p>

          <div className="hero-cta">
            <a
              href="/Sushant-Shinde-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Resume
            </a>

            <a href="#contact" className="btn btn-secondary">
              Contact
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/sushantshinde7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
            >
              <Github size={20} aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/sushantshinde7/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
            >
              <Linkedin size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <span className="scroll-dot" />
      </div>
    </section>
  );
}

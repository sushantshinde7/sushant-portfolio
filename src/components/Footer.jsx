import React from "react";
import { Github, Linkedin, Heart } from "lucide-react";
import "../styles/Footer.css";

const Footer = React.forwardRef((props, ref) => {
  const year = new Date().getFullYear();

  return (
    <footer ref={ref} className="footer">
      <div className="footer-inner">
        {/* Left */}
        <div className="footer-left">
          <p className="footer-line">
            <span className="footer-main">
              Designed & built with{" "}
              <Heart
                size={14}
                className="footer-heart"
                fill="currentColor"
                strokeWidth={0}
              />{" "}
              by Sushant Shinde
            </span>

            <span className="footer-meta">
              <span className="footer-sep">•</span>

              <span className="footer-role">
                <span className="role-full">Frontend Developer</span>
                <span className="role-short">Frontend Dev</span>
              </span>
            </span>
          </p>

          <p className="footer-copy">
            © {year} Sushant Shinde. All rights reserved.
          </p>
        </div>

        {/* Right */}
        <div className="footer-right">
          <a
            href="https://github.com/sushantshinde7"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
          >
            <Github size={18} aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/sushantshinde7/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
          >
            <Linkedin size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
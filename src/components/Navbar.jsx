import { useState, useEffect, useRef } from "react";
import "../styles/Navbar.css";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const SECTIONS = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "contact", label: "CONTACT" },
];

function Navbar() {
  const [menuActive, setMenuActive] = useState(false);
  const [openedWithKeyboard, setOpenedWithKeyboard] = useState(false);
  // The initial theme is applied by the inline script in index.html before first
  // paint (saved choice, else the OS preference); state just mirrors it.
  const [darkTheme, setDarkTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") === "dark"
  );
  const [activeId, setActiveId] = useState("home");
  const navbarRef = useRef(null);

  // Only persist when the visitor actually chooses a theme
  const toggleTheme = () => {
    const next = !darkTheme;
    const theme = next ? "dark" : "light";
    setDarkTheme(next);
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable (private mode); theme still applies for this visit */
    }
  };

  // Close menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setMenuActive(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      document
        .querySelector(".navbar")
        ?.classList.toggle("scrolled", window.scrollY > 10);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the link for the section crossing the middle of the
  // viewport. The last section (Contact) can be too short to ever reach that
  // line, so reaching the bottom of the page selects it explicitly.
  useEffect(() => {
    const targets = SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      Boolean
    );
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    targets.forEach((t) => observer.observe(t));

    const onScrollEnd = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) setActiveId(SECTIONS[SECTIONS.length - 1].id);
    };
    window.addEventListener("scroll", onScrollEnd, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollEnd);
    };
  }, []);

  // Close menu on ESC key (keyboard accessibility)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuActive(false);
      }
    };

    if (menuActive) {
      document.addEventListener("keydown", onKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuActive]);

  // Auto-focus first nav link when menu opens
  useEffect(() => {
    if (menuActive && openedWithKeyboard) {
      const firstLink = document.querySelector(".nav-menu.active .nav-link");
      firstLink?.focus();
    }
  }, [menuActive, openedWithKeyboard]);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuActive &&
        navbarRef.current &&
        !navbarRef.current.contains(e.target)
      ) {
        setMenuActive(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuActive]);

  const toggleMenu = () => setMenuActive((prev) => !prev);

  return (
    <nav className="navbar" ref={navbarRef} aria-label="Primary">
      <div className="navbar-inner">
        <a
          href="#home"
          id="logo"
          className="logo"
          aria-label="Sushant Shinde, back to top"
        >
          <svg
            viewBox="0 0 1254 836"
            className="logo-svg"
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 745.66 470.17 C742.56,474.75 738.51,480.24 736.67,482.36 L 733.32 486.22 L 732.68 477.29 C732.33,472.38 731.13,465.38 730.00,461.73 C727.14,452.48 719.31,441.21 710.66,433.89 C694.02,419.81 675.92,411.48 617.50,391.00 C569.81,374.29 557.88,369.13 544.82,359.58 C530.02,348.76 524.01,337.59 523.26,319.50 C522.49,300.93 526.37,289.85 537.58,278.64 C546.57,269.65 560.01,263.28 579.50,258.76 C588.01,256.79 592.01,256.66 652.33,256.27 L 716.17 255.86 L 711.89 261.68 C698.33,280.14 684.95,297.79 683.80,298.75 C682.90,299.50 669.93,299.96 643.49,300.20 C608.29,300.51 604.09,300.72 600.23,302.39 C591.57,306.13 589.51,313.10 595.17,319.54 C600.31,325.39 616.04,332.43 654.50,346.06 C686.66,357.47 714.39,370.03 727.80,379.28 C743.08,389.82 754.55,405.56 757.12,419.50 C760.16,436.08 755.87,455.08 745.66,470.17 Z
                   M 647.12 531.99 C632.35,533.39 536.00,533.34 536.00,531.93 C536.00,530.70 538.71,526.63 551.78,508.25 L 561.20 495.00 L 595.35 494.98 C614.13,494.96 631.26,494.55 633.40,494.05 C639.00,492.75 641.49,489.98 640.30,486.39 C638.94,482.31 630.26,477.95 597.50,464.89 C565.36,452.07 547.12,443.47 535.00,435.41 C506.42,416.41 495.03,397.54 495.01,369.19 C495.00,358.82 496.70,345.00 497.98,345.00 C498.36,345.00 500.54,348.78 502.83,353.39 C508.20,364.22 518.11,374.94 530.29,383.09 C546.70,394.06 559.41,399.52 610.50,417.50 C668.70,437.98 682.65,444.39 693.63,455.69 C709.23,471.73 708.50,498.84 692.04,515.00 C682.15,524.71 668.19,529.99 647.12,531.99 Z
                   M 793.38 530.81 C788.80,532.13 738.97,532.54 739.04,531.25 C739.06,530.84 769.88,499.67 807.52,462.00 L 875.96 393.50 L 738.51 256.00 L 764.39 256.00 C781.99,256.00 791.58,256.39 794.38,257.23 C797.87,258.28 808.01,267.99 862.29,322.30 C897.39,357.41 926.53,387.26 927.05,388.64 C928.67,392.88 928.12,396.43 925.13,401.05 C923.55,403.50 894.19,433.43 859.88,467.56 C806.48,520.69 796.91,529.79 793.38,530.81 Z
                   M 516.20 531.47 C515.24,532.42 465.60,531.85 462.00,530.84 C459.26,530.07 444.72,516.10 394.68,466.18 C359.58,431.15 330.22,401.28 329.43,399.80 C327.73,396.58 327.57,390.72 329.10,387.68 C330.70,384.52 454.93,260.19 458.50,258.19 C461.07,256.74 465.47,256.46 489.50,256.20 L 517.50 255.89 L 449.00 324.45 C411.33,362.16 380.38,393.37 380.23,393.81 C380.08,394.25 410.74,425.28 448.35,462.77 C485.96,500.26 516.50,531.17 516.20,531.47 Z"
              fill="currentColor"
            />
          </svg>
        </a>

        {/* ===== Navigation menu ===== */}
        <ul
          id="mobile-menu"
          className={`nav-menu ${menuActive ? "active" : ""}`}
        >
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                className="nav-link"
                href={`#${id}`}
                aria-current={activeId === id ? "location" : undefined}
                onClick={() => {
                  setActiveId(id);
                  setMenuActive(false);
                }}
              >
                {label}
              </a>
            </li>
          ))}

          <li>
            <a
              className="nav-link btn btn-primary"
              href="/Sushant-Shinde-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              RESUME <ArrowRight size={16} aria-hidden="true" />
            </a>
          </li>
        </ul>

        {/* ===== Right controls: theme toggle + hamburger ===== */}
        <div className="nav-controls">
          {/* === Framer Motion Toggle === */}
          <motion.button
            type="button"
            role="switch"
            aria-checked={darkTheme}
            aria-label="Dark mode"
            className="toggle-pill"
            onClick={toggleTheme}
            animate={{
              backgroundColor: darkTheme
                ? "var(--primary)"
                : "var(--surface-2)",
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="toggle-knob"
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              {darkTheme ? (
                /* Moon */
                <svg
                  className="toggle-icon moon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M19 16A9 9 0 0 1 10.91 3.07a9 9 0 1 0 9.18 12.86A9.81 9.81 0 0 1 19 16Z" />
                </svg>
              ) : (
                /* Sun */
                <svg
                  className="toggle-icon sun"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              )}
            </motion.div>
          </motion.button>

          <button
            type="button"
            className={`hamburger ${menuActive ? "active" : ""}`}
            onClick={(e) => {
              setOpenedWithKeyboard(e.detail === 0);
              toggleMenu();
            }}
            aria-label={menuActive ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuActive}
            aria-controls="mobile-menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
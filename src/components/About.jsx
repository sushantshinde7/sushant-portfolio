import { motion } from "framer-motion";
import "../styles/About.css";

/* ---------------- motion (aligned with Skills) ---------------- */

const sectionFade = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

export default function About() {
  return (
    <section id="about" className="about-container section">
      <div className="section-inner about-inner">
        <motion.div
          className="about-box"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Left visual block */}
          <motion.div
            className="about-visual"
            aria-hidden
            variants={sectionFade}
          />

          {/* Right content */}
          <motion.div
            className="about-content"
            variants={sectionFade}
          >
            <h2 className="about-title">About Me</h2>

            <p>
              I’m a front-end developer from Mumbai, focused on React and
              modern JavaScript. I hold a B.E. in Computer Engineering from the
              University of Mumbai (2022), and I’ve grown mostly by building:
              real applications with authentication, data validation, charts
              and offline support rather than tutorial clones.
            </p>

            <p>
              My strongest project, Finsights, is a personal finance analytics
              app with Firebase authentication, a read-only guest mode,
              validated CSV import and export, and rule-based insights, all
              organised into feature folders with shared context providers and
              reusable components. I care about the details around it too:
              accessible markup, dark mode, responsive layouts and
              reduced-motion-safe animation.
            </p>

            <p>
              I’m now extending into full-stack with Node.js, Express and
              MongoDB, so I can pair the interface work with real APIs and
              persistence. I’m looking for a junior front-end or React role (or
              an internship) where I can contribute to production code, learn
              from a team, and keep growing.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
import { useRef } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import GoToTop from "./components/GoToTop";

function App() {
  const footerRef = useRef(null); // used by GoToTop to lift above the footer

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <Navbar />

      <div className="content-container">
        <main id="main" className="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <GoToTop footerRef={footerRef} />
      </div>

      <Footer ref={footerRef} />
    </div>
  );
}

export default App;
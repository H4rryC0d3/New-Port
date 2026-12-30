import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../Component/Home.css";
import profileImg from "../assets/AvatarMaker.png";
import resumePdf from "../assets/Harsh_resume.pdf";

const ProfessionalHome = () => {
  const [textIndex, setTextIndex] = useState(0);

  const expertise = useMemo(() => [
    "Python Automation",
    "Embedded Systems",
    "I2C / UART / SPI",
    "Linux & FreeRTOS",
    "Full-Stack Development",
  ], []);



  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % expertise.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [expertise.length]);



  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

 const openCV = () => {
  window.open(resumePdf, "_blank", "noopener,noreferrer");
};

  return (
    <section className="professional-home" id="home">
      <div className="greeting-banner">👋 Hi there! Welcome to my space.</div>
      
      {/* Hero Section */}
      <div className="hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="hero-greeting">Hello, I'm</p>
            <h1 className="hero-name">Harsh Padiyar</h1>
            <div className="hero-title">
              <span className="title-prefix">Software Engineer I</span>
              <span className="title-separator">|</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={expertise[textIndex]}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="rotating-tech"
                  aria-live="polite"
                >
                  {expertise[textIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            I build reliable software through Python automation, embedded systems, and
            full-stack development. My work focuses on clean code, effective testing,
            debugging, and practical solutions to real-world engineering problems.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button 
              className="cta-primary" 
              onClick={() => scrollToSection("contact")}
              aria-label="Get in touch"
            >
              Let's Work Together
            </button>
            <button 
              className="cta-secondary" 
              onClick={openCV}
              aria-label="View my resume"
            >
              View Resume
            </button>
          </motion.div>

          {/* Tech Stack Tags */}
          <motion.div
            className="tech-tags"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <span className="tech-tag">Python</span>
            <span className="tech-tag">Pytest</span>
            <span className="tech-tag">I2C / UART</span>
            <span className="tech-tag">Linux</span>
            <span className="tech-tag">Git / GitHub</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="image-wrapper">
            <img 
              src={profileImg} 
              alt="Harsh Padiyar - Software Engineer" 
              className="profile-image"
              loading="eager"
            />
            <div className="image-backdrop"></div>
          </div>
        </motion.div>
      </div>





      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <div className="scroll-arrow"></div>
      </motion.div>
    </section>
  );
};

export default ProfessionalHome;

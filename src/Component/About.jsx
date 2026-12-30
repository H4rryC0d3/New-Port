import React from "react";
import { motion } from "framer-motion";
import "../Component/About.css";
import aboutImg from "../assets/about.jpeg";

const About = () => {
  const socialLinks = [
    { name: "Email", url: "mailto:harshpadiyar10588@gmail.com", icon: "fa-solid fa-envelope", color: "#EA4335" },
    { name: "Telegram", url: "https://t.me/padiyarharsh", icon: "fa-brands fa-telegram", color: "#0088cc" },
    { name: "GitHub", url: "https://github.com/H4rryC0d3", icon: "fa-brands fa-github", color: "#333" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/harsh-padiyar-b6ba46308/", icon: "fa-brands fa-linkedin", color: "#0077B5" },
    { name: "Twitter", url: "https://x.com/HarshPadiyar4", icon: "fa-brands fa-twitter", color: "#1DA1F2" },
    { name: "Instagram", url: "https://instagram.com/harsh_padiyar28", icon: "fa-brands fa-instagram", color: "#E4405F" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const socialVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: 0.5 + i * 0.1, duration: 0.4, ease: "backOut" }
    })
  };

  return (
    <section className="about" id="about">
      <div className="about-container">
        <motion.div className="about-img" variants={imageVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <img src={aboutImg} alt="Harsh Padiyar - Software Engineer" loading="lazy" />
          <div className="about-img-overlay"></div>
        </motion.div>

        <motion.div className="about-content" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <motion.div className="about-badge" variants={itemVariants}>
            <span>👋 Get to know me</span>
          </motion.div>

          <motion.h2 className="about-heading" variants={itemVariants}>About Me</motion.h2>

          <motion.h3 className="about-subheading" variants={itemVariants}>
            Software Engineer I | Python Automation & Embedded Systems
          </motion.h3>

          <motion.div className="about-text" variants={itemVariants}>
            <p>
              Hi, I&apos;m <strong>Harsh Padiyar</strong>, a Software Engineer I at
              <strong> Mirafra Software Technologies</strong> in Hyderabad. I specialize in Python
              automation, embedded systems, and building reliable software solutions that solve
              practical engineering problems.
            </p>
            <p>
              My experience includes Python scripting, Unittest and Pytest, test case design,
              multithreading, Bash scripting, and SDLC practices. I work with embedded protocols such
              as <strong>I2C</strong>, <strong>UART</strong>, and <strong>SPI</strong>, along with
              Linux, FreeRTOS, Git/GitHub, REST APIs, Django, Flask, MongoDB, and MySQL.
            </p>
            <p>
              I previously worked as a Python Full-Stack Developer at <strong>Vector India</strong>.
              My projects include an I2C–UART Debugger for Raspberry Pi, a Log Anomaly Detection
              application, and a MERN stack e-commerce platform. I enjoy debugging complex problems,
              collaborating with teams, and continuously improving the quality of my work.
            </p>
          </motion.div>

          <motion.div className="about-skills-preview" variants={itemVariants}>
            <div className="skill-badge">Python</div>
            <div className="skill-badge">Automation & Testing</div>
            <div className="skill-badge">I2C / UART / SPI</div>
            <div className="skill-badge">Linux & FreeRTOS</div>
            <div className="skill-badge">Git / GitHub</div>
          </motion.div>

          <motion.div className="about-social" variants={itemVariants}>
            <p className="social-label">Connect with me:</p>
            <div className="social-icons">
              {socialLinks.map((social, index) => (
                <motion.a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="social-icon" style={{ "--hover-color": social.color }} custom={index} variants={socialVariants} whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                  <i className={social.icon}></i>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

import React from "react";
import { motion } from "framer-motion";
import "../Component/Footer.css";

const Footer = () => {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/H4rryC0d3",
      icon: "fa-brands fa-github"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/harsh-padiyar-b6ba46308/",
      icon: "fa-brands fa-linkedin"
    },
    {
      name: "Twitter",
      url: "https://x.com/HarshPadiyar4",
      icon: "fa-brands fa-twitter"
    },
    {
      name: "Instagram",
      url: "https://instagram.com/harsh_padiyar28",
      icon: "fa-brands fa-instagram"
    },
    {
      name: "Email",
      url: "mailto:harshpadiyar10588@gmail.com",
      icon: "fa-solid fa-envelope"
    }
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#project" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="modern-footer">
      <div className="footer-container">
        {/* Top Section */}
        <motion.div
          className="footer-top"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="footer-brand">
            <h3 className="brand-name">Harsh Padiyar</h3>
            <p className="brand-tagline">Software Engineer I | Python Automation & Embedded Systems</p>
            <p className="brand-description">
              Building reliable software with Python, embedded protocols, automation, testing, and full-stack technologies.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <a href={link.href}>{link.name}</a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4>Connect</h4>
              <div className="footer-social">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="footer-social-link"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.1 }}
                    viewport={{ once: true }}
                  >
                    <i className={social.icon}></i>
                  </motion.a>
                ))}
              </div>
              <div className="footer-contact-info">
                <p>
                  <i className="fa-solid fa-envelope"></i>
                  harshpadiyar10588@gmail.com
                </p>
                <p>
                  <i className="fa-solid fa-phone"></i>
                  +91 8305015134
                </p>
                <p>
                  <i className="fa-solid fa-location-dot"></i>
                  Hyderabad, India
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Bottom Section */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="copyright">
            &copy; {new Date().getFullYear()} Harsh Padiyar. All Rights Reserved.
          </p>
          <p className="made-with">
            Designed & Built with <span className="heart">💙</span> using React & Framer Motion
          </p>
        </motion.div>

        {/* Back to Top Button */}
        <motion.div
          className="back-to-top"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          whileHover={{ y: -8, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          viewport={{ once: true }}
        >
          <a href="#home" aria-label="Back to Top">
            <i className="fa-solid fa-chevron-up"></i>
          </a>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

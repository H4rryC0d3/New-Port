import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import emailjs from "emailjs-com";
import "../Component/Contact.css";

const funFacts = [
  "Did you know? Honey never spoils.",
  "You're awesome for reaching out!",
  "Fun Fact: Octopuses have three hearts.",
  "Great ideas often start with a message.",
  "You're just one click away from innovation.",
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [randomFact, setRandomFact] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    emailjs
      .sendForm(
        "service_x47mh9q",
        "template_byiz8mc",
        e.target,
        "w7pvmP3NM2oGvXh4g"
      )
      .then(() => {
        setSubmitted(true);
        setIsLoading(false);
        const fact = funFacts[Math.floor(Math.random() * funFacts.length)];
        setRandomFact(fact);

        setTimeout(() => {
          setSubmitted(false);
          setRandomFact("");
        }, 5000);

        e.target.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setIsLoading(false);
        alert("❌ Failed to send message. Please try again later.");
      });
  };

  return (
    <section className="modern-contact-section" id="contact">
      <div className="contact-container">
        {/* Header */}
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="contact-badge">📬 Let's Connect</span>
          <h2 className="contact-heading">
            Get in <span>Touch</span>
          </h2>
          <p className="contact-subheading">
            Have an engineering project, collaboration idea, or career opportunity in mind? I&apos;d love to hear from you!
          </p>
        </motion.div>

        <div className="contact-content">
          {/* Left Section - Contact Info */}
          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="info-header">
              <h3>Contact Information</h3>
              <p>Feel free to reach out about software engineering, automation, embedded systems, or collaboration.</p>
            </div>

            {/* Contact Methods */}
            <div className="contact-methods">
              {/* Email */}
              <motion.a
                href="mailto:harshpadiyar10588@gmail.com"
                className="contact-method"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="method-icon email-icon">
                  <FaEnvelope />
                </div>
                <div className="method-details">
                  <span className="method-label">Email</span>
                  <span className="method-value">harshpadiyar10588@gmail.com</span>
                </div>
              </motion.a>

              {/* Phone */}
              <motion.a
                href="tel:+918305015134"
                className="contact-method"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="method-icon phone-icon">
                  <FaPhone />
                </div>
                <div className="method-details">
                  <span className="method-label">Phone</span>
                  <span className="method-value">+91 8305015134</span>
                </div>
              </motion.a>

              {/* Location */}
              <motion.div
                className="contact-method"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="method-icon location-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="method-details">
                  <span className="method-label">Location</span>
                  <span className="method-value">Hyderabad, India</span>
                </div>
              </motion.div>
            </div>

            {/* Availability Badge */}
            <div className="availability-card">
              <span className="availability-dot"></span>
              <div className="availability-text">
                <strong>Open to meaningful opportunities</strong>
                <p>Interested in engineering collaborations and challenging projects</p>
              </div>
            </div>

            {/* Fun Fact */}
            <div className="fun-note">
              <p>💡 I reply faster than a React component re-renders! 😉</p>
            </div>
          </motion.div>

          {/* Right Section - Form */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <form className="modern-contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="John"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell me about your project or just say hi..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="submit-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="loader"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <span className="button-arrow">→</span>
                  </>
                )}
              </button>

              {submitted && (
                <motion.div
                  className="success-message"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="success-icon">✓</div>
                  <div className="success-text">
                    <p className="success-title">Message Sent Successfully!</p>
                    <p className="success-fact">{randomFact}</p>
                  </div>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

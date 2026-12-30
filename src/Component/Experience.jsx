import React from "react";
import { motion } from "framer-motion";
import "../Component/Experience.css";

const experiences = [
  {
    period: "January 2026 – Present",
    role: "Software Engineer I",
    company: "Mirafra Software Technologies",
    location: "Hyderabad, India",
    description: "Working on software engineering solutions with a focus on Python automation, embedded systems, protocol testing, debugging, and reliable product development.",
    technologies: ["Python", "Automation & Testing", "I2C", "UART", "Linux", "RTOS"]
  },
  {
    period: "June 2025 – January 2026",
    role: "Python Full-Stack Developer",
    company: "Vector India Pvt. Ltd.",
    location: "Hyderabad, India",
    description: "Built full-stack applications and backend solutions using Python, REST APIs, databases, and modern web technologies while strengthening debugging and software development practices.",
    technologies: ["Python", "Django", "REST APIs", "MongoDB", "MySQL", "JavaScript"]
  }
];

const Experience = () => (
  <section className="experience-section" id="experience">
    <motion.div className="experience-header" initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
      <span className="experience-badge">💼 Career Journey</span>
      <h2 className="experience-heading">Work <span>Experience</span></h2>
      <p className="experience-subheading">Professional experience in Python development, automation, embedded systems, and full-stack engineering.</p>
    </motion.div>

    <div className="experience-timeline">
      {experiences.map((experience, index) => (
        <motion.article className="experience-card" key={experience.company} initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: index * 0.15 }} viewport={{ once: true, amount: 0.2 }}>
          <div className="experience-period">{experience.period}</div>
          <div className="experience-card-content">
            <h3>{experience.role}</h3>
            <h4>{experience.company}</h4>
            <span className="experience-location">📍 {experience.location}</span>
            <p>{experience.description}</p>
            <div className="experience-technologies">
              {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Experience;

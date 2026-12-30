import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../Component/Project.css";

import I2C from "../assets/I2CUART.png";
import log from "../assets/LOG.png";
import shophub from "../assets/shophub.png";
import foodiespot from "../assets/foodiespot.png";
import furniture from "../assets/furniture.png";
import healthhub from "../assets/HealthHub.png";
import textutils from "../assets/TextUtils.png";
import portfolio from "../assets/Portfolio.png";
// import python from "../assets/python.png";


const projects = [
  {
    img: I2C,
    title: "I2C–UART Debugger",
    category: "Embedded Systems",
    tech: ["Python", "Raspberry Pi", "I2C", "UART", "Flask"],
    description: "A Raspberry Pi tool for real-time I2C and UART debugging with test cases, OLED results, remote monitoring, parallel execution, and log generation.",
    link: null,
    github: "https://github.com/H4rryC0d3/Embedded.git",
    featured: true
  },
  {
    img: log,
    title: "Log Anomaly Detection",
    category: "AI & Backend",
    tech: ["Python", "Django", "REST APIs", "Machine Learning"],
    description: "A Django and REST API application that analyzes uploaded or manually entered system logs using a Python machine-learning model to detect unusual behavior.",
    link: null,
    github: "https://github.com/H4rryC0d3/Log-Anomaly.git",
    featured: true
  },
  {
    img: shophub,
    title: "ShopHub",
    category: "Full Stack",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    description: "A MERN stack e-commerce web application with authentication, cart, and order management features.",
    link: "https://shophub-gray.vercel.app/",
    github: "https://github.com/H4rryC0d3/Shophub.git",
    featured: true
  },
  {
    img: foodiespot,
    title: "FoodieSpot",
    category: "Full Stack",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    description: "A full-stack web application built with the MERN stack, designed to provide a seamless and dynamic food discovery experience.",
    link: "https://foodie-spot-kappa.vercel.app/",
    github: "https://github.com/H4rryC0d3/FoodieSpot",
    featured: true
  },
  {
    img: furniture,
    title: "Furniture",
    category: "Frontend",
    tech: ["React", "CSS", "JavaScript"],
    description: "A responsive web application built with React.js, offering a seamless browsing experience for exploring and purchasing stylish furniture.",
    link: "https://furni-craft-web-app.vercel.app/",
    github: "https://github.com/H4rryC0d3/Furniture",
    featured: false
  },
  {
    img: healthhub,
    title: "HealthHub",
    category: "Frontend",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "A responsive web application designed to manage patient records and appointments efficiently.",
    link: "https://health-hub-khaki.vercel.app/",
    github: "https://github.com/H4rryC0d3/HealthHub",
    featured: false
  },
  {
    img: textutils,
    title: "TextUtils",
    category: "Frontend",
    tech: ["React", "JavaScript"],
    description: "A responsive web application built with React.js, designed to analyze and manipulate text efficiently.",
    link: "https://textutils-one-eta.vercel.app/",
    github: "https://github.com/H4rryC0d3/TextUtils",
    featured: false
  },
  {
    img: portfolio,
    title: "Portfolio",
    category: "Frontend",
    tech: ["React", "CSS", "Framer Motion"],
    description: "A responsive web application showcasing my skills, projects, and experiences in an interactive and visually appealing way.",
    link: "https://hpadiyar.vercel.app/",
    github: "https://github.com/H4rryC0d3/Portfolio",
    featured: false
  }
];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollRef = useRef(null);
  const categories = ["All", "Embedded Systems", "AI & Backend", "Full Stack", "Frontend"];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(project => project.category === filter);

  // Scroll functions for mobile
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  // Track scroll position for dots
  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const cardWidth = 300; // card width + gap
      const index = Math.round(scrollPosition / cardWidth);
      setCurrentSlide(index);
    }
  };

  // Scroll to specific card
  const scrollToSlide = (index) => {
    if (scrollRef.current) {
      const cardWidth = 300;
      scrollRef.current.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
    }
  };

  return (
    <section className="modern-projects" id="project">
      {/* Header */}
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <span className="projects-badge">🚀 My Work</span>
        <h2 className="projects-heading">
          Featured <span>Projects</span>
        </h2>
        <p className="projects-subheading">
          Here are some of the projects I'm proud to have worked on. Each represents a unique challenge and a learning opportunity.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        className="project-filters"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${filter === category ? 'active' : ''}`}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </motion.div>

      {/* Desktop Projects Grid */}
      <motion.div className="projects-grid" layout>
        <AnimatePresence mode="wait">
          {filteredProjects.map((project, index) => (
            <motion.div
              className={`project-card ${project.featured ? 'featured' : ''}`}
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="featured-badge">
                  <span>⭐ Featured</span>
                </div>
              )}

              {/* Image Container */}
              <div className="project-image">
                <img src={project.img} alt={project.title} loading="lazy" />
              </div>

              {/* Project Info */}
              <div className="project-info">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                {/* Tech Stack */}
                <div className="tech-stack">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn github-btn"
                  >
                    <i className="fa-brands fa-github"></i>
                    Code
                  </a>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn demo-btn"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Mobile Scroll Container */}
      <div className="projects-scroll-wrapper">
        <button 
          className="scroll-arrow left" 
          onClick={scrollLeft} 
          aria-label="Scroll left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        
        <div 
          className="projects-scroll-container" 
          ref={scrollRef}
          onScroll={handleScroll}
        >
          {filteredProjects.map((project, index) => (
            <div 
              className={`project-card ${project.featured ? 'featured' : ''}`} 
              key={`mobile-${project.title}`}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="featured-badge">
                  <span>⭐ Featured</span>
                </div>
              )}

              {/* Image Container */}
              <div className="project-image">
                <img src={project.img} alt={project.title} loading="lazy" />
              </div>

              {/* Project Info */}
              <div className="project-info">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                {/* Tech Stack */}
                <div className="tech-stack">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn github-btn"
                  >
                    <i className="fa-brands fa-github"></i>
                    Code
                  </a>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn demo-btn"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button 
          className="scroll-arrow right" 
          onClick={scrollRight} 
          aria-label="Scroll right"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      {/* Dot Indicators for Mobile */}
      <div className="scroll-dots">
        {filteredProjects.map((_, index) => (
          <button
            key={index}
            className={`dot ${currentSlide === index ? 'active' : ''}`}
            onClick={() => scrollToSlide(index)}
            aria-label={`Go to project ${index + 1}`}
          />
        ))}
      </div>

      {/* Projects Count */}
      <motion.div
        className="projects-count"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p>Showing <strong>{filteredProjects.length}</strong> of <strong>{projects.length}</strong> projects</p>
      </motion.div>
    </section>
  );
};

export default Projects;




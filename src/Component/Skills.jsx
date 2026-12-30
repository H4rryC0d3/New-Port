import React, { useState } from "react";
import { motion } from "framer-motion";
import "../Component/Skill.css";

import html from "../assets/HTML.png";
import css from "../assets/css.png";
import js from "../assets/js.png";
import react from "../assets/react.png";
import node from "../assets/node.png";
import express from "../assets/exjs.png";
import mongo from "../assets/mongo.png";
import python from "../assets/python.png";
import bootstrap from "../assets/Boot.png";
import tailwind from "../assets/tailwind.png";
import mysql from "../assets/Mysql.png";
import framerMotion from "../assets/framermotion.png";
import github from "../assets/github.png";
import chatgpt from "../assets/chatgpt.png";
import claude from "../assets/Claude.png";
import jira from "../assets/jira.png";
import postman from "../assets/postman.png";
import thunderClient from "../assets/Thudender.png";
import linux from "../assets/linux.png";
import i2c from "../assets/i2c.png";
import uart from "../assets/uart.png";
import spi from "../assets/spi.png";
import rtos from "../assets/rtos.png";

const skillCategories = [
  {
    category: "Frontend",
    icon: "🎨",
    skills: [
      { img: html, name: "HTML5", level: 90, description: "Semantic markup & accessibility" },
      { img: css, name: "CSS3", level: 85, description: "Modern layouts & animations" },
      { img: js, name: "JavaScript", level: 88, description: "ES6+ & async programming" },
      { img: react, name: "React.js", level: 92, description: "Hooks, Context & performance" },
      { img: tailwind, name: "Tailwind CSS", level: 85, description: "Utility-first styling" },
      { img: bootstrap, name: "Bootstrap", level: 80, description: "Responsive design system" },
      { img: framerMotion, name: "Framer Motion", level: 75, description: "Advanced animations" }
    ]
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      { img: node, name: "Node.js", level: 85, description: "Server-side JavaScript runtime" },
      { img: express, name: "Express.js", level: 88, description: "RESTful API development" },
      { img: python, name: "Python", level: 82, description: "Scripting & automation" }
    ]
  },
  {
    category: "Database",
    icon: "💾",
    skills: [
      { img: mongo, name: "MongoDB", level: 86, description: "NoSQL & aggregation pipelines" },
      { img: mysql, name: "MySQL", level: 78, description: "Relational database design" }
    ]
  },
  {
    category: "Automation & Testing",
    icon: "🧪",
    skills: [
      { img: python, name: "Python Scripting", level: 82, description: "Unittest, Pytest & automation" },
      { img: python, name: "Test Case Design", level: 80, description: "Structured test planning and coverage" },
      { img: python, name: "Multithreading", level: 75, description: "Concurrent Python applications" },
      { img: linux, name: "Bash Scripting", level: 78, description: "Shell scripting and command-line automation" },
      { img: python, name: "SDLC", level: 80, description: "Software development lifecycle practices" }
    ]
  },
  {
    category: "Embedded Protocols",
    icon: "🔌",
    skills: [
      { img: uart, name: "UART", level: 75, description: "Serial communication protocol" },
      { img: i2c, name: "I2C", level: 75, description: "Inter-integrated circuit communication" },
      { img: spi, name: "SPI", level: 75, description: "Serial peripheral interface communication" }
    ]
  },
  {
    category: "Operating Systems",
    icon: "🖥️",
    skills: [
      { img: linux, name: "Linux", level: 82, description: "Linux environment and command line" },
      { img: rtos, name: "RTOS", level: 72, description: "Real-time systems with FreeRTOS" }
    ]
  },
  {
    category: "Version Control",
    icon: "🌿",
    skills: [
      { img: github, name: "Git & GitHub", level: 85, description: "Branching, merging & conflict resolution" }
    ]
  },
  {
    category: "Tools",
    icon: "🛠️",
    skills: [
      { img: postman, name: "Postman", level: 80, description: "API testing and request collections" },
      { img: thunderClient, name: "Thunder Client", level: 78, description: "REST API testing in VS Code" },
      { img: mongo, name: "MongoDB Atlas", level: 80, description: "Cloud database deployment and management" }
    ]
  },
  {
    category: "Collaboration Tools",
    icon: "🤝",
    skills: [
      { img: jira, name: "JIRA", level: 78, description: "Issue tracking and agile collaboration" }
    ]
  },
  {
    category: "AI Productivity Tools",
    icon: "🤖",
    skills: [
      { img: claude, name: "Claude", level: 80, description: "Scripting, debugging and automation support" },
      { img: github, name: "GitHub Copilot", level: 82, description: "AI-assisted development and debugging" },
      { img: chatgpt, name: "ChatGPT", level: 85, description: "Scripting, debugging and automation support" }
    ]
  }
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("Frontend");

  const activeSkills = skillCategories.find(cat => cat.category === activeCategory)?.skills || [];

  return (
    <section id="skills" className="modern-skills">
      {/* Header */}
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <span className="skills-badge">💻 What I Know</span>
        <h2 className="skills-heading">
          Technical <span>Expertise</span>
        </h2>
        <p className="skills-subheading">
          Proficient in modern web technologies with hands-on experience building scalable applications
        </p>
      </motion.div>

      {/* Category Tabs */}
      <motion.div
        className="category-tabs"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {skillCategories.map((category, index) => (
          <motion.button
            key={category.category}
            className={`category-tab ${activeCategory === category.category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="tab-icon">{category.icon}</span>
            <span className="tab-label">{category.category}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        className="skills-grid"
        key={activeCategory}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.4 }}
      >
        {activeSkills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
          >
            <div className="skill-card-inner">
              {/* Icon */}
              <div className="skill-icon-container">
                <img src={skill.img} alt={skill.name} />
              </div>

              {/* Name */}
              <h3 className="skill-name">{skill.name}</h3>

              {/* Description */}
              <p className="skill-description">{skill.description}</p>

              {/* Progress Bar */}
              
            </div>
          </motion.div>
        ))}
      </motion.div>


    </section>
  );
};

export default Skills;

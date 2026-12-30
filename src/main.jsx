import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import ScrollReveal from "scrollreveal";
import App from "./App";
import "./App.css";

const MainLogic = () => {
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      const navLinks = document.querySelectorAll("header nav a");
      const top = window.scrollY;

      sections.forEach((section) => {
        const offset = section.offsetTop - 150;
        const id = section.getAttribute("id");

        if (top >= offset && top < offset + section.offsetHeight) {
          navLinks.forEach((link) => link.classList.remove("active"));
          const activeLink = document.querySelector(`header nav a[href*='${id}']`);
          if (activeLink) activeLink.classList.add("active");
        }
      });

      const header = document.querySelector("header");
      if (header) header.classList.toggle("sticky", window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

    ScrollReveal({ distance: "80px", duration: 2000, delay: 200 });
    ScrollReveal().reveal(".home-content, heading", { origin: "top" });
    ScrollReveal().reveal(".home-img, .services-container, .portfolio-box, .contact form", { origin: "bottom" });
    ScrollReveal().reveal(".home-contact h1", { origin: "left" });
    ScrollReveal().reveal(".home-contact p", { origin: "right" });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return null;
};

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MainLogic />
    <App />
  </React.StrictMode>
);

import React, { useState, useEffect } from "react";
import Avatar from "../assets/AvatarMaker.png";
import SunIcon from "../assets/sun.png";
import MoonIcon from "../assets/moon.png";
import "../Component/Navbar.css";

const Navbar = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    // ✅ Nav links array
    const navLinks = [
        { id: "experience", label: "Experience", icon: "💼" },
        { id: "home", label: "Home", icon: "🏠" },
        { id: "about", label: "About", icon: "👤" },
        { id: "project", label: "Projects", icon: "💼" },
        { id: "skills", label: "Skills", icon: "⚡" },
        { id: "contact", label: "Contact", icon: "📧" }
    ];

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light";
        document.documentElement.setAttribute("data-theme", savedTheme);
        setDarkMode(savedTheme === "dark");
    }, []);

    useEffect(() => {
        const theme = darkMode ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [darkMode]);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    };

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
        document.body.style.overflow = !menuOpen ? "hidden" : "";
    };

    const handleMenuClick = (e, targetId) => {
        e.preventDefault();
        const targetElement = document.querySelector(`#${targetId}`);

        if (targetElement) {
            targetElement.scrollIntoView({ behavior: "smooth", block: "start" });

            setTimeout(() => {
                setMenuOpen(false);
                document.body.style.overflow = "";
            }, 300);
        }
    };

    return (
        <header className="header">
            <a href="#home" className="active">
                <img className="img2" src={Avatar} alt="Harsh Padiyar Avatar" />
            </a>

            {/* Menu Button */}
            <button className="menu-toggle" onClick={toggleMenu}>
                ☰
            </button>

            {/* Navbar */}
            <nav className={`navbar ${menuOpen ? "open" : ""}`}>
                {navLinks.map((link) => (
                    <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => handleMenuClick(e, link.id)}
                    >
                        <span className="nav-icon">{link.icon}</span>
                        {link.label}
                    </a>
                ))}
            </nav>

            {/* Dark Mode Toggle */}
            <button className="theme-toggle" onClick={toggleDarkMode}>
                <img
                    src={darkMode ? SunIcon : MoonIcon}
                    alt={darkMode ? "Light Mode" : "Dark Mode"}
                    className="theme-icon"
                />
            </button>
        </header>
    );
};

export default Navbar;

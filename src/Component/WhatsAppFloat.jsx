import React, { useState, useEffect } from "react";
import "../Component/WhatsAppFloat.css";

const WhatsAppFloat = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    
    // Show immediately on mount for testing
    setIsVisible(true);
    
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = "918305015134";
    const message = "Hi Harsh! I came across your portfolio and would like to connect.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  if (!isVisible) return null;

  return (
    <div className="whatsapp-float-container">
      <button
        className="whatsapp-button"
        onClick={handleWhatsAppClick}
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          className="whatsapp-icon"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 8.18-2.145c2.339 1.358 5.011 2.073 7.82 2.073 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.455c-2.421 0-4.794-0.653-6.895-1.882l-0.496-0.292-5.151 1.351 1.379-5.126-0.321-0.514c-1.344-2.142-2.053-4.611-2.053-7.147 0-7.39 6.011-13.4 13.4-13.4s13.4 6.011 13.4 13.4-6.011 13.4-13.4 13.4zM22.746 19.24c-0.394-0.197-2.331-1.149-2.691-1.281s-0.623-0.197-0.886 0.197c-0.262 0.394-1.016 1.281-1.246 1.544s-0.459 0.295-0.853 0.098c-0.394-0.197-1.664-0.613-3.169-1.955-1.171-1.045-1.962-2.336-2.192-2.73s-0.025-0.607 0.173-0.804c0.177-0.177 0.394-0.459 0.591-0.689s0.262-0.394 0.394-0.656c0.131-0.262 0.066-0.492-0.033-0.689s-0.886-2.135-1.213-2.925c-0.32-0.77-0.647-0.665-0.886-0.677-0.229-0.011-0.492-0.013-0.754-0.013s-0.689 0.098-1.049 0.492c-0.361 0.394-1.378 1.346-1.378 3.285s1.411 3.809 1.607 4.071c0.197 0.262 2.772 4.233 6.719 5.934 0.939 0.406 1.673 0.648 2.245 0.829 0.946 0.3 1.805 0.258 2.486 0.157 0.759-0.113 2.331-0.953 2.659-1.873s0.328-1.709 0.229-1.873c-0.098-0.164-0.361-0.262-0.754-0.459z"
            fill="currentColor"
          />
        </svg>
        <span className="pulse-ring"></span>
        <span className="pulse-ring pulse-ring-delayed"></span>
      </button>
    </div>
  );
};

export default WhatsAppFloat;
import React, { useState } from "react";
import "./Navbar.css";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        Pawan.
      </a>

      <div
        className={`hamburger ${isOpen ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
        <li className="nav-item">
          <a href="#home" className="nav-link" onClick={toggleMenu}>
            Home
          </a>
        </li>
        <li className="nav-item">
          <a href="#about" className="nav-link" onClick={toggleMenu}>
            About
          </a>
        </li>
        <li className="nav-item">
          <a href="#skills" className="nav-link" onClick={toggleMenu}>
            skills
          </a>
        </li>
        <li className="nav-item">
          <a href="#work" className="nav-link" onClick={toggleMenu}>
            Work
          </a>
        </li>
        <li className="nav-item">
          <a href="#contact" className="nav-link" onClick={toggleMenu}>
            Contact
          </a>
        </li>
        <li className="nav-item">
          <a
            href="https://drive.google.com/file/d/1J2qkX3FejttGHL5q2DRG0MY5DdWpXjNu/view"
            className="nav-link"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: "1px solid var(--accent)", // Updated variable usage
              padding: "8px 16px",
              borderRadius: "4px",
            }}
          >
            Resume
          </a>
        </li>
        <li className="nav-item">
            <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

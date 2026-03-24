import React, { useState } from "react";
import "./Navber.css";
import logo from "../assets/logo3.jpg";
import logopic from "../assets/logopic1.png"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
 
  const navigate = useNavigate();
  const goToContact = () => {
    navigate("/contact")
  }


  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        {/* Left: Logo */}
        <div className="logo">
          <img src={logopic} alt="Logo" />
        </div>

        {/* Hamburger Icon (Mobile) */}
        <div
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Center: Nav Links */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>

          {/* Dropdown */}
          <div
            className="dropdown"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <a href="#services" className="dropdown-toggle">
              Services <span className="arrow"><i class="ri-arrow-down-s-fill"></i></span>
            </a>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <a href="#service1">Molecular Diagnostics</a>
                <a href="#service2">PCR Testing</a>
                <a href="#service3">Blood Analysis</a>
                <a href="#service4">Covid Screening</a>
                <a href="#service5">DNA Sequencing</a>
              </div>
            )}
          </div>
         <Link to="/gallery">Gallery</Link>
          <a href="#portfolio">Portfolio</a>
        </nav>

        {/* Right: Buttons */}
        <div className="nav-buttons">
          <button className="btn contact-btn" onClick={goToContact}>Contact Us</button>
          <button className="btn quote-btn">Get Quote</button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

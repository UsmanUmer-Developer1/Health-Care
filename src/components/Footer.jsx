import React from 'react'
import './Footer.css';

const Footer = () => {
  return (
    <div>
      <footer className="footer">
  <div className="footer-container">
    {/* Logo / About */}
    <div className="footer-section">
      <h2 className="footer-logo">Health & Wealth</h2>
      <p>
        We are dedicated to providing high-quality diagnostic and healthcare
        services to improve the well-being of our patients.
      </p>
    </div>

    {/* Quick Links */}
    <div className="footer-section">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Team</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

    {/* Contact Info */}
    <div className="footer-section">
      <h3>Contact Us</h3>
      <p><i className="fas fa-map-marker-alt"></i> 123 Health Street, Lahore, Pakistan</p>
      <p><i className="fas fa-phone-alt"></i> +92 321 4567890</p>
      <p><i className="fas fa-envelope"></i> info@healthwealth.com</p>

      <div className="footer-social">
        <a href="#"><i className="fab fa-facebook-f"></i></a>
        <a href="#"><i className="fab fa-linkedin-in"></i></a>
        <a href="#"><i className="fab fa-instagram"></i></a>
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2025 Health & Wealth. All Rights Reserved.</p>
  </div>
</footer>

    </div>
  )
}

export default Footer

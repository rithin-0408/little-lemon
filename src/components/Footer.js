import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer" id="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-section">
          <div className="footer-logo">Little Lemon</div>
          <p style={{ color: '#aaa', fontSize: '0.9rem', lineHeight: '1.7' }}>
            A family-owned Mediterranean restaurant focused on traditional recipes with a modern twist.
          </p>
        </div>

        <nav className="footer-section" aria-label="Doormat navigation">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><a href="#specials">Menu</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </nav>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+11234567890">+1 (123) 456-7890</a></li>
            <li><a href="mailto:info@littlelemon.com">info@littlelemon.com</a></li>
            <li><a href="#footer">123 Lemon Street, Chicago</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Social Media</h4>
          <ul>
            <li><a href="https://facebook.com" aria-label="Facebook">Facebook</a></li>
            <li><a href="https://instagram.com" aria-label="Instagram">Instagram</a></li>
            <li><a href="https://twitter.com" aria-label="Twitter">Twitter</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

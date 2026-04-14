import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header" role="banner">
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="Little Lemon Home">
          Little <span>Lemon</span>
        </Link>

        <nav aria-label="Main navigation">
          <ul style={{ display: menuOpen ? 'flex' : '' }}>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/booking">Reservations</NavLink></li>
            <li><a href="#specials">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#footer">Contact</a></li>
          </ul>
        </nav>

        <button
          className="hamburger"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}

export default Header;

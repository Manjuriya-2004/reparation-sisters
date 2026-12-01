
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  Heart,
  Mail,
  House,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setAboutOpen(false);
  };

  return (
    <header className="header">
      <nav className="navbar">

        {/* LOGO */}
        <Link href="/" className="brand" onClick={closeMenu}>
          <img src="/images/logo.png" alt="Institute Logo" />

          <div className="brand-text">
            <h2>REPARATION SISTERS</h2>
            <p>OF THE IMMACULATE HEART OF MARY</p>
          </div>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* MENU */}
        <div className={`nav-links ${menuOpen ? "nav-active" : ""}`}>

          {/* HOME */}
          <Link href="/" className="nav-link" onClick={closeMenu}>
            <House size={18} />
            <span>Home</span>
          </Link>

          {/* ABOUT */}
          <div className="about-dropdown-wrapper">

            <button
              className="nav-link about-btn"
              onClick={() => setAboutOpen(!aboutOpen)}
              type="button"
            >
              <span>About Us</span>
              <ChevronDown
                size={16}
                className={aboutOpen ? "rotate-icon" : ""}
              />
            </button>

            <div
              className={`about-dropdown ${
                aboutOpen ? "dropdown-active" : ""
              }`}
            >
              <Link href="/#charism" onClick={closeMenu}>
                Our Charism
              </Link>

              <Link href="/#history" onClick={closeMenu}>
                History
              </Link>

              <Link href="/#shepherds" onClick={closeMenu}>
                Three Shepherds
              </Link>

              <Link href="/#prayer" onClick={closeMenu}>
                Prayer
              </Link>

              <Link href="/#penance" onClick={closeMenu}>
                Life of Penance
              </Link>

              <Link href="/#work" onClick={closeMenu}>
                Manual Work
              </Link>

              <Link href="/#twin-heart" onClick={closeMenu}>
                Twin Hearts
              </Link>

              <Link href="/#vocation" onClick={closeMenu}>
                Vocation
              </Link>
            </div>

          </div>

          {/* SUPPORT */}
          <Link href="/support" className="nav-link" onClick={closeMenu}>
            <Heart size={19} />
            <span>Support Us</span>
          </Link>

          {/* CONTACT */}
          <Link href="/contact" className="nav-link" onClick={closeMenu}>
            <Mail size={19} />
            <span>Contact Us</span>
          </Link>

        </div>

      </nav>
    </header>
  );
}

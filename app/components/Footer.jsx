import React from "react";
import {
  FaHeart,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone
} from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">

      {/* FOOTER MAIN CONTENT */}
      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">

         <img src="/images/logo.png" alt="Reparation Sisters Logo" />

          <h2>Reparation Sisters</h2>

          <p className="footer-subtitle">
            Of the Immaculate Heart of Mary
          </p>

          <p className="footer-description">
            A life dedicated to prayer, sacrifice and reparation
            through the Immaculate Heart of Mary.
          </p>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/#about">About Us</a>
          <a href="/support">Support Us</a>
          <a href="/contact">Contact Us</a>

        </div>

        {/* CONTACT */}
        <div className="footer-contact">

  <h3>Contact Us</h3>

  {/* ADDRESS */}
  <p>
    <FaMapMarkerAlt className="footer-icon" />
    <span>
      Reparation Sisters of the Immaculate Heart of Mary
      <br />
      No. 18, Ravisankar Nagar Extension
      <br />
      K. T. C. Nagar, Palayamkottai
      <br />
      Tirunelveli - 627011
    </span>
  </p>

  {/* EMAIL */}
  <p>
    <FaEnvelope className="footer-icon" />
    <span>
      <a href="mailto:reparationsistersimhmary@gmail.com">
        reparationsistersimhmary@gmail.com
      </a>
    </span>
  </p>

  {/* PHONE */}
  <p>
    <FaPhone className="footer-icon" />
    <span>
      <a href="tel:+91 9698124004">
        +91 9698124004
      </a>
    </span>
  </p>

</div>

        {/* PRAYER */}
        <div className="footer-prayer">

          <h3>In Prayer</h3>

          <p>
            We remember our benefactors and all those who seek
            our prayers in the loving Heart of Jesus and Mary.
          </p>

          <div className="footer-heart">

            <FaHeart />

            <span>United in Prayer</span>

          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">

        <p>
         © 2026 Reparation Sisters
          of the Immaculate Heart of Mary. All rights reserved.
        </p>

        <p className="footer-made">
          Made with <FaHeart /> in devotion
        </p>

      </div>

    </footer>
  );
}
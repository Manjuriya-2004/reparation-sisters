
import Navbar from "./components/navbar";
import {
  BookOpen,
  Heart,
  Mail,
  ArrowRight,
  PlayCircle,
  Crown,
} from "lucide-react";

import AboutSections from "./components/about-sections";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="home-page" id="home">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-overlay"></div>

        <div className="hero-container">

          {/* MARY IMAGE */}
          <div className="hero-image-container">

            <div className="mary-image-frame">
              <img
                src="/images/mary-hero.png"
                alt="Blessed Virgin Mary"
                className="mary-image"
              />
            </div>

            <div className="hero-image-glow"></div>

          </div>

          {/* HERO CONTENT */}
          <div className="hero-content">

            <div className="hero-symbol">
              <span className="symbol-line"></span>
              <Crown size={36} />
              <span className="symbol-line"></span>
            </div>

            <p className="hero-eyebrow">
              A CONSECRATED RELIGIOUS INSTITUTE
            </p>

            <h1>
              A Life of Prayer,
              <br />
              Sacrifice and
              <br />
              <span>Reparation</span>
            </h1>

            <p className="hero-description">
              Through the Immaculate Heart of Mary, we dedicate
              our lives to love, to make reparation, and to console
              the Hearts of Jesus and Mary for the glory of God
              and the salvation of souls.
            </p>

            {/* BUTTONS */}
            <div className="hero-buttons">

              <a href="#about" className="primary-button">
                <BookOpen size={21} />
                Discover Our Life
                <ArrowRight size={20} />
              </a>

              <a href="#charism" className="secondary-button">
                <PlayCircle size={21} />
                Our Charism
              </a>

            </div>

          </div>

        </div>

        {/* QUICK LINKS */}
        <div className="quick-links">

          <a href="#about" className="glass-card">

            <div className="card-icon">
              <BookOpen size={34} />
            </div>

            <div className="card-content">
              <h3>About Us</h3>

              <p>
                Our life, charism and history in
                the spirit of Fatima.
              </p>
            </div>

            <div className="card-arrow">
              <ArrowRight size={20} />
            </div>

          </a>

          <a href="/support" className="glass-card">

            <div className="card-icon">
              <Heart size={35} />
            </div>

            <div className="card-content">
              <h3>Support Us</h3>

              <p>
                Help us continue our mission
                of prayer and reparation.
              </p>
            </div>

            <div className="card-arrow">
              <ArrowRight size={20} />
            </div>

          </a>

          <a href="/contact" className="glass-card">

            <div className="card-icon">
              <Mail size={34} />
            </div>

            <div className="card-content">
              <h3>Contact Us</h3>

              <p>
                Connect with our community
                and vocation.
              </p>
            </div>

            <div className="card-arrow">
              <ArrowRight size={20} />
            </div>

          </a>

        </div>

      </section>

      {/* ABOUT US SECTIONS
          Charism, History and other sections
          are maintained inside AboutSections.
      */}
      <AboutSections />

      {/* FOOTER */}
      <Footer />

    </main>
  );
}

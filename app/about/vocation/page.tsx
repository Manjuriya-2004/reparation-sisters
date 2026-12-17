
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

export default function VocationPage() {
  return (
    <main className="home-page">
      <Navbar />

      <div className="about-sections">

        {/* VOCATION */}
        <section className="vocation-section" id="vocation">

          <div className="vocation-image">
            <img
              src="/images/vocation.png"
              alt="Religious vocation"
            />
          </div>

          <div className="vocation-content">

            <h2>
              A Call to
              <span> Consecrated Life</span>
            </h2>

            <blockquote>
              “What are you doing? The Hearts of Jesus and Mary
              have designs of mercy on you.”
              <small>— The Angel of Peace, Fatima</small>
            </blockquote>

            <blockquote>
              “Are you willing to offer yourselves to God
              in reparation for the sins by which He is offended
              and for the conversion of sinners?”
              <small>— Our Lady of Fatima</small>
            </blockquote>

            <p>
              The best way to discern whether religious life
              may be your vocation is to “Come and See.”
            </p>

            <h3>Eligibility</h3>

            <ul className="eligibility-list">
              <li>Unmarried.</li>
              <li>Between 18 and 35 years of age.</li>
              <li>In good physical and mental health.</li>
            </ul>

            <p>
              Young women who feel called to offer themselves
              entirely to Our Divine Lord Jesus Christ through
              the Immaculate Heart of Mary, dedicating their
              lives to reparation to the Most Sacred Hearts
              of Jesus and Mary, are warmly invited to contact
              the Mother Superior of our Institute at the
              address provided on our Contact Us page.
            </p>

            <a href="/contact" className="vocation-button">
              Contact Us
            </a>

          </div>

        </section>

      </div>

      <Footer />
    </main>
  );
}

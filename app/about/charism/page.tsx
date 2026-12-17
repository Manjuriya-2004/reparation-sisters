
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

export default function CharismPage() {
  return (
    <main className="home-page">
      <Navbar />

      <div className="about-sections">

        {/* ABOUT INTRO / CHARISM */}
        <section className="about-intro-section" id="about">

          <div className="section-heading">
            <span className="section-label"></span>

            <h2>
              A Life Offered Through
              the Immaculate Heart
            </h2>

            <p></p>
          </div>

          <div className="charism-layout">

            <div className="charism-image">
              <img
                src="/images/charism.png"
                alt="Immaculate Heart of Mary"
              />
            </div>

            <div className="charism-glass" id="charism">

              <h3>Our Charism</h3>

              <p>
                The Immaculate Heart of Mary, united in a profound
                and maternal love with the Sacred Heart of her beloved
                Son, shared in His sufferings and Passion.
              </p>

              <p>
                In response to her appeal at Fatima,
                “At least you try to console Me,” we dedicate our
                lives to love and make reparation to her Immaculate
                Heart through prayer and penance.
              </p>

              <p>
                Following the example of the three shepherd children
                of Fatima, who willingly offered to God the sufferings
                He permitted them to endure, we too offer our daily
                trials and sufferings in reparation for the sins that
                offend Him and as a supplication for the conversion
                of sinners.
              </p>

              <p className="charism-highlight">
                Our deepest desire is to console the Hearts of Jesus
                and Mary and to offer our whole lives for the glory
                of God and the salvation of souls.
              </p>

            </div>
          </div>
        </section>

      </div>

      <Footer />
    </main>
  );
}

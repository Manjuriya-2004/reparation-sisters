
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

export default function PrayerPage() {
  return (
    <main className="home-page">
      <Navbar />

      <div className="about-sections">
        <section className="life-section" id="prayer">

          <div className="section-heading">
            <h2>OUR LIFE – PRAYER AND PENANCE</h2>
            <h3>OUR LIFE OF PRAYER</h3>
            <p>
              Prayer is the principal apostolate of our religious life.
            </p>
          </div>

          {/* HOLY SACRIFICE OF THE MASS */}
          <div className="life-layout">
            <div className="life-image">
              <img
                src="/images/prayerhollymass.png"
                alt="Holy Sacrifice of the Mass"
              />
            </div>

            <div className="life-content">
              <blockquote>
                “No greater glory can be given to God than the
                celebration of this sacrifice, wherein God Himself
                is the Victim.”
                <small>— Dom Prosper Guéranger</small>
              </blockquote>

              <p>
                The Holy Sacrifice of the Mass holds the central place
                in our spiritual life and is the focal point of each day.
                United with Our Lord's Sacrifice upon the altar, we
                seek to make our entire religious life a continual
                act of reparation.
              </p>
            </div>
          </div>

          {/* DIVINE OFFICE */}
          <div className="life-layout reverse-life">
            <div className="life-content">
              <h3>
                “The Divine Office – Vox Sponsae (The Voice of the Bride)”
                – Dom Marmion
              </h3>

              <p>
                Our community builds each day around the sacred hours
                of the Divine Office, prayed together. Throughout the
                day, we gather eight times for prayer: Matins, Lauds,
                Prime, Terce, Sext, None, Vespers and Compline.
              </p>

              <p>
                Through the Psalms, hymns and canticles, we unite our
                voices with the universal Church, offering adoration,
                thanksgiving and praise to the Eternal Father through
                Jesus Christ. Following the traditional arrangement
                of the Divine Office, we pray the entire Psalter of
                150 Psalms throughout the week. We sing the Psalms
                antiphonally, with the two sides of the choir
                alternating in praise of God, imitating the heavenly
                choirs in their unceasing worship.
              </p>
            </div>

            <div className="life-image">
              <img
                src="/images/prayerhollymass1.png"
                alt="Sisters praying the Divine Office"
              />
            </div>
          </div>

          {/* MEDITATION AND REPARATION */}
          <div className="life-layout">
            <div className="life-image">
  <img
    src="/images/prayerhollymass2.png"
    alt="Prayer and meditation in the chapel"
  />
</div>

            <div className="life-content">
              <p>
                Each day, we devote an hour to meditation, seeking
                to deepen our union with God and to grow in the
                spirit of prayer and reparation.
              </p>

              <p>
                In a particular spirit of reparation for our own
                offences and for the sins of mankind against the
                Most Sacred Hearts of Our Divine Lord and His
                Holy Mother, we observe the First Friday devotions
                in honour of the Sacred Heart of Jesus, including
                a Midnight Reparatory Holy Hour, and the First
                Saturday devotions in honour of the Immaculate
                Heart of Mary.
              </p>
            </div>
          </div>

        </section>
      </div>

      <Footer />
    </main>
  );
}

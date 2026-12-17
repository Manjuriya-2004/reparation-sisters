
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

export default function LifeOfPenancePage() {
  return (
    <main className="home-page">
      <Navbar />

      <div className="about-sections">

        {/* PENANCE */}
        <section className="life-section reverse-life" id="penance">

          <div className="life-layout">

            {/* LEFT COLUMN - IMAGE + REPARATION POINTS */}
            <div className="life-left-column">

              <div className="life-image">
                <img
                  src="/images/PENANCE.png"
                  alt="Life of penance and reparation"
                />
              </div>

              {/* REPARATION POINTS BELOW IMAGE */}
              <div className="reparation-points-section">

                <h3>In Reparation For</h3>

                <ol className="reparation-list">

                  <li>
                    Blasphemies against Her Immaculate Conception.
                  </li>

                  <li>
                    Blasphemies against Her Perpetual Virginity.
                  </li>

                  <li>
                    Blasphemies against Her Divine Maternity.
                  </li>

                  <li>
                    Those who publicly seek to implant in the hearts
                    of children indifference, contempt and even
                    hatred towards the Immaculate Mother.
                  </li>

                  <li>
                    Those who insult Her directly in Her sacred images.
                  </li>

                  <li>
                    Priests and religious who abandon their vocation.
                  </li>

                  <li>
                    Priests and religious who live in mortal sin.
                  </li>

                  <li>
                    Priests and religious who lose their faith
                    and become enemies of the Church.
                  </li>

                </ol>

              </div>

            </div>

            {/* RIGHT COLUMN - CONTENT */}
            <div className="life-content">

              <h2>
                Life of Penance
                <span> and Reparation</span>
              </h2>

              <blockquote>
                “Are you willing to offer yourselves to God and bear
                all the sufferings He wills to send you, as an act
                of reparation for the sins by which He is offended,
                and of supplication for the conversion of sinners?”

                <small>— Our Lady of Fatima</small>
              </blockquote>

              <p>
                Through penance, we seek to make our hearts a
                dwelling place for God, offering ourselves
                entirely to Him. In this spirit of self-oblation,
                we embrace our vocation as spouses of Our Lord
                Jesus Christ, consecrating our lives to Him
                in love and becoming spiritual mothers of souls
                through prayer and penance.
              </p>

              <p>
                Our consecrated life of poverty, chastity
                and obedience, which we freely embrace,
                is itself a form of penance. Our community,
                in a particular way, lives out the charism
                of penance through fasting on all Saturdays
                and on the days of fast prescribed by the Church.
              </p>

              <p>
                We offer these sacrifices in reparation for
                sins committed against the Sacred Heart
                of Jesus and the Immaculate Heart of Mary.
              </p>

              <p>
                Following the words of St. Paul, we seek to
                “offer our bodies as a living sacrifice”
                (Romans 12:1), in union with Christ,
                our Saviour.
              </p>

            </div>

          </div>

        </section>

      </div>

      <Footer />
    </main>
  );
}

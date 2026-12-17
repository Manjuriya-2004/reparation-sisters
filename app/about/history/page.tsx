
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

export default function HistoryPage() {
  return (
    <main className="home-page">
      <Navbar />

      <div className="about-sections">

        {/* HISTORY */}
        <section className="history-section" id="history">

          <div className="section-heading">
            <span className="section-label"></span>

            <h2>
              Our Foundation
              and History
            </h2>

            <p></p>
          </div>

          {/* 2000 - OUR BEGINNINGS */}
          <div className="history-layout">

            <div className="history-image">
              <img
                src="/images/founder.png"
                alt="Our founder"
              />

              <div className="history-image-caption">
                <h3>Rev. Fr. Antony Xavier</h3>
                <p>Our Founder</p>
              </div>
            </div>

            <div className="history-content">

              <div className="timeline-item">

                <h3>Our Beginnings</h3>

                <p>
                  The origins of the Reparation Sisters of the
                  Immaculate Heart of Mary date back to the year
                  2000, when Rev. Fr. Antony Xavier of the Diocese
                  of Tuticorin began guiding and forming our
                  community in the spirit of Our Lady of Fatima.
                </p>

                <p>
                  Inspired by the messages of Our Lady of Fatima,
                  our spiritual father and founder nurtured in the
                  hearts of the five founding sisters a deep longing
                  to make reparation for the offences and sins
                  committed against the Most Sacred Heart of Jesus
                  and the Immaculate Heart of Mary.
                </p>

                <p>
                  He instilled in them a spirit of prayer, sacrifice
                  and penance, teaching them to offer their lives
                  in reparation for the ingratitude of humanity
                  and for the conversion of sinners.
                </p>

                <p>
                  Through his spiritual instructions, he also taught
                  them about the sufferings of the Hearts of Jesus
                  and Mary caused by sin, particularly the infidelity
                  of those called to serve the Church.
                </p>

                <p>
                  He emphasised the importance of remaining faithful
                  to the traditional Catholic Faith, praying for the
                  consecration of Russia by the Pope in union with
                  all the bishops of the world, and hastening the
                  triumph of the Immaculate Heart of Mary.
                </p>

                <p>
                  Our beloved founder, Rev. Fr. Antony Xavier,
                  passed away on 27 March 2008, leaving behind
                  a spiritual legacy of devotion to the Hearts
                  of Jesus and Mary and a life dedicated to prayer
                  and reparation.
                </p>

              </div>
            </div>
          </div>

          {/* 2013 - ECCLESIASTICAL RECOGNITION */}
          <div className="history-layout reverse-history">

            <div className="history-content">

              <div className="timeline-item">

                <h3>Ecclesiastical Recognition</h3>

                <p>
                  Following the passing of our Founder, SSPX priests
                  came forward to support and guide our community
                  in its spiritual needs.
                </p>

                <p>
                  In 2012, we submitted an application to Rev. Fr.
                  Daniel Couture, who was the District Superior
                  of Asia at that time, requesting the recognition
                  and regularisation of our community.
                </p>

                <p>
                  Through the persevering efforts of Rev. Fr.
                  Daniel Couture and by Divine Providence,
                  our community received recognition as a Pious
                  Union from His Excellency Bishop Alphonse
                  de Galarreta on 15 August 2013, the Solemnity
                  of the Assumption of the Blessed Virgin Mary.
                </p>

                <p>
                  On 22 August 2013, the Feast of the Immaculate
                  Heart of Mary, Rev. Fr. Daniel Couture blessed
                  the religious habits of the five founding sisters,
                  who formally entered this religious family.
                </p>

              </div>
            </div>

            <div className="history-image">

              <img
                src="/images/HISTORY.png"
                alt="Ecclesiastical Recognition"
              />

              <div className="history-image-caption">
                <h3>Ecclesiastical Recognition</h3>
                <p>Our Religious Community</p>
              </div>

            </div>
          </div>

          {/* 2022 - RELIGIOUS INSTITUTE */}
          <div className="history-layout">

            <div className="history-image">

              <img
                src="/images/religious.png"
                alt="Religious Institute"
              />

              <div className="history-image-caption">
                <h3>Religious Institute</h3>
                <p>Canonical Approval</p>
              </div>

            </div>

            <div className="history-content">

              <div className="timeline-item">

                <p>
                  In July 2022, our Institute received canonical
                  approval as a Religious Institute from His
                  Excellency Bishop Alphonse de Galarreta.
                  This marked another significant milestone
                  in the history and development of our community.
                </p>

                <p>
                  With gratitude to Divine Providence, we continue
                  our vocation, seeking to remain faithful to the
                  spiritual heritage entrusted to us: reparation
                  to the Immaculate Heart of Mary, the consolation
                  of the Sacred Heart of Jesus, and the salvation
                  of souls.
                </p>

                <p>
                  We remain deeply grateful to the superiors
                  and priests of the SSPX for their continued
                  spiritual support and guidance, in spite
                  of their multiple apostolic works.
                </p>

              </div>
            </div>
          </div>

        </section>

      </div>

      <Footer />
    </main>
  );
}

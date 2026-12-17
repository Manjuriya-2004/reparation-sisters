
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

export default function ManualWorkPage() {
  const manualImages = [
    "/images/manual-work.png",
    "/images/manual-work1.png",
    "/images/manualwork2.png",
    "/images/manualwork3.png",
    "/images/manualwork4.png",
    "/images/manualwork5.png",
    "/images/manualwork6.png",
    "/images/manualwork7.png",
    "/images/manualwork8.png",
  ];

  return (
    <main className="home-page">
      <Navbar />

      <div className="about-sections">

        {/* MANUAL WORK */}
        <section className="life-section" id="work">

          <div className="life-layout">

            <div className="life-image">
              <img
                src="/images/HOLY FAMILY.png"
                alt="Sisters engaged in manual work"
              />
            </div>

            <div className="life-content">

              <span className="section-label"></span>

              <h2>
                Manual
                <span> Labour</span>
              </h2>

              <p>
                The Holy Family sanctified human labour through
                their daily work. Our Lord Jesus Christ, together
                with the Blessed Virgin Mary and St. Joseph,
                teaches us the dignity of humble and diligent work.
              </p>

              <p>
                The sisters follow the example of the Holy Family,
                offering their daily work to God with humility,
                diligence and love. In this way, every task
                becomes an act of prayer and sacrifice to God.
              </p>

              <p>
                The sisters devote themselves to various forms
                of manual labour. Besides the daily tasks of
                maintaining the convent, such as cooking,
                cleaning and gardening, they also make
                scapulars and rosaries, and prepare altar
                linens, altar cloths, albs, surplices and
                sacred vestments for the service of the Mass.
              </p>

              <blockquote>
                “My Jesus, it is for love of Thee, for the
                conversion of sinners, and in reparation for
                the sins committed against the Immaculate
                Heart of Mary.”
                <small>— The prayer taught by Our Lady</small>
              </blockquote>

              <p>
                Like the gentle, continual humming of the bee
                as it goes about its work, may these words
                always remain in the hearts and minds of
                the Reparation Sisters, guiding them in all
                their daily tasks.
              </p>

              <blockquote>
                “The Lord walks among the pots and pans.”
                <small>— St. Teresa of Avila</small>
              </blockquote>

            </div>

          </div>

          {/* MANUAL WORK AUTO SCROLL GALLERY */}
          <div className="manual-gallery-slider">

            <div className="manual-gallery-track">

              {manualImages.concat(manualImages).map(
                (image, index) => (
                  <div
                    className="manual-gallery-item"
                    key={index}
                  >
                    <img
                      src={image}
                      alt={`Manual work ${index % 9 + 1}`}
                    />
                  </div>
                )
              )}

            </div>

          </div>

        </section>

      </div>

      <Footer />
    </main>
  );
}

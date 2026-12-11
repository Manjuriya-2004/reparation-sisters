
import Navbar from "./components/navbar";
import { ArrowRight } from "lucide-react";

import AboutSections from "./components/about-sections";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="home-page" id="home">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero-section redesigned-hero">

        <div className="redesigned-hero-overlay"></div>

        {/* RIGHT SIDE CONTENT BOX */}
        <div className="redesigned-hero-container">

          <div className="redesigned-hero-content">

            {/* <div className="redesigned-hero-symbol">
              <span></span>
              <span></span>
            </div> */}

            {/* <p className="redesigned-hero-eyebrow">
              A CONSECRATED RELIGIOUS INSTITUTE
            </p> */}

            <h1>
              A Life of Prayer,
              <br />
              Sacrifice and
              <br />
              <span>Reparation</span>
            </h1>

            <p className="redesigned-hero-description">
              Through the Immaculate Heart of Mary, we dedicate
              our lives to love, to make reparation, and to console
              the Hearts of Jesus and Mary for the glory of God
              and the salvation of souls.
            </p>

            {/* BUTTONS */}
            <div className="redesigned-hero-buttons">

              <a href="#about" className="primary-button">
                Discover Our Life
                <ArrowRight size={20} />
              </a>

              <a href="#charism" className="secondary-button">
                Our Charism
              </a>

            </div>

          </div>

        </div>

        {/* QUICK LINKS */}
        {/* <div className="quick-links redesigned-quick-links">

          <a href="#about" className="glass-card">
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

        </div> */}

      </section>

      {/* ABOUT SECTIONS 
      <AboutSections />*/}


      <section className="shepherd-section" id="shepherds">

        <div className="section-heading">
         
          <h2>
            The Three
            <span> Shepherd Children</span>
          </h2>

          
        </div>

        <div className="shepherd-layout">

          <div className="shepherd-image">
            <img
              src="/images/3shephredsnew.png"
              alt="Three shepherd children of Fatima"
            />
          </div>

          <div className="shepherd-glass">

          

            <h3>Souls of Prayer and Sacrifice</h3>

            <p>
              We seek to follow the example of the three shepherd
              children of Fatima, becoming souls of prayer and
              sacrifice, making reparation for sins and bringing
              consolation to the Sacred Heart of Jesus and the
              Immaculate Heart of Mary.
            </p>

          </div>

        </div>

      </section>
      {/* PRAYER */}
      <section className="life-section" id="prayer">

        <div className="life-layout">

          <div className="life-image">
            <img
              src="/images/DIVINE OFFICE.png"
              alt="Sisters in prayer"
            />
          </div>

          <div className="life-content">

            <span className="section-label"></span>

            <h2>
              Our Life
              <span> of Prayer</span>
            </h2>

           

            <p>
              Prayer is the principal apostolate of our religious
              life. The Holy Sacrifice of the Mass holds the
              central place in our spiritual life and is the
              focal point of each day. United with Our Lord's
              Sacrifice upon the altar, we seek to make our
              entire religious life a continual act of reparation.
            </p>



            <h3>The Divine Office</h3>

            <p>
              Our community builds each day around the sacred
              hours of the Divine Office, prayed together.
              Throughout the day, we gather eight times for
              prayer: Matins, Lauds, Prime, Terce, Sext,
              None, Vespers and Compline.
            </p>

            <p>
              Through the Psalms, hymns and canticles, we unite
              our voices with the universal Church, offering
              adoration, thanksgiving and praise to the Eternal
              Father through Jesus Christ.
            </p>

            <p>
              Following the traditional arrangement of the
              Divine Office, we pray the entire Psalter of
              150 Psalms throughout the week. We sing the
              Psalms antiphonally, with the two sides of the
              choir alternating in praise of God, imitating
              the heavenly choirs in their unceasing worship.
            </p>

            <p>
              Each day, we devote an hour to meditation,
              seeking to deepen our union with God and
              to grow in the spirit of prayer and reparation.
            </p>

            <p>
              In a particular spirit of reparation for our
              own offences and for the sins of mankind
              against the Most Sacred Hearts of Our Divine
              Lord and His Holy Mother, we observe the
              First Friday devotions in honour of the
              Sacred Heart of Jesus, including a Midnight
              Reparatory Holy Hour, and the First Saturday
              devotions in honour of the Immaculate Heart
              of Mary.
            </p>


             <blockquote>
              “No greater glory can be given to God than the
              celebration of this sacrifice, wherein God Himself
              is the Victim.”
              <small>— Dom Prosper Guéranger</small>
            </blockquote>

          </div>

        </div>

      </section>
       {/* TWIN HEARTS */}
      <section className="twin-heart-section" id="twin-heart">

        <div className="twin-heart-image">
          <img
            src="/images/twin hearts.png"
            alt="Sacred Heart of Jesus and Immaculate Heart of Mary"
          />
        </div>

        <div className="twin-heart-content">

          <span className="section-label">
            OUR SPIRITUAL DEVOTION
          </span>

          <h2>
            The Two Hearts
            <span> of Love</span>
          </h2>

          <p>
            Our lives are offered in love and reparation
            to the Most Sacred Heart of Jesus and the
            Immaculate Heart of Mary.
          </p>

          <p>
            Through prayer, sacrifice and our daily
            offerings, we desire to console their Hearts
            and bring souls closer to God.
          </p>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}

import Link from "next/link";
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
      {/* HERO SECTION */}
<section className="hero-section website-hero">
  <img
    src="/images/WEBSITE.png"
    alt="Immaculate Heart of Mary"
    className="website-hero-image"
  />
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

{/* PRAYER REQUESTS SECTION */}

{/* PRAYER SECTION */}
{/* PRAYER REQUEST SECTION */}
<section className="prayer-section" id="prayer">

  {/* LEFT SIDE - CLICKABLE IMAGE */}
  <div className="prayer-image">
    <Link href="/contact">
      <img
        src="/images/angel12.png"
        alt="Angel Prayer Requests"
      />
    </Link>
  </div>

  {/* RIGHT SIDE - CONTENT */}
  <div className="prayer-content">

    <h2>Prayer Requests</h2>

    <p>
      Prayer is a beautiful way to bring our intentions
      before God. We warmly invite you to share your
      prayer requests with our community. Our sisters
      will remember your intentions in their daily prayers.
    </p>

    <Link href="/contact" className="prayer-contact-link">
      Send Your Prayer Request
      <ArrowRight size={18} />
    </Link>

  </div>

</section>



      {/* <section className="life-section" id="prayer">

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

      </section> */}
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

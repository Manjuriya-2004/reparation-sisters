import {
  Heart,
  Sparkles,
} from "lucide-react";

export default function AboutSections() {
  return (
    <div className="about-sections">

      {/* ABOUT INTRO / CHARISM */}
      <section className="about-intro-section" id="about">

        <div className="section-heading">
          <span className="section-label">OUR MISSION</span>
          <h2>
            A Life Offered Through
            <span> the Immaculate Heart</span>
          </h2>
          <p>
            Love, prayer, sacrifice and reparation for the glory of God
            and the salvation of souls.
          </p>
        </div>

        <div className="charism-layout">

          <div className="charism-image">
            <img
              src="/images/charism.png"
              alt="Immaculate Heart of Mary"
            />
          </div>

          <div className="charism-glass" id="charism">

            <div className="about-icon">
              <Heart size={30} />
            </div>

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


      {/* HISTORY */}
      <section className="history-section" id="history">

        <div className="section-heading">
          <span className="section-label">OUR JOURNEY</span>

          <h2>
            Our Foundation
            <span> and History</span>
          </h2>

          <p>
            A journey of Divine Providence, prayer and faithful dedication.
          </p>
        </div>


        {/* 2000 - OUR BEGINNINGS */}
        <div className="history-layout">

          {/* LEFT IMAGE */}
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

          {/* RIGHT CONTENT */}
          <div className="history-content">

            <div className="timeline-item">

              <span className="timeline-year">2000</span>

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

          {/* LEFT CONTENT */}
          <div className="history-content">

            <div className="timeline-item">

              <span className="timeline-year">2013</span>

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

          {/* RIGHT IMAGE */}
          <div className="history-image">

            <img
              src="/images/recognition.png"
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

          {/* LEFT IMAGE */}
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

          {/* RIGHT CONTENT */}
          <div className="history-content">

            <div className="timeline-item">

              <span className="timeline-year">2022</span>

              <h3>Religious Institute</h3>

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


      {/* THREE SHEPHERDS */}
      <section className="shepherd-section" id="shepherds">

        <div className="section-heading">
          <span className="section-label">THE EXAMPLE OF FATIMA</span>

          <h2>
            The Three
            <span> Shepherd Children</span>
          </h2>

          <p>
            Following the words and example of the children of Fatima,
            we seek to become souls of prayer and sacrifice.
          </p>
        </div>

        <div className="shepherd-layout">

          <div className="shepherd-image">
            <img
              src="/images/three-shepherds.png"
              alt="Three shepherd children of Fatima"
            />
          </div>

          <div className="shepherd-glass">

            <div className="about-icon">
              <Sparkles size={30} />
            </div>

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
              src="/images/prayer.png"
              alt="Sisters in prayer"
            />
          </div>

          <div className="life-content">

            <span className="section-label">OUR DAILY LIFE</span>

            <h2>
              Our Life
              <span> of Prayer</span>
            </h2>

            <blockquote>
              “No greater glory can be given to God than the
              celebration of this sacrifice, wherein God Himself
              is the Victim.”
              <small>— Dom Prosper Guéranger</small>
            </blockquote>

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

          </div>

        </div>

      </section>


      {/* PENANCE */}
      <section className="life-section reverse-life" id="penance">

        <div className="life-layout">

          <div className="life-image">
            <img
              src="/images/penance.png"
              alt="Life of penance and reparation"
            />
          </div>

          <div className="life-content">

            <span className="section-label">A LIFE OF SACRIFICE</span>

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

            <h3>In Reparation For</h3>

            <ol className="reparation-list">

              <li>Blasphemies against Her Immaculate Conception.</li>

              <li>Blasphemies against Her Perpetual Virginity.</li>

              <li>Blasphemies against Her Divine Maternity.</li>

              <li>
                Those who publicly seek to implant in the hearts
                of children indifference, contempt and even
                hatred towards the Immaculate Mother.
              </li>

              <li>
                Those who insult Her directly in Her sacred images.
              </li>

              <li>Priests and religious who abandon their vocation.</li>

              <li>Priests and religious who live in mortal sin.</li>

              <li>
                Priests and religious who lose their faith
                and become enemies of the Church.
              </li>

            </ol>

            <p>
              Following the words of St. Paul, we seek to
              “offer our bodies as a living sacrifice”
              (Romans 12:1), in union with Christ,
              our Saviour.
            </p>

          </div>

        </div>

      </section>


      {/* MANUAL WORK */}
      <section className="life-section" id="work">

        <div className="life-layout">

          <div className="life-image">
            <img
              src="/images/manual-work.png"
              alt="Sisters engaged in manual work"
            />
          </div>

          <div className="life-content">

            <span className="section-label">WORK OFFERED TO GOD</span>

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

      </section>


      {/* TWIN HEARTS */}
      <section className="twin-heart-section" id="twin-heart">

        <div className="twin-heart-image">
          <img
            src="/images/twin-hearts.png"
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


      {/* VOCATION */}
      <section className="vocation-section" id="vocation">

        <div className="vocation-image">
          <img
            src="/images/vocation.png"
            alt="Religious vocation"
          />
        </div>

        <div className="vocation-content">

          <span className="section-label">
            COME AND SEE
          </span>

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

          <p className="vocation-highlight">
            Come let us remove the thorns from the
            Immaculate Heart of Mary through our lives
            of prayer and sacrifice.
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

          <a href="#contact" className="vocation-button">
            Contact Our Institute
          </a>

        </div>

      </section>

    </div>
  );
}
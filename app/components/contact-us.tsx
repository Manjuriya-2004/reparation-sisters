import {
  Mail,
  Phone,
  MapPin,
  Heart,
} from "lucide-react";

export default function ContactUs() {
  return (
    <section className="contact-us-section" id="contact">

      <div className="contact-us-heading">
        <span className="contact-us-label">
          GET IN TOUCH
        </span>

        <h1>
          Contact
          <span> Us</span>
        </h1>

        <p>
          We welcome your enquiries, prayer requests, correspondence,
          and requests for further information about our religious
          institute and vocation.
        </p>
      </div>

      <div className="contact-us-layout">

        {/* LEFT CONTACT CARD */}
        <div className="contact-us-card">

          <div className="contact-prioress">
            <h2>Sr. Maria Felicita</h2>
            <span>Mother Prioress</span>

            <p>
              Reparation Sisters of the Immaculate Heart of Mary
            </p>
          </div>

          {/* ADDRESS */}
          <div className="contact-detail">

            <div className="contact-detail-icon">
              <MapPin size={24} />
            </div>

            <div className="contact-detail-content">
              <h3>Postal Address</h3>

              <p>
                Reparation Sisters of the Immaculate Heart of Mary
                <br />
                No. 18, Ravisankar Nagar Extension
                <br />
                K. T. C. Nagar
                <br />
                Palayamkottai
                <br />
                Thirunelveli – 627011
              </p>
            </div>

          </div>

          {/* PHONE */}
          <div className="contact-detail">

            <div className="contact-detail-icon">
              <Phone size={24} />
            </div>

            <div className="contact-detail-content">
              <h3>Mobile No.</h3>

              <a href="tel:+919698124004">
                +91 9698124004
              </a>
            </div>

          </div>

          {/* EMAIL */}
          <div className="contact-detail">

            <div className="contact-detail-icon">
              <Mail size={24} />
            </div>

            <div className="contact-detail-content">
              <h3>Email</h3>

              <a href="mailto:reparationsistersimhmary@gmail.com">
                reparationsistersimhmary@gmail.com
              </a>
            </div>

          </div>

        </div>

        {/* RIGHT MESSAGE CARD */}
        <div className="contact-message-card">

          <div className="contact-message-icon">
            <Heart size={30} />
          </div>

          <h2>
            We are here
            <span> to welcome you</span>
          </h2>

          <p>
            Whether you wish to learn more about our religious life,
            request prayers, or write to our community, we would be
            happy to hear from you.
          </p>

          <p>
            May the Immaculate Heart of Mary guide you
            and bring you closer to Our Lord Jesus Christ.
          </p>

          <div className="contact-message-quote">
            <span>
              With prayerful greetings and blessings.
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}
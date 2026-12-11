// import {
//   Mail,
//   Phone,
//   MapPin,
//   Heart,
// } from "lucide-react";

// export default function ContactUs() {
//   return (
//     <section className="contact-us-section" id="contact">

//       <div className="contact-us-heading">
//         <span className="contact-us-label">
//           GET IN TOUCH
//         </span>

//         <h1>
//           Contact
//           <span> Us</span>
//         </h1>

//         <p>
//           We welcome your enquiries, prayer requests, correspondence,
//           and requests for further information about our religious
//           institute and vocation.
//         </p>
//       </div>

//       <div className="contact-us-layout">

//         {/* LEFT CONTACT CARD */}
//         <div className="contact-us-card">

//           <div className="contact-prioress">
//             <h2>Sr. Maria Felicita</h2>
//             <span>Mother Prioress</span>

//             <p>
//               Reparation Sisters of the Immaculate Heart of Mary
//             </p>
//           </div>

//           {/* ADDRESS */}
//           <div className="contact-detail">

//             <div className="contact-detail-icon">
//               <MapPin size={24} />
//             </div>

//             <div className="contact-detail-content">
//               <h3>Postal Address</h3>

//               <p>
//                 Reparation Sisters of the Immaculate Heart of Mary
//                 <br />
//                 No. 18, Ravisankar Nagar Extension
//                 <br />
//                 K. T. C. Nagar
//                 <br />
//                 Palayamkottai
//                 <br />
//                 Thirunelveli – 627011
//               </p>
//             </div>

//           </div>

//           {/* PHONE */}
//           <div className="contact-detail">

//             <div className="contact-detail-icon">
//               <Phone size={24} />
//             </div>

//             <div className="contact-detail-content">
//               <h3>Mobile No.</h3>

//               <a href="tel:+919698124004">
//                 +91 9698124004
//               </a>
//             </div>

//           </div>

//           {/* EMAIL */}
//           <div className="contact-detail">

//             <div className="contact-detail-icon">
//               <Mail size={24} />
//             </div>

//             <div className="contact-detail-content">
//               <h3>Email</h3>

//               <a href="mailto:reparationsistersimhmary@gmail.com">
//                 reparationsistersimhmary@gmail.com
//               </a>
//             </div>

//           </div>

//         </div>

//         {/* RIGHT MESSAGE CARD */}
//         <div className="contact-message-card">

//           <div className="contact-message-icon">
//             <Heart size={30} />
//           </div>

//           <h2>
//             We are here
//             <span> to welcome you</span>
//           </h2>

//           <p>
//             Whether you wish to learn more about our religious life,
//             request prayers, or write to our community, we would be
//             happy to hear from you.
//           </p>

//           <p>
//             May the Immaculate Heart of Mary guide you
//             and bring you closer to Our Lord Jesus Christ.
//           </p>

//           <div className="contact-message-quote">
//             <span>
//               With prayerful greetings and blessings.
//             </span>
//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }






"use client";

import { useState, FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Heart,
  User,
  Send,
  MessageCircle,
  AtSign,
} from "lucide-react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
    setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !phone || !subject || !message) {
      setError("Please fill in all required fields.");
      setSubmitted(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      setSubmitted(false);
      return;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      setSubmitted(false);
      return;
    }

    const whatsappNumber = "919698124004";
    const formattedMessage = [
      "New Contact Form Enquiry",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Subject: ${subject}`,
      `Message: ${message}`,
    ].join("\n");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setError("");
    setWhatsappUrl(url);
    setSubmitted(true);

    const openedWindow = window.open(url, "_blank");
    if (openedWindow) {
      openedWindow.opener = null;
    } else {
      window.location.assign(url);
    }
  };

  return (
    <section className="contact-us-section" id="contact">

      <div className="contact-us-heading">
        <span className="contact-us-label">GET IN TOUCH</span>

        <h1>
          Contact <span>Us</span>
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

          {/* WHATSAPP INFORMATION */}
          <div className="contact-detail">
            <div className="contact-detail-icon">
              <MessageCircle size={24} />
            </div>

            <div className="contact-detail-content">
              <h3>WhatsApp</h3>
              <p>+91 9698124004</p>
            </div>
          </div>

        </div>

        {/* RIGHT CONTACT FORM */}
        <div className="contact-form-card">

          <div className="contact-form-heading">
            <div className="contact-message-icon">
              <Heart size={28} />
            </div>

            <h2>
              Send Us a <span>Message</span>
            </h2>

            <p>
              We would be happy to hear from you.
              Please fill out the form below.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* FULL NAME */}
            <div className="contact-form-group">
              <label htmlFor="name">Full Name *</label>

              <div className="contact-input-wrapper">
                <User size={18} />
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="contact-form-group">
              <label htmlFor="email">Email Address *</label>

              <div className="contact-input-wrapper">
                <AtSign size={18} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* PHONE */}
            <div className="contact-form-group">
              <label htmlFor="phone">Phone Number *</label>

              <div className="contact-input-wrapper">
                <Phone size={18} />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9+\-\s()]{7,20}"
                  title="Please enter a valid phone number"
                  required
                />
              </div>
            </div>

            {/* SUBJECT */}
            <div className="contact-form-group">
              <label htmlFor="subject">Subject *</label>

              <div className="contact-input-wrapper">
                <MessageCircle size={18} />
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Enter message subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* MESSAGE */}
            <div className="contact-form-group">
              <label htmlFor="message">Your Message *</label>

              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="contact-submit-btn"
            >
              <Send size={18} />
              Submit Message
            </button>

            {error && (
              <p className="contact-form-notice" role="alert">
                {error}
              </p>
            )}

            {submitted && (
              <p className="contact-form-notice" role="status">
                WhatsApp is opening with your pre-filled enquiry. Please review
                and click Send in WhatsApp to complete your message.{" "}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "underline", fontWeight: 600 }}
                >
                  Open WhatsApp
                </a>
              </p>
            )}

          </form>

          <div className="contact-form-footer">
            <Heart size={15} />
            <span>
              With prayerful greetings and blessings.
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}

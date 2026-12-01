import { Heart } from "lucide-react";

export default function SupportUs() {
  return (
    <section className="support-us-section" id="support-us">

      <div className="support-us-layout">

        {/* LEFT IMAGE */}
        <div className="support-us-image">
          <img
            src="/images/supportus.png"
            alt="Saint Joseph"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="support-us-content">

          <span className="support-us-label">
            OUR BENEFACTORS
          </span>

          <h2>
            Support
            <span> Our Mission</span>
          </h2>

          <div className="support-us-icon">
            <Heart size={25} />
          </div>

          <p>
            Our Good God knows who you are. Every contribution,
            however small, is known to Him. We remember all our
            benefactors in our prayers and ask Our Lord and Our
            Lady to reward you abundantly.
          </p>

          <p>
            Thank you for considering our financial needs.
            We are grateful for whatever amount you wish
            to contribute.
          </p>

          <div className="support-us-highlight">
            <span>
              Every gift is remembered in our prayers.
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}
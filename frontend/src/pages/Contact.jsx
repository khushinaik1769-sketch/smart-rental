import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <main className="contact-page">

        {/* ==========================================
            CONTACT HERO
        ========================================== */}

        <section className="contact-hero">

          <div>

            <p className="contact-label">
              GET IN TOUCH
            </p>

            <h1>
              We’re here to
              <br />
              <span>help you.</span>
            </h1>

            <p>
              Have a question about a property, rental request
              or your account? Get in touch with the RentEasy team.
            </p>

          </div>

        </section>


        {/* ==========================================
            CONTACT CONTENT
        ========================================== */}

        <section className="contact-container">

          {/* LEFT SIDE */}

          <div className="contact-info">

            <p className="contact-small-title">
              CONTACT INFORMATION
            </p>

            <h2>
              Let's talk about
              <br />
              your rental journey.
            </h2>

            <p className="contact-description">
              Whether you are looking for your next home or
              need help managing your rental property,
              our team is ready to help.
            </p>


            {/* EMAIL */}

            <div className="contact-item">

              <div className="contact-icon">
                ✉️
              </div>

              <div>

                <span>
                  Email
                </span>

                <strong>
                  smartrental.test2026@gmail.com
                </strong>

              </div>

            </div>


            {/* PHONE */}

            <div className="contact-item">

              <div className="contact-icon">
                📞
              </div>

              <div>

                <span>
                  Phone
                </span>

                <strong>
                  +91 7774004113
                </strong>

              </div>

            </div>


            {/* SUPPORT HOURS */}

            <div className="contact-item">

              <div className="contact-icon">
                🕐
              </div>

              <div>

                <span>
                  Support Hours
                </span>

                <strong>
                  Monday – Saturday
                </strong>

                <small className="contact-extra-text">
                  10:00 AM – 6:00 PM
                </small>

              </div>

            </div>

          </div>


          {/* ==========================================
              RIGHT CONTACT CARD
          ========================================== */}

          <div className="contact-card">

            <div className="contact-card-top">

              <div className="contact-big-icon">
                🏠
              </div>

              <h3>
                RentEasy Support
              </h3>

              <p>
                We're happy to assist you.
              </p>

            </div>


            <div className="contact-card-line">
            </div>


            {/* SUPPORT OPTIONS */}

            <div className="contact-support">

              <p>
                How can we help?
              </p>

              <div>
                ✓ Finding a rental property
              </div>

              <div>
                ✓ Sending rental requests
              </div>

              <div>
                ✓ Booking property visits
              </div>

              <div>
                ✓ Managing owner listings
              </div>

            </div>


            {/* ==========================================
                QUICK INFORMATION
            ========================================== */}

            <div className="contact-help-box">

              <div className="contact-help-icon">
                💬
              </div>

              <div>

                <strong>
                  Need assistance?
                </strong>

                <p>
                  Reach us using the contact
                  details provided on this page.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* ==========================================
            BOTTOM MESSAGE
        ========================================== */}

        <section className="contact-bottom">

          <h2>
            Find your place.
            <br />
            Start your journey with RentEasy.
          </h2>

          <p>
            Simple renting. Better living.
          </p>

        </section>

      </main>

      <Footer />

    </>
  );
}

export default Contact;
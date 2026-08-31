import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">

        {/* HERO */}
        <section className="about-hero">

          <div className="about-hero-content">

            <p className="about-label">
              ABOUT RENT EASY
            </p>

            <h1>
              Making Rental
              <br />
              <span>Simple & Smarter.</span>
            </h1>

            <p>
              RentEasy is a smart rental platform that helps
              tenants discover suitable properties and helps
              owners manage their rental properties easily.
            </p>

          </div>

          <div className="about-hero-card">

            <div className="about-home-icon">
              🏠
            </div>

            <h3>
              Your next home
              <br />
              starts here.
            </h3>

            <p>
              Search. Explore. Connect. Rent.
            </p>

          </div>

        </section>


        {/* ABOUT CONTENT */}

        <section className="about-content">

          <div className="about-content-heading">

            <p>
              OUR MISSION
            </p>

            <h2>
              A better way to find
              <br />
              your next home.
            </h2>

          </div>


          <div className="about-content-text">

            <p>
              Finding a rental property should not be
              complicated. RentEasy brings property
              discovery, saved properties, rental requests
              and property visits together in one platform.
            </p>

            <p>
              Whether you are a tenant searching for a
              comfortable place or an owner looking to
              manage your properties, RentEasy makes
              the entire rental process simple and organized.
            </p>

          </div>

        </section>


        {/* FEATURES */}

        <section className="about-features">

          <div className="about-feature-card">

            <span>🔎</span>

            <h3>
              Easy Discovery
            </h3>

            <p>
              Find properties according to your
              location, budget and requirements.
            </p>

          </div>


          <div className="about-feature-card">

            <span>❤️</span>

            <h3>
              Save Favorites
            </h3>

            <p>
              Save properties you love and
              access them whenever you need.
            </p>

          </div>


          <div className="about-feature-card">

            <span>📅</span>

            <h3>
              Easy Visits
            </h3>

            <p>
              Schedule property visits before
              making your rental decision.
            </p>

          </div>


          <div className="about-feature-card">

            <span>🏠</span>

            <h3>
              Owner Management
            </h3>

            <p>
              Owners can add properties and
              manage requests in one place.
            </p>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default About;
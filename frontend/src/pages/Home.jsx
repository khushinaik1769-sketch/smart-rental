//import the deatilas 
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
//creted the home function
function Home() {
  return (
    <>
      <Navbar />
      {/*hero section*/}
      <section className="hero">
      <div className="hero-content">
        <p className="hero-small-title">
          FIND YOUR PERFECT PLACE
         </p>

          <h1>
        Find a Place
          <br />
        You Can Call Home
          </h1>
          <p className="hero-description">
            Discover rooms, PGs and apartments
            that match your location, budget and lifestyle.
          </p>
          <SearchBar />
        </div>
      </section>


      {/*popular locations*/}

      <section className="section">
        <div className="section-heading">
          <p>EXPLORE</p>
          <h2>Popular Locations</h2>
        </div>
        <div className="locations">
          <div className="location-card">
           <h3>Pune</h3>
          <p>120+ Properties</p>
          </div>
          <div className="location-card">
            <h3>Mumbai</h3>
            <p>150+ Properties</p>
          </div>
          <div className="location-card">
            <h3>Nashik</h3>
          <p>80+ Properties</p>
          </div>
          <div className="location-card">
           <h3>Nagpur</h3>
           <p>70+ Properties</p>
         </div>
        </div>
      </section>


      {/*why rent easy */}

      <section className="section">
        <div className="section-heading">
         <p>WHY RENT EASY</p>
        <h2>
         Everything You Need for Easy Renting
        </h2>
        </div>
        <div className="locations">
          {/*easy property search*/}
          <div className="location-card">
            <h3>
              🔍 Easy Property Search
            </h3>
            <p>
              Find rooms, PGs, apartments and houses
              based on your preferred location,
              budget and property type.
            </p>
          </div>


          {/* Save Favorites*/}
          <div className="location-card">
            <h3>
              ❤️ Save Your Favorites
            </h3>
            <p>
              Save properties you like and
              easily access them whenever you
              want to compare or rent.
            </p>
          </div>

          {/* Property Visits */}
          <div className="location-card">
            <h3>
              📅 Book Property Visits
            </h3>
            <p>
              Choose a suitable date and
              request a visit before making
              your rental decision.
            </p>
          </div>


          {/* Property Owners */}
          <div className="location-card">
            <h3>
             🏠 For Property Owners
            </h3>
            <p>
              Add properties, manage listings,
              receive rental requests and
              manage property visits easily.
            </p>
          </div>
        </div>
      </section>


      {/*how it works*/}
      <section className="how-it-works">
        <div className="section-heading">
          <p>
            SIMPLE PROCESS
          </p>
          <h2>
          How It Works
          </h2>
        </div>
        <div className="steps">
          {/* Step 01 */}
          <div className="step">
            <span>
              01
            </span>
            <h3>
              Search
            </h3>
            <p>
             Search properties based on
             location, price and type.
            </p>
          </div>
          {/* Step 02 */}
          <div className="step">
            <span>
              02
            </span>
            <h3>
              Explore
            </h3>
            <p>
              View property details,
              images and amenities.
            </p>
          </div>
          {/* Step 03 */}
          <div className="step">
            <span>
              03
            </span>
            <h3>
              Request
            </h3>
            <p>
              Send a booking request
              directly to the owner.
            </p>
          </div>
        </div>
      </section>


      {/* footer*/}
      <Footer />
    </>
  );
}

export default Home;
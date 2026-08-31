import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>🏠 RentEasy</h2>
          <p>
            Find your perfect room, PG or home
            at the right location and price.
          </p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@renteasy.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 RentEasy. All rights reserved.</p>
      </div>
    </footer>
  );
}
export default Footer;
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <div className="footer-logo">
          <Link to="/" className="footer-logo-mark">
            2%
          </Link>

          <span>The 2% Club</span>
        </div>

        <h3>Save Money. Effortlessly.</h3>

        <p>
          The browser extension that helps you discover and activate cashback
          while you shop online.
        </p>

        <p className="footer-disclaimer">
          We may earn affiliate commissions on qualifying purchases. Cashback is available at participating retailers and may vary based on
          merchant terms and qualifying purchases.
        </p>

        <p className="footer-copyright">
          © 2026 The 2% Club. All rights reserved.
        </p>
      </div>

      <div className="footer-links">
        <div>
          <h4>Company</h4>

          <Link to="/">Home</Link>
          
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h4>Legal</h4>

          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/terms">
            Affiliate Disclosure
          </Link>
        </div>

        <div>
          <h4>Resources</h4>
          <a href="/?forgot-password">Forgot password?</a>

          <Link to="/" onClick={() => setTimeout(() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" }), 100)}>FAQ on homepage</Link>
          <Link to="/" onClick={() => setTimeout(() => document.getElementById("stores")?.scrollIntoView({ behavior: "smooth" }), 100)}>Stores on homepage</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

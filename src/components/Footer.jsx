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

        <p>Never miss cashback again.</p>
        <p className="footer-copyright">
          © 2026 The 2% Club. All rights reserved.
        </p>
      </div>

      <div className="footer-links">
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </footer>
  );
}

export default Footer;
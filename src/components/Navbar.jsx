import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/" className="logo-mark">
          2%
        </Link>

        <div className="logo-text">
          The <span>2%</span> Club
        </div>
      </div>

      <div className="nav-links">
        <Link to="/#how">How it Works</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <Link to="/#waitlist" className="nav-button">
        Join Waitlist
      </Link>
    </nav>
  );
}

export default Navbar;
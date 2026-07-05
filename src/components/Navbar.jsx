import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <div className="logo-mark">2%</div>
        <div>
          The <span>2%</span> Club
        </div>
      </Link>

      <div className="nav-links">
        <a href="/#how">How it Works</a>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <a href="/#waitlist" className="nav-button">
        Join Waitlist
      </a>
    </nav>
  );
}

export default Navbar;
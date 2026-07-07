import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  function scrollToSection(sectionId) {
    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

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
        <button onClick={() => scrollToSection("how")}>How it Works</button>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <button
        onClick={() => scrollToSection("waitlist")}
        className="nav-button"
      >
        Join Waitlist
      </button>
    </nav>
  );
}

export default Navbar;
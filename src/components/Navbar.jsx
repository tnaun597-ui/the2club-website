import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  function scrollToSection(sectionId) {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link to="/" className="logo" aria-label="The 2% Club home">
        <span className="logo-mark">2%</span>
        <span className="logo-text">The <strong>2%</strong> Club</span>
      </Link>
      <div className="nav-links">
        <button onClick={() => scrollToSection("how")}>How It Works</button>
        <button onClick={() => scrollToSection("stores")}>Stores</button>
        <button onClick={() => scrollToSection("faq")}>FAQ</button>
        <Link to="/contact">Contact</Link>
      </div>
      <button onClick={() => scrollToSection("stores")} className="nav-button">Explore Stores <span aria-hidden="true">↗</span></button>
    </nav>
  );
}

export default Navbar;

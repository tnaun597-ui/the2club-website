import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <div className="logo-mark">2%</div>
        <div>
          The <span>2%</span> Club
        </div>
      </div>

      <div className="nav-links">
        <a href="#how">How it Works</a>
        <a href="#privacy">Privacy</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#waitlist" className="nav-button">
        Join Waitlist
      </a>
    </nav>
  );
}

export default Navbar;
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-brand">
        <div className="footer-logo">
          <div className="footer-logo-mark">2%</div>
          <span>The 2% Club</span>
        </div>

        <p>Never miss cashback again.</p>
      </div>

      <div className="footer-links">
        <a href="#privacy">Privacy</a>
        <a href="#terms">Terms</a>
        <a href="mailto:support@the2club.com">Contact</a>
      </div>
    </footer>
  );
}

export default Footer;
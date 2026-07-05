import "./Hero.css";
import ExtensionMockup from "./ExtensionMockup";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="badge">Launching Soon for Chrome</div>

        <h1>Never miss cashback again.</h1>

        <p>
          Shop like you always do. The 2% Club quietly detects eligible stores
          and automatically activates cashback while you browse.
        </p>

        <div className="actions">
          <a href="#waitlist" className="primary-button">
            Join Waitlist
          </a>

          <a href="#how" className="secondary-button">
            See How It Works
          </a>
        </div>
      </div>

      <div className="hero-right">
        <ExtensionMockup />
      </div>
    </section>
  );
}

export default Hero;
import "./Hero.css";
import ExtensionMockup from "./ExtensionMockup";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="badge">Early access · Chrome extension</div>

        <h1>Shop smarter. Earn cashback.</h1>

        <p>
          Discover cashback at participating stores, choose to activate an offer, and track eligible rewards in your Club account.
        </p>

        <div className="actions">
          <a href="https://chromewebstore.google.com/search/The%202%25%20Club" className="primary-button">
            Find us on Chrome
          </a>

          <a href="#/" onClick={(event) => { event.preventDefault(); document.getElementById("how")?.scrollIntoView({behavior:"smooth"}); }} className="secondary-button">
            See How It Works
          </a>
        </div>

        <div className="hero-trust">
          Free to use • You choose when to activate • Early-access features vary by version
        </div>
      </div>

      <div className="hero-right">
        <ExtensionMockup />
      </div>
    </section>
  );
}

export default Hero;
import "./Hero.css";
import ExtensionMockup from "./ExtensionMockup";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="badge">Early access · Chrome extension</div>
        <h1>Shop smarter. Earn cashback.</h1>
        <p className="hero-description">
          Discover cashback at participating stores, choose when to activate an offer,
          and track eligible rewards in your Club account.
        </p>
        <div className="actions">
          <a href="https://chromewebstore.google.com/detail/the-2%25-club/aengdmpmkhclndmcidmipkdilmidnfpo" target="_blank" rel="noopener noreferrer" className="primary-button">
            View Chrome Extension
          </a>
          <a href="#how" onClick={(event) => { event.preventDefault(); document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }); }} className="secondary-button">
            See How It Works
          </a>
        </div>
        <div className="hero-trust">
          <p><strong>Early Access — We're Just Getting Started.</strong> The 2% Club is growing! Explore our Chrome extension and be among the first to experience new cashback features as they become available.</p>
          <p className="hero-version-note">The Chrome Web Store currently offers our demo version. Cashback activation and withdrawals are not yet available in that public release.</p>
        </div>
      </div>
      <div className="hero-right"><ExtensionMockup /></div>
    </section>
  );
}

export default Hero;

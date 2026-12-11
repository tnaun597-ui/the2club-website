import "./Hero.css";
import ExtensionMockup from "./ExtensionMockup";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-eyebrow"><span className="hero-eyebrow-line" /> THE 2% CLUB <span className="hero-eyebrow-line" /></div>
          <h1 id="hero-heading">Earn Cashback<br />While You <span>Shop.</span></h1>
          <p className="hero-description">
            A free Chrome extension that helps you discover and activate cashback
            offers at participating online stores.
          </p>
          <ul className="hero-benefits" aria-label="Benefits of The 2% Club">
            <li><span aria-hidden="true">✦</span> Get notified when cashback is available</li>
            <li><span aria-hidden="true">↗</span> Activate offers with one click</li>
            <li><span aria-hidden="true">▣</span> Track your cashback in your Club account</li>
          </ul>
          <div className="actions">
            <a href="https://chromewebstore.google.com/detail/the-2%25-club/aengdmpmkhclndmcidmipkdilmidnfpo" target="_blank" rel="noopener noreferrer" className="primary-button">
              <span aria-hidden="true">✦</span> View Chrome Extension <span aria-hidden="true">↗</span>
            </a>
            <a href="#how" onClick={(event) => { event.preventDefault(); document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }); }} className="secondary-button">
              How It Works
            </a>
          </div>
          <div className="hero-trust">
            <p><strong>Early access — more stores and features are on the way.</strong></p>
            <p className="hero-version-note">The public Chrome extension is currently a demo release. Cashback activation, rewards, and withdrawals are not yet available to public users.</p>
          </div>
        </div>
        <div className="hero-right"><ExtensionMockup /></div>
      </div>
      <div className="hero-wave" aria-hidden="true" />
    </section>
  );
}

export default Hero;

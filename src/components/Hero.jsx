import { useState } from "react";
import "./Hero.css";
import ExtensionMockup from "./ExtensionMockup";

function Hero() {
  const [accepted, setAccepted] = useState(false);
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
          <div className="hero-trust">
            <p>Choosing <strong>Activate Cashback</strong> opens an affiliate link and may set tracking cookies. We may earn a commission on qualifying purchases.</p>
            <p>Before installing, review the <a href="#/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a> and <a href="#/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</p>
            <label><input type="checkbox" checked={accepted} onChange={event => setAccepted(event.target.checked)} /> I agree to the Terms of Service.</label>
          </div>
          <div className="actions">
            <a aria-disabled={!accepted} href={accepted ? "https://chromewebstore.google.com/detail/the-2%25-club/aengdmpmkhclndmcidmipkdilmidnfpo" : undefined} target="_blank" rel="noopener noreferrer" className="primary-button">
              <span aria-hidden="true">✦</span> View Chrome Extension <span aria-hidden="true">↗</span>
            </a>
            <a href="#how" onClick={(event) => { event.preventDefault(); document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }); }} className="secondary-button">
              How It Works
            </a>
          </div>
          <div className="hero-trust">
            <p><strong>Early access — more stores and features are on the way.</strong></p>
            <p className="hero-version-note">Activate offers at supported stores. We’re still validating purchase tracking. Reported rewards may appear as pending. Withdrawals are unavailable.</p>
          </div>
        </div>
        <div className="hero-right"><ExtensionMockup /></div>
      </div>
      <div className="hero-wave" aria-hidden="true" />
    </section>
  );
}

export default Hero;

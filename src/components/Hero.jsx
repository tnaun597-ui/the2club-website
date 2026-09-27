import "./Hero.css";
import ExtensionMockup from "./ExtensionMockup";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="badge">Launching Soon for Chrome</div>

        <h1>Save Money. Effortlessly.</h1>

        <p>
          The 2% Club lets you know when cashback is available while you shop
          online. Activate cashback with one click and keep more of your money.
        </p>

        <div className="actions">
          <a href="#waitlist" className="primary-button">
            Get Early Access
          </a>

          <a href="#how" className="secondary-button">
            See How It Works
          </a>
        </div>

        <div className="hero-trust">
          Free to use • One-click activation • No change to how you shop
        </div>
      </div>

      <div className="hero-right">
        <ExtensionMockup />
      </div>
    </section>
  );
}

export default Hero;
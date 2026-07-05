import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how-section" id="how">
      <div className="section-title">
        <span>How It Works</span>
        <h2>Three simple steps.</h2>
        <p>
          The 2% Club works quietly in the background so you never have to think
          about cashback again.
        </p>
      </div>

      <div className="steps">
        <div className="step-card">
          <div className="step-icon">🛒</div>
          <h3>Shop Normally</h3>
          <p>
            Browse Amazon, Nike, Best Buy and hundreds of other stores just like
            you always do.
          </p>
        </div>

        <div className="step-card">
          <div className="step-icon">⚡</div>
          <h3>We Detect Cashback</h3>
          <p>
            Our extension automatically checks whether cashback is available at
            supported stores.
          </p>
        </div>

        <div className="step-card">
          <div className="step-icon">💰</div>
          <h3>You Earn</h3>
          <p>
            Cashback is activated automatically and tracked inside your personal
            dashboard.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
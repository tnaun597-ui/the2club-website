import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how-section" id="how">
      <div className="section-title">
        <span>How It Works</span>

        <h2>Saving money should be simple.</h2>

        <p>
          The 2% Club helps you find and activate cashback while you shop,
          without changing the way you normally browse online.
        </p>
      </div>

      <div className="steps">
        <div className="step-card">
          <div className="step-number">1</div>
          <div className="step-icon">🛒</div>

          <h3>Shop Normally</h3>

          <p>
            Visit your favorite online stores and shop just like you normally
            would.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">2</div>
          <div className="step-icon">💡</div>

          <h3>Get Notified</h3>

          <p>
            When cashback is available at a supported store, The 2% Club lets
            you know.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">3</div>
          <div className="step-icon">✅</div>

          <h3>Activate Cashback</h3>

          <p>
            Click once to activate the available cashback offer before
            completing your purchase.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">4</div>
          <div className="step-icon">💰</div>

          <h3>Earn Cashback</h3>

          <p>
            Complete an eligible purchase and earn cashback according to the
            participating retailer&apos;s terms.
          </p>
        </div>
      </div>

      <div className="how-note">
        <strong>You stay in control.</strong> The 2% Club does not activate or
        redirect you through an affiliate link until you choose to activate
        cashback.
      </div>
    </section>
  );
}

export default HowItWorks;
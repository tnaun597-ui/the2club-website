import "./WhyChoose.css";

function WhyChoose() {
  return (
    <section className="why-section">
      <div className="section-title">
        <span>Why The 2% Club</span>

        <h2>Cashback without the clutter.</h2>

        <p>
          Built to feel simple, automatic, and trustworthy from the moment you
          install it.
        </p>
      </div>

      <div className="why-grid">
        <div className="why-card">
          <div className="why-icon">⚡</div>

          <h3>Automatic Cashback</h3>

          <p>
            No coupon hunting. No activation clicks. Just shop normally.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">🔒</div>

          <h3>Privacy First</h3>

          <p>
            Your shopping data stays yours. Privacy and transparency come first.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">💰</div>

          <h3>Always Free</h3>

          <p>
            Install the extension for free and earn cashback automatically.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">📊</div>

          <h3>One Dashboard</h3>

          <p>
            View pending, available and lifetime cashback from one clean place.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
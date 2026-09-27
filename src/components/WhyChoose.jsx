import "./WhyChoose.css";

function WhyChoose() {
  return (
    <section className="why-section">
      <div className="section-title">
        <span>Why The 2% Club</span>

        <h2>Cashback without the extra work.</h2>

        <p>
          The 2% Club is built to make saving money easier, clearer, and less
          forgettable while you shop online.
        </p>
      </div>

      <div className="why-grid">
        <div className="why-card">
          <div className="why-icon">⚡</div>

          <h3>Easy to Use</h3>

          <p>
            Shop like you normally do. When cashback is available, we let you
            know so you can activate it with one click.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">🧠</div>

          <h3>No More Forgetting</h3>

          <p>
            You should not have to remember to check a separate cashback site
            before every purchase.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">🔒</div>

          <h3>Built for Transparency</h3>

          <p>
            We clearly show when cashback is available and only activate it
            after you choose to continue.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">💰</div>

          <h3>Free to Use</h3>

          <p>
            The extension is free, and cashback amounts may vary by participating
            retailer and purchase eligibility.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
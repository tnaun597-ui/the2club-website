import "./Stores.css";

const stores = [
  {
    name: "AliExpress",
    category: "Marketplace · thousands of products",
    mark: "A",
    className: "aliexpress",
    rate: "Up to 2% cashback",
    details: "Eligible US orders only. Rates vary by product category; some products and orders earn no cashback. Activate in the extension before ordering.",
    href: "https://www.aliexpress.com/",
    action: "Explore AliExpress"
  },
  {
    name: "Simpletics",
    category: "Home & lifestyle",
    mark: "S",
    className: "simpletics",
    rate: "2% cashback",
    details: "Eligible US purchases only. Exclusions, merchant terms, taxes and shipping restrictions apply. Activate in the extension before buying.",
    href: "https://simpletics.com/",
    action: "Explore Simpletics"
  },
  {
    name: "Tribesigns",
    category: "Home & Furniture",
    mark: <img alt="" referrerPolicy="no-referrer" src="https://ui.awin.com/images/upload/merchant/profile/92307.png" />,
    className: "tribesigns",
    rate: "2% cashback",
    details: "Use extension version 0.2.3 or later to activate before shopping. Activation takes you to the Tribesigns homepage. Only eligible purchases earn cashback.",
    href: "https://tribesigns.com/",
    action: "Explore Tribesigns"
  }
];

function Stores() {
  return (
    <section className="stores-section" id="stores" aria-labelledby="stores-heading">
      <div className="stores-shell">
        <div className="stores-top">
          <div>
            <span className="stores-eyebrow"><span aria-hidden="true" className="stores-dot" /> WHERE TO SHOP</span>
            <h2 id="stores-heading">Your favorite stores.<br /><span>A little more back.</span></h2>
            <p className="stores-intro">Discover the retailers featured by The 2% Club. Activate an eligible offer through the extension before you shop.</p>
          </div>
          <span className="stores-count">3 supported stores</span>
        </div>
        <div className="stores-grid">
          {stores.map((store) => (
            <article className="store-card" key={store.name}>
              <div className="store-card-top">
                <div className={`store-brand ${store.className}`} aria-hidden="true">{store.mark}</div>
                <span className="store-rate">{store.rate}</span>
              </div>
              <div className="store-card-body">
                <p className="store-category">{store.category}</p>
                <h3>{store.name}</h3>
                <p className="store-details">{store.details}</p>
              </div>
              <a className="store-link" href={store.href} target="_blank" rel="noopener noreferrer" aria-label={`${store.action} in a new tab`}>
                {store.action} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <p className="stores-footnote"><strong>Early access:</strong> cashback activation and purchase tracking are being validated. Rewards are not guaranteed and withdrawals are not yet available. Store links above are informational; activate through the extension to initiate eligible tracking.</p>
      </div>
    </section>
  );
}

export default Stores;

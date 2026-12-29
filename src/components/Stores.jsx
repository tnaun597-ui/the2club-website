import MerchantLogo from "./MerchantLogo";
import "./Stores.css";

import catalog from "../../merchants.json";

function Stores() {
  const stores = catalog.filter(s => s.active && s.cashbackEligible && s.logoReady &&
    (s.strategy === "aliexpress" || (s.allowUnknownExpiry && s.stopAt === null) || Date.parse(s.stopAt) > Date.now()));
  return (
    <section className="stores-section" id="stores" aria-labelledby="stores-heading">
      <div className="stores-shell">
        <div className="stores-top">
          <div>
            <span className="stores-eyebrow"><span aria-hidden="true" className="stores-dot" /> WHERE TO SHOP</span>
            <h2 id="stores-heading">Your favorite stores.<br /><span>A little more back.</span></h2>
            <p className="stores-intro">Activate cashback in the extension before you shop.</p>
          </div>
          <span className="stores-count">{stores.length} supported stores</span>
        </div>
        <div className="stores-grid">
          {stores.map((store) => (
            <article className="store-card" key={store.name}>
              <div className="store-card-top">
                <MerchantLogo store={store} />
                <span className="store-rate">{"up_to" === store.rateType ? "Up to " : ""}{store.cashbackRate}% cashback</span>
              </div>
              <div className="store-card-body">
                <p className="store-category">{store.category}</p>
                <h3>{store.name}</h3>
                <p className="store-details">{store.details}</p>
              </div>
              <a className="store-link" href={store.href} target="_blank" rel="noopener noreferrer" aria-label={`Explore ${store.name} in a new tab`}>
                Explore {store.name} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <p className="stores-footnote">These links open stores directly. If you activate cashback in the extension, we may earn a commission. Rewards depend on merchant verification and aren’t guaranteed. Withdrawals are currently unavailable.</p>
      </div>
    </section>
  );
}

export default Stores;

import MerchantLogo from "./MerchantLogo";
import "./Stores.css";

const stores = [
  {
    name: "AliExpress",
    category: "Marketplace",
    advertiserId: 6378,
    rate: "Up to 2% cashback",
    details: "Rates vary by category on eligible US orders. Some items are excluded.",
    href: "https://www.aliexpress.com/",
    action: "Explore AliExpress"
  },
  {
    name: "Simpletics",
    category: "Home & Lifestyle",
    advertiserId: 117109,
    rate: "2% cashback",
    details: "Eligible US purchases only. Merchant exclusions and restrictions on taxes and shipping apply.",
    href: "https://simpletics.com/",
    action: "Explore Simpletics"
  },
  {
    name: "Tribesigns",
    category: "Home & Furniture",
    advertiserId: 92307,
    rate: "2% cashback",
    details: "Activate in version 0.2.3 or later to open the Tribesigns homepage. Eligible purchases only.",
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
            <p className="stores-intro">Activate cashback in the extension before you shop.</p>
          </div>
          <span className="stores-count">{stores.length} supported stores</span>
        </div>
        <div className="stores-grid">
          {stores.map((store) => (
            <article className="store-card" key={store.name}>
              <div className="store-card-top">
                <MerchantLogo advertiserId={store.advertiserId} name={store.name} />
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
        <p className="stores-footnote">Store links don’t activate cashback. Rewards depend on merchant verification and aren’t guaranteed. Withdrawals are currently unavailable.</p>
      </div>
    </section>
  );
}

export default Stores;

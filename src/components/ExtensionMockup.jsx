import "./ExtensionMockup.css";

import stores from "../../merchants.json";
import MerchantLogo from "./MerchantLogo";

function ExtensionMockup() {
  const preview = stores.find(store => store.rateType === "fixed") || stores[0];
  return (
    <div className="mockup-section" aria-label="Illustrative preview of the Club account interface">
      <div className="club-preview">
        <div className="preview-header">
          <div className="preview-brand">The <span>2%</span> Club</div>
          <span className="preview-settings" aria-hidden="true">✧</span>
        </div>
        <div className="preview-content">
          <div className="preview-account">
            <div className="preview-avatar" aria-hidden="true">♙</div>
            <div className="preview-account-text"><strong>Welcome to the Club</strong><small>Account preview</small></div>
            <span className="preview-tag">EARLY ACCESS</span>
          </div>
          <div className="preview-balance">
            <div className="preview-balance-top"><span>DEMO BALANCE</span><span aria-hidden="true">◉</span></div>
            <strong>$5.00</strong>
            <p>Illustrative balance only. Not real earnings.</p>
          </div>
          <div className="preview-detail"><span>Account status</span><strong className="preview-status">Preview</strong></div>
          <div className="preview-detail"><span>Supported store</span><MerchantLogo store={preview} compact /></div>
          <div className="preview-detail"><span>Cashback offer</span><strong>{preview.rateType === "up_to" ? "Up to " : ""}{preview.cashbackRate}% eligible purchases</strong></div>
          <div className="preview-notice"><span aria-hidden="true">ⓘ</span><p><strong>Early Access</strong><br />Activate at supported stores. Pending rewards can change. Withdrawals are unavailable.</p></div>
          <div className="preview-tabs" aria-hidden="true"><span>⌂<small>Account</small></span><span>◇<small>Stores</small></span><span>ⓘ<small>Help</small></span></div>
        </div>
      </div>
      <span className="preview-caption">Interface concept · Not a live account</span>
    </div>
  );
}

export default ExtensionMockup;

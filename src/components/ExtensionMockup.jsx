import "./ExtensionMockup.css";

function ExtensionMockup() {
  return (
    <div className="mockup-section" aria-label="Illustration of the updated extension">
      <div className="browser-frame">

        <div className="browser-top">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>

          <div className="address-bar">
            simpletics.com
          </div>
        </div>

        <div className="mockup-body">

          <div className="extension-card">

            <div className="extension-header">
              The <span>2%</span> Club
            </div>

            <div className="store-card">

              <div className="store-icon">
                S
              </div>

              <div>
                <h3>Simpletics</h3>
                <p>✓ Eligible Store</p>
              </div>

            </div>

            <div className="cashback-display">
              2% Cashback Available
            </div>

            <div className="active-status">
              Activate Cashback
            </div>

          </div>

        </div>

      </div>
      <p>Updated extension preview</p>
    </div>
  );
}

export default ExtensionMockup;
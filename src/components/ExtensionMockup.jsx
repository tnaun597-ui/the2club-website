import "./ExtensionMockup.css";

function ExtensionMockup() {
  return (
    <div className="mockup-section">
      <div className="browser-frame">

        <div className="browser-top">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>

          <div className="address-bar">
            amazon.com
          </div>
        </div>

        <div className="mockup-body">

          <div className="extension-card">

            <div className="extension-header">
              The <span>2%</span> Club
            </div>

            <div className="store-card">

              <div className="store-icon">
                A
              </div>

              <div>
                <h3>Amazon</h3>
                <p>✓ Eligible Store</p>
              </div>

            </div>

            <div className="cashback-display">
              ✓ Cashback Available
            </div>

            <div className="active-status">
              Activated Automatically
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ExtensionMockup;
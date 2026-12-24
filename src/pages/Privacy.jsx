import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Privacy() {
  return (
    <div className="page">
      <Navbar />

      <main className="legal-page">
        <h1>Privacy Policy</h1>

        <p className="legal-updated">
          Last updated: December 24, 2026
        </p>

        <section>
          <h2>Overview</h2>

          <p>
            The 2% Club ("we", "our", or "us") is committed to protecting your
            privacy. This Privacy Policy explains what information we collect,
            how we use it, and the choices you have when using our website,
            waitlist, and browser extension.
          </p>
        </section>

        <section>
          <h2>Information We Collect</h2>

          <p>We may collect:</p>

          <ul>
            <li>Email addresses submitted through our waitlist.</li>
            <li>Account email and authentication information.</li><li>Merchant domains used to check offer availability, activation records, destination URLs without query strings or fragments, tracking references and reported transaction and reward information.</li>
            <li>
              Information required to identify eligible cashback opportunities
              while using our browser extension.
            </li>
          </ul>
        </section>

        <section>
          <h2>How We Use Your Information</h2>

          <p>Your information may be used to:</p>

          <ul>
            <li>Send updates when you subscribe.</li>
            <li>Provide cashback-related services.</li>
            <li>Improve our website and browser extension.</li>
            <li>Respond to support requests.</li>
            <li>Protect against fraud or abuse.</li>
          </ul>
        </section>

        <section>
          <h2>Affiliate Relationships</h2>

          <p>
            The 2% Club may earn commissions through affiliate partnerships when
            qualifying purchases are made. These partnerships never increase the
            price you pay.
          </p>
        </section>

        <section>
          <h2>Data Storage</h2>

          <p>
            We use Supabase for authentication and application data, Render for our API, and affiliate networks such as Awin for tracking and reporting. When you choose Activate Cashback, the network receives a tracking reference, the merchant destination and request information such as your IP address and browser type. If we enable Sovrn Commerce, its redirect will include a campaign identifier, destination and a random click ID. Retailers and networks may report order amounts, commissions, cancellations and returns so we can match rewards to your account. Affiliate networks and retailers may use cookies and process information under their own privacy policies.
          </p>
        </section>

        <section>
          <h2>Your Privacy</h2>

          <p>
            We do not sell your personal information. We strive to collect only
            the information necessary to operate our services.
          </p>
        </section>

        <section>
          <h2>Extension tracking and your choices</h2>
          <p>
            The extension checks supported merchant domains for offer availability. An affiliate redirect
            is initiated only when you choose to activate cashback. Activation may set or allow retailer
            and affiliate-network cookies. To stop extension-based checks and activation, disable or
            remove The 2% Club in Chrome at chrome://extensions. You can also skip activation or clear cookies in Chrome’s site data settings. Existing affiliate cookies may
            remain subject to your browser settings and the relevant network or retailer policies.
          </p>
        </section>

        <section>
          <h2>Contact</h2>

          <p>
            Questions about this Privacy Policy can be sent to:
          </p>

          <p>
            <a href="mailto:the2clubhelp@gmail.com">
              the2clubhelp@gmail.com
            </a>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Privacy;
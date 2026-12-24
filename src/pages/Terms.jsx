import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Terms() {
  return (
    <div className="page">
      <Navbar />

      <main className="legal-page">
        <h1>Terms of Service</h1>

        <p className="legal-updated">
          Last updated: December 24, 2026
        </p>

        <section>
          <h2>Acceptance of These Terms</h2>

          <p>
            Before installing the extension, review our <a href="#/privacy">Privacy Policy</a> and agree to these terms.
            By accessing or using The 2% Club website, waitlist, browser
            extension, or related services, you agree to these Terms of Service.
            If you do not agree, please do not use our services.
          </p>
        </section>

        <section>
          <h2>Our Services</h2>

          <p>
            The 2% Club helps users discover available cashback opportunities
            while shopping online. Cashback availability, participating
            merchants, commission rates, and offers may change without notice.
          </p>
        </section>

        <section>
          <h2>Affiliate Relationships</h2>

          <p>
            We may receive commissions from affiliate partners when qualifying
            purchases are completed through participating merchants. These
            commissions help support the operation of The 2% Club and do not
            increase the purchase price you pay.
          </p>
        </section>

        <section>
          <h2>No Guarantee of Cashback</h2>

          <p>
            Cashback opportunities are provided by third-party merchants and
            affiliate networks. We cannot guarantee that cashback will always be
            available, tracked correctly, approved, or paid.
          </p>
        </section>

        <section>
          <h2>Cashback and withdrawals</h2><p>Choosing Activate Cashback opens an affiliate link and may cause the retailer or network to set tracking cookies. We may earn a commission. To skip tracking through the Club, leave the offer inactive. A pending amount is an estimate and can be reduced or reversed. Rewards depend on retailer reporting, attribution, eligibility and approval. Returns and excluded charges may reduce rewards. Withdrawals are not currently available.</p></section><section><h2>User Responsibilities</h2>

          <ul>
            <li>Provide accurate information when using our services.</li>
            <li>Do not misuse, abuse, or attempt to interfere with our website or extension.</li>
            <li>Comply with all applicable laws while using The 2% Club.</li>
          </ul>
        </section>

        <section>
          <h2>Intellectual Property</h2>

          <p>
            All content, branding, logos, graphics, software, and code related
            to The 2% Club are the property of The 2% Club unless otherwise
            stated. They may not be copied, distributed, or reused without
            permission.
          </p>
        </section>

        <section>
          <h2>Limitation of Liability</h2>

          <p>
            The 2% Club is provided on an "as is" and "as available" basis. To
            the fullest extent permitted by law, we disclaim liability for any
            indirect, incidental, or consequential damages arising from your use
            of our services.
          </p>
        </section>

        <section>
          <h2>Changes to These Terms</h2>

          <p>
            We may update these Terms of Service from time to time. Continued
            use of our services after changes become effective constitutes
            acceptance of the revised Terms.
          </p>
        </section>

        <section>
          <h2>Contact</h2>

          <p>
            Questions regarding these Terms may be directed to:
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

export default Terms;
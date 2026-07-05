import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Terms() {
  return (
    <div className="page">
      <Navbar />

      <main className="legal-page">
        <h1>Terms of Service</h1>
        <p className="legal-updated">Last updated: July 2026</p>

        <section>
          <h2>Overview</h2>
          <p>
            The 2% Club helps users discover cashback opportunities at eligible
            online merchants through affiliate partnerships.
          </p>
        </section>

        <section>
          <h2>Cashback</h2>
          <p>
            Cashback rates may vary by merchant, category, purchase type, and
            affiliate network rules. Cashback is not guaranteed until it is
            confirmed by the merchant or affiliate partner.
          </p>
        </section>

        <section>
          <h2>User Responsibilities</h2>
          <p>
            Users agree not to abuse the platform, manipulate tracking, create
            fraudulent transactions, or violate merchant or affiliate network
            policies.
          </p>
        </section>

        <section>
          <h2>Availability</h2>
          <p>
            The 2% Club may change, pause, or discontinue features at any time
            as the product evolves.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a href="mailto:support@the2club.com">support@the2club.com</a>.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Terms;
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Privacy() {
  return (
    <div className="page">
      <Navbar />

      <main className="legal-page">
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: July 2026</p>

        <section>
          <h2>Overview</h2>
          <p>
            The 2% Club is designed to help users identify eligible online
            stores and earn cashback through affiliate partnerships. We aim to
            keep the experience simple, transparent, and privacy-focused.
          </p>
        </section>

        <section>
          <h2>Information We May Collect</h2>
          <p>
            We may collect basic account information, waitlist email addresses,
            and limited browsing information needed to detect whether the
            website you are visiting is eligible for cashback.
          </p>
        </section>

        <section>
          <h2>How We Use Information</h2>
          <p>
            We use information to operate the extension, identify supported
            stores, track cashback activity, improve the product, and communicate
            important updates.
          </p>
        </section>

        <section>
          <h2>What We Do Not Do</h2>
          <p>
            We do not sell your personal information. We do not read private
            messages, passwords, payment information, or unrelated browsing
            content.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about this policy can be sent to{" "}
            <a href="mailto:support@the2club.com">support@the2club.com</a>.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Privacy;
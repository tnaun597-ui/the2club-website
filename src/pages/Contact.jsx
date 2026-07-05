import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <div className="page">
      <Navbar />

      <main className="legal-page">
        <h1>Contact Us</h1>
        <p className="legal-updated">Last updated: July 2026</p>

        <section>
          <h2>Questions or feedback?</h2>
          <p>
            For support, feedback, partnerships, or general questions about The
            2% Club, contact us by email.
          </p>
        </section>

        <section>
          <h2>Email</h2>
          <p>
            <a href="mailto:tnaun597@gmail.com">tnaun597@gmail.com</a>
          </p>
        </section>

        <section>
          <h2>Response Time</h2>
          <p>
            We typically respond within 1–2 business days.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;
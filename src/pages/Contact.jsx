import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <div className="page">
      <Navbar />

      <main className="legal-page">
        <h1>Contact Us</h1>

        <p className="legal-updated">
          Last updated: July 5, 2026
        </p>

        <section>
          <h2>Get in Touch</h2>
          <p>
            We'd love to hear from you. Whether you have a question,
            partnership opportunity, feature request, or need support,
            feel free to reach out.
          </p>
        </section>

        <section>
          <h2>Email</h2>
          <p>
            <a href="mailto:the2clubhelp@gmail.com">
              the2clubhelp@gmail.com
            </a>
          </p>
        </section>

        <section>
          <h2>Response Time</h2>
          <p>
            We typically respond to all inquiries within 1–2 business days.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import WhyChoose from "../components/WhyChoose";
import Stores from "../components/Stores";
import Waitlist from "../components/Waitlist";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="page">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Stores />
      <WhyChoose />
      <section className="shopping-discovery" aria-labelledby="walmart-heading">
        <div>
          <h2 id="walmart-heading">Discover Walmart</h2>
          <p>This link may take you to a specific Walmart product.</p>
          <p><strong>Affiliate disclosure</strong> — We may earn a commission if you buy through this link.</p>
        </div>
        <a href="https://sovrn.co/8ctcrvb" rel="sponsored nofollow noopener" target="_blank">
          Explore Walmart <span aria-hidden="true">↗</span>
        </a>
      </section>
      <section className="legal-page" id="faq">
        <h2>Frequently asked questions</h2>
        <section><h3>How do I activate cashback?</h3><p>Use the updated Chrome extension, sign in with a verified email, and select Activate Cashback at a supported store before purchasing. Activation initiates affiliate tracking; it does not guarantee a reward.</p></section>
        <section><h3>How are rewards funded?</h3><p>We may earn an affiliate commission on qualifying purchases and share a portion with you. Returns, exclusions and other referral links can affect eligibility.</p></section>
        <section><h3>When can I withdraw?</h3><p>Withdrawals are not currently available. Purchase reporting and reward settlement are still being validated. Features vary by extension version.</p></section>
      </section>
      <Waitlist />
      <Footer />
    </div>
  );
}

export default Home;
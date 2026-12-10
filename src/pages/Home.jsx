import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import WhyChoose from "../components/WhyChoose";
import Waitlist from "../components/Waitlist";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="page">
      <Navbar />
      <Hero />
      <HowItWorks />
      <section className="legal-page" id="stores">
        <h2>Participating stores</h2>
        <section>
          <h3>Simpletics — 2% cashback</h3>
          <p>Eligible US purchases only. Activate through the updated extension before shopping. Taxes, shipping and other excluded charges do not qualify. Merchant terms apply.</p>
          <a href="https://simpletics.com/" rel="noopener noreferrer">Visit Simpletics</a>
        </section>
        <p>More participating stores are coming. Offers may change.</p>
      </section>
      <WhyChoose />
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
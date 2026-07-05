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
      <WhyChoose />
      <Waitlist />
      <Footer />
    </div>
  );
}

export default Home;
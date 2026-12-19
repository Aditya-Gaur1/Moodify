
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-charcoal text-beige font-body">

      <Navbar />

      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <CTA />
      </main>

      <Footer />

    </div>
  );
}

export default App;

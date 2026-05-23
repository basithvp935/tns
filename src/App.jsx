import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TickerBanner from "./components/TickerBanner";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import CardSection from "./components/CardSection";
import Testimonials from "./components/Testimonials";
import CTAContact from "./components/CTAContact";
import FAQ from "./components/FAQ";
import ChatBot from "./components/ChatBot";
import Footer from "./components/Footer";

import Preloader from "./components/Preloader";

function App() {
  return (
    <div className="relative min-h-screen bg-dark-950 text-white w-full overflow-hidden transition-colors duration-400">
      
      {/* Initial loading screen */}
      <Preloader />

      {/* Background grid */}
      <div className="fixed inset-0 ui-grid-bg bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_60%,transparent_100%)] pointer-events-none z-0" />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Page sections */}
      <main className="relative z-10">
        {/* Hero */}
        <Hero />

        {/* Animated ticker */}
        <TickerBanner />

        {/* How It Works */}
        <HowItWorks />

        {/* Product Cards */}
        <CardSection />

        {/* Feature Grid */}
        <Features />

        {/* Social Proof */}
        <Testimonials />

        {/* CTA + Contact */}
        <CTAContact />

        {/* FAQ Section */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Chatbot */}
      <ChatBot />
    </div>
  );
}

export default App;

import React from 'react';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import Hero from './sections/Hero';
import Ticker from './sections/Ticker';
import LogicStream from './sections/LogicStream';
import Simulator from './sections/Simulator';
import Testimonials from './sections/Testimonials';
import Pricing from './sections/Pricing';
import CTA from './sections/CTA';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-void text-white font-sans overflow-hidden scanlines selection:bg-brand selection:text-white">
      {/* Background Effect Layer */}
      <ParticleBackground />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Content Layer */}
      <div className="relative z-10 flex flex-col">
        
        <Hero />
        
        <Ticker />
        
        <LogicStream />
        <Simulator />
        <Testimonials />
        <Pricing />
        <CTA />
        <Newsletter />
        
        <Footer />
      </div>
    </div>
  );
}

export default App;

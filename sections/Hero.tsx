import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[100vh] pt-20">
      {/* Content Column */}
      <div className="relative z-20 flex flex-col space-y-8 animate-[fadeIn_1s_ease-out]">
        {/* System Status Badge */}
        <div className="inline-flex items-center space-x-3 px-4 py-2 glass-panel rounded-full w-fit border-l-4 border-brand">
          <span className="flex h-2 w-2 rounded-full bg-brand animate-blink"></span>
          <span className="font-mono text-[10px] tracking-widest text-brand uppercase">
            SYSTEM: ONLINE // LATENCY: 12ms
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-rajdhani font-bold text-6xl lg:text-7xl leading-[0.95] uppercase tracking-tight">
          <span className="text-gradient">
            Quantum Precision.
          </span>
          <br />
          <span className="text-white">Gold Standard.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-gray-400 text-lg max-w-md leading-relaxed font-sans font-light">
          Algorithmic scalping executed in milliseconds. <br />
          <span className="text-white font-bold">92% win rate</span> on XAU/USD.
        </p>

        {/* CTA Button */}
        <div className="pt-4">
          <button 
            onClick={() => document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-brand text-white font-mono font-bold text-lg h-[56px] px-10 clip-angled hover:brightness-110 transition-all duration-300 active:scale-95 shadow-[0_0_20px_rgba(236,91,19,0.3)] hover:shadow-[0_0_30px_rgba(236,91,19,0.5)]"
          >
            INIT_SYSTEM
          </button>
        </div>

        {/* HUD Elements */}
        <div className="flex space-x-8 pt-8 border-t border-white/10">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-gray-500 font-mono tracking-tighter mb-1">
              Current Vector
            </span>
            <span className="text-brand font-mono font-bold">XAU.USD_AUTO</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-gray-500 font-mono tracking-tighter mb-1">
              Protocol
            </span>
            <span className="text-white font-mono font-bold">E_NEXUS_v4.2</span>
          </div>
        </div>
      </div>

      {/* Visualization Column */}
      <div className="absolute inset-0 z-0 flex justify-center items-center opacity-20 pointer-events-none lg:static lg:opacity-100 lg:pointer-events-auto lg:h-[500px]">
        {/* Neural Core Wrapper */}
        <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] animate-float will-change-transform">
          {/* Glowing Core Sphere */}
          <div className="absolute inset-0 rounded-full bg-brand/10 blur-[80px]"></div>
          
          {/* Outer Ring */}
          <div className="absolute inset-10 md:inset-20 rounded-full border-2 border-brand/30 flex items-center justify-center animate-spin-slow will-change-transform">
            <div className="w-full h-px bg-brand/50"></div>
          </div>
          
          {/* Inner Ring */}
          <div className="absolute inset-20 md:inset-32 rounded-full border border-gold/40 animate-spin-reverse-slow border-dashed will-change-transform"></div>
          
          {/* Central Core */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full glass-panel flex items-center justify-center shadow-[0_0_30px_rgba(236,91,19,0.3)] overflow-hidden relative border border-brand/40 z-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand/20 to-transparent"></div>
              <span className="z-10 text-brand font-rajdhani text-3xl md:text-4xl font-bold tracking-widest animate-pulse">
                NEXUS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
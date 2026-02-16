import React from 'react';

const Navbar: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const NavButton: React.FC<{ name: string; id: string }> = ({ name, id }) => (
    <button 
      onClick={() => scrollTo(id)}
      className="text-xs font-bold uppercase tracking-widest transition-colors text-gray-400 hover:text-brand"
    >
      {name}
    </button>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] glass-panel border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">hub</span>
          </div>
          <span className="font-rajdhani font-bold text-xl tracking-tighter text-white group-hover:text-brand transition-colors uppercase">
            EKAN NEXUS
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <NavButton name="The Void" id="hero" />
          <NavButton name="Logic" id="architecture" />
          <NavButton name="Simulator" id="simulator" />
          <NavButton name="Pricing" id="pricing" />
          <button className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white">Login</button>
        </div>
        <button className="btn-cyber px-6 py-2 text-xs rounded-sm font-bold bg-brand text-white">
          GET_STARTED
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

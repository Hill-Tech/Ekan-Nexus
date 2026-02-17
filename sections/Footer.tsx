import React from 'react';
import { useInView } from '../hooks/useInView';

const Footer: React.FC = () => {
  const { ref, isInView } = useInView(0.1);

  return (
    <footer className="w-full border-t border-white/10 py-12 px-6 bg-void relative z-20" ref={ref}>
      <div className={`max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 reveal ${isInView ? 'active' : ''}`}>
        
        {/* Branding Area */}
        <div className="flex flex-col gap-2 items-center md:items-start">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand rounded-full shadow-[0_0_10px_#ec5b13]"></div>
            <span className="font-rajdhani font-bold text-xl tracking-tighter text-white">EKAN NEXUS</span>
          </div>
          <p className="text-gray-500 text-xs tracking-widest font-mono">
            © 2024 NEURAL GATEWAY SYSTEMS
          </p>
        </div>

        {/* Footer Links */}
        <nav className="flex flex-wrap justify-center gap-8 text-sm font-medium tracking-wide">
          {['Network_Status', 'Documentation', 'Terminal', 'Privacy_Protocol'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-gray-400 hover:text-brand transition-colors uppercase font-mono text-[10px]"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Social/Status */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-brand/10 border border-brand/20 rounded-full">
            <div className="w-2 h-2 bg-brand rounded-full animate-pulse"></div>
            <span className="text-[10px] text-brand font-bold uppercase tracking-tighter font-mono">
              System_Online
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

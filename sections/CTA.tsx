import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-void/80">
        <div className="max-w-4xl mx-auto glass-panel p-12 rounded-3xl text-center relative border-brand/30 shadow-[0_0_50px_rgba(236,91,19,0.1)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-brand rounded-2xl flex items-center justify-center rotate-45">
                <span className="material-symbols-outlined text-white -rotate-45 text-3xl">terminal</span>
            </div>
            <h2 className="text-4xl font-rajdhani font-bold text-white mb-6 uppercase tracking-tight mt-4">Ready to enter the nexus?</h2>
            <p className="text-gray-400 mb-10 max-w-xl mx-auto font-sans">Join 1,200+ active nodes running our quantum-standard trading protocols daily.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-cyber px-10 py-4 text-sm uppercase font-bold font-mono">Initialize_Access</button>
                <button 
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} 
                  className="px-10 py-4 border border-white/20 rounded-sm text-xs font-bold uppercase hover:bg-white/5 transition-colors font-mono"
                >
                  View_Packages
                </button>
            </div>
        </div>
    </section>
  );
};

export default CTA;

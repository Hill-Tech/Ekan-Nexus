import React from 'react';
import { useInView } from '../hooks/useInView';

const CTA: React.FC = () => {
  const { ref, isInView } = useInView(0.2);

  return (
    <section className="py-32 px-6 bg-void relative" ref={ref}>
        <div className={`max-w-4xl mx-auto glass-panel p-16 rounded-3xl text-center relative border border-brand/20 shadow-[0_0_30px_rgba(0,0,0,0.5)] reveal ${isInView ? 'active' : ''}`}>
            
            {/* Top Icon */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-brand rounded-2xl flex items-center justify-center rotate-45 shadow-[0_0_20px_rgba(236,91,19,0.4)] z-20">
                <span className="material-symbols-outlined text-white -rotate-45 text-4xl">terminal</span>
            </div>

            <div className="mt-8">
                <h2 className="text-4xl md:text-5xl font-rajdhani font-bold text-white mb-6 uppercase tracking-tight">Ready to enter the nexus?</h2>
                <p className="text-gray-400 mb-12 max-w-xl mx-auto font-sans text-lg">
                    Join 1,200+ active nodes running our quantum-standard trading protocols daily.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <button className="btn-cyber px-10 py-4 bg-brand text-white text-sm uppercase font-bold font-mono tracking-widest hover:brightness-110 transition-all shadow-[0_0_20px_rgba(236,91,19,0.2)]">
                        INITIALIZE_ACCESS
                    </button>
                    <button 
                      onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} 
                      className="px-10 py-4 border border-white/20 rounded-sm text-xs font-bold uppercase hover:bg-white/5 hover:border-white/40 transition-all font-mono tracking-widest text-white"
                    >
                      VIEW_PACKAGES
                    </button>
                </div>
            </div>
        </div>
    </section>
  );
};

export default CTA;
import React from 'react';
import { useInView } from '../hooks/useInView';

const Newsletter: React.FC = () => {
  const { ref, isInView } = useInView(0.2);

  return (
    <section className="py-20 px-6 border-t border-white/10 bg-black relative z-10" ref={ref}>
        <div className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 reveal ${isInView ? 'active' : ''}`}>
            <div className="max-w-md text-left">
                <h3 className="text-2xl font-rajdhani font-bold text-white mb-2 uppercase tracking-tight">NEURAL_UPDATES</h3>
                <p className="text-gray-500 text-sm font-sans leading-relaxed">
                    Get low-latency signals and system updates delivered directly to your inbox.
                </p>
            </div>
            
            <form className="flex-grow max-w-lg w-full flex gap-0" onSubmit={e => e.preventDefault()}>
                <input 
                    type="email" 
                    placeholder="OPERATOR_EMAIL@DOMAIN.COM" 
                    className="flex-grow bg-white/5 border border-white/10 rounded-l-sm px-6 py-4 text-sm focus:border-brand focus:bg-white/10 outline-none transition-colors font-mono text-white placeholder-gray-600"
                />
                <button className="bg-brand px-8 py-4 font-bold text-xs uppercase tracking-widest hover:brightness-110 font-mono text-white rounded-r-sm transition-all shadow-[0_0_15px_rgba(236,91,19,0.2)]">
                    Subscribe
                </button>
            </form>
        </div>
    </section>
  );
};

export default Newsletter;
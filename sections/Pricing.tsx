import React from 'react';
import { useInView } from '../hooks/useInView';

const Pricing: React.FC = () => {
  const { ref, isInView } = useInView(0.1);
  const plans = [
    { 
      name: 'STARTER', 
      price: '47', 
      bots: '2 Active Bots', 
      features: [
        { name: 'Basic Nexus Access', desc: 'Standard entry point to the ecosystem.' },
        { name: 'Standard Latency', desc: 'Routing via public nodes (~150ms).' }
      ], 
      active: false 
    },
    { 
      name: 'PRO', 
      price: '97', 
      bots: '10 Active Bots', 
      features: [
        { name: 'Full Nexus Integration', desc: 'Unrestricted access to all liquidity pools.' },
        { name: 'Zero Latency Grid', desc: 'Direct fiber connection (<10ms).' },
        { name: '24/7 Neural Support', desc: 'AI-driven real-time troubleshooting.' }
      ], 
      active: true 
    },
    { 
      name: 'INSTITUTIONAL', 
      price: '497', 
      bots: 'Unlimited Instances', 
      features: [
        { name: 'Custom Grid Solutions', desc: 'Bespoke algorithms for high volume.' },
        { name: 'Dedicated Node Server', desc: 'Private hardware for maximum throughput.' },
        { name: 'API Full Access', desc: 'Read/Write access for external systems.' }
      ], 
      active: false 
    }
  ];

  return (
    <section className="py-24 px-6 relative z-10 bg-void" id="pricing" ref={ref}>
      <div className="max-w-7xl mx-auto w-full">
        <div className={`text-center mb-16 reveal ${isInView ? 'active' : ''}`}>
          <h2 className="text-brand font-rajdhani text-sm tracking-[0.3em] uppercase mb-4 font-bold">
            Pricing Architecture
          </h2>
          <h1 className="text-4xl md:text-5xl font-rajdhani font-bold text-white uppercase">
            Access Levels
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <div 
              key={plan.name} 
              className={`glass-panel rounded-2xl p-8 flex flex-col relative transition-all duration-300 reveal ${isInView ? 'active' : ''} ${index === 1 ? 'delay-200' : index === 2 ? 'delay-300' : 'delay-100'} ${plan.active ? 'scale-105 border-brand bg-brand/5 h-[580px] z-10' : 'h-[540px] border-white/10 hover:-translate-y-2'}`}
            >
              {plan.active && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-white font-bold text-[10px] py-1.5 px-6 rounded-full font-rajdhani tracking-widest shadow-[0_0_15px_#ec5b13]">
                  MOST POPULAR
                </div>
              )}
              <div className="mb-8 mt-4">
                <h3 className={`font-rajdhani text-xl tracking-widest uppercase font-bold ${plan.active ? 'text-brand' : 'text-gray-400'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline mt-4">
                  <span className="font-rajdhani text-6xl font-bold text-white tracking-tight">${plan.price}</span>
                  <span className="text-gray-500 ml-2 font-mono text-xs">/mo</span>
                </div>
              </div>
              <ul className="space-y-5 mb-10 flex-grow text-sm text-gray-300 font-sans">
                {plan.features.map((f) => (
                  <li key={f.name} className="flex items-center gap-3 group/tooltip relative w-fit cursor-help">
                    <span className="text-brand font-bold text-lg">✓</span>
                    <span className="border-b border-dotted border-gray-600 group-hover/tooltip:border-brand transition-colors">{f.name}</span>
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-black/95 backdrop-blur-xl border border-brand/30 rounded text-xs text-gray-300 opacity-0 group-hover/tooltip:opacity-100 transition-all duration-200 pointer-events-none z-50 shadow-[0_0_20px_rgba(236,91,19,0.2)] translate-y-2 group-hover/tooltip:translate-y-0 text-center">
                      {f.desc}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-brand/30"></div>
                    </div>
                  </li>
                ))}
                <li className="flex items-center gap-3">
                  <span className="text-brand font-bold text-lg">✓</span> {plan.bots}
                </li>
              </ul>
              <div className="mt-auto">
                <button className="btn-cyber font-rajdhani w-full py-4 text-sm font-bold uppercase tracking-widest bg-brand hover:brightness-110 text-white shadow-[0_0_20px_rgba(236,91,19,0.2)] transition-all">
                  DEPLOY_BOT
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
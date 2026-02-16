import React from 'react';

const Pricing: React.FC = () => {
  const plans = [
    { name: 'STARTER', price: '47', bots: '2 Active Bots', features: ['Basic Nexus Access', 'Standard Latency'], active: false },
    { name: 'PRO', price: '97', bots: '10 Active Bots', features: ['Full Nexus Integration', 'Zero Latency Grid', '24/7 Neural Support'], active: true },
    { name: 'INSTITUTIONAL', price: '497', bots: 'Unlimited Instances', features: ['Custom Grid Solutions', 'Dedicated Node Server', 'API Full Access'], active: false }
  ];

  return (
    <section className="py-24 px-6 relative z-10 bg-void" id="pricing">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-brand font-rajdhani text-sm tracking-[0.3em] uppercase mb-4 font-bold">
            Pricing Architecture
          </h2>
          <h1 className="text-4xl md:text-5xl font-rajdhani font-bold text-white uppercase">
            Access Levels
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan) => (
            <div 
              key={plan.name} 
              className={`glass-panel rounded-2xl p-8 flex flex-col transition-all duration-300 ${plan.active ? 'scale-105 border-brand/50 bg-brand/5 h-[580px] z-10' : 'h-[500px] border-white/10 hover:-translate-y-2'}`}
            >
              {plan.active && (
                <div className="bg-brand text-white font-bold text-[10px] py-1 px-4 rounded-full font-rajdhani tracking-widest self-center -mt-12 mb-8">
                  MOST POPULAR
                </div>
              )}
              <div className="mb-8">
                <h3 className={`font-rajdhani text-xl tracking-widest uppercase font-bold ${plan.active ? 'text-brand' : 'text-gray-400'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline mt-4">
                  <span className="font-rajdhani text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-500 ml-2 font-mono text-xs">/mo</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow text-sm text-gray-300 font-sans">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="text-brand font-bold">✓</span> {f}
                  </li>
                ))}
                <li className="flex items-center gap-3">
                  <span className="text-brand font-bold">✓</span> {plan.bots}
                </li>
              </ul>
              <div className="mt-auto">
                <button className={`btn-cyber font-rajdhani w-full py-4 text-sm font-bold uppercase tracking-widest ${!plan.active && 'bg-gray-800 hover:bg-gray-700'}`}>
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

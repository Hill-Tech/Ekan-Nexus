import React, { useState, useMemo } from 'react';
import { RiskLevel } from '../types';
import { useInView } from '../hooks/useInView';

const Simulator: React.FC = () => {
  const { ref, isInView } = useInView(0.2);
  const [capital, setCapital] = useState<number>(5000);
  const [risk, setRisk] = useState<RiskLevel>('low');

  const riskSettings = useMemo(() => {
    switch (risk) {
      case 'low':
        return { multiplier: 0.12, color: '#10b981', shadow: 'rgba(16, 185, 129, 0.4)' };
      case 'balanced':
        return { multiplier: 0.28, color: '#ec5b13', shadow: 'rgba(236, 91, 19, 0.4)' };
      case 'high':
        return { multiplier: 0.45, color: '#ef4444', shadow: 'rgba(239, 68, 68, 0.4)' };
    }
  }, [risk]);

  const projectedYield = Math.floor(capital * riskSettings.multiplier);

  return (
    <section className="py-24 px-4 md:px-8 flex justify-center bg-void/50" id="simulator" ref={ref}>
      <div className={`glass-panel w-full max-w-6xl rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-center relative overflow-hidden border border-brand/10 reveal ${isInView ? 'active' : ''}`}>
        
        {/* Input Area */}
        <div className="w-full lg:w-2/5 space-y-10 relative z-10">
          <header>
            <h1 className="text-[10px] font-bold tracking-[0.2em] text-brand mb-2 uppercase font-mono">
              Ekan Nexus // Calculator
            </h1>
            <p className="text-slate-400 text-sm">
              Configure your parameters to project ecosystem yields.
            </p>
          </header>

          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <label className="text-[10px] font-semibold tracking-wider text-slate-300 uppercase font-sans">
                Initial Capital
              </label>
              <span className="font-mono text-3xl text-white font-bold tracking-tight">
                ${capital.toLocaleString()}
              </span>
            </div>
            <div className="relative pt-2">
                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer focus:outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:shadow-[0_0_10px_#ec5b13] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white"
                />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-semibold tracking-wider text-slate-300 uppercase font-sans">
              Risk Profile
            </label>
            <div className="flex p-1 bg-white/5 rounded-full border border-white/10">
              {(['low', 'balanced', 'high'] as RiskLevel[]).map((level) => (
                <button
                  key={level}
                  onClick={() => setRisk(level)}
                  className={`flex-1 py-3 px-4 rounded-full text-[10px] font-bold transition-all duration-300 uppercase font-mono ${
                    risk === level
                      ? 'bg-white/10 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Area */}
        <div className="w-full lg:w-3/5 flex flex-col items-center lg:items-end text-right relative z-10">
          
          {/* Dynamic SVG Chart */}
          <div className="w-full aspect-[16/9] relative mb-8 rounded-lg overflow-hidden border border-white/5 bg-black/20">
             <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
               <defs>
                 <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                   <stop offset="0%" stopColor={riskSettings.color} stopOpacity="0.3" />
                   <stop offset="100%" stopColor={riskSettings.color} stopOpacity="0" />
                 </linearGradient>
               </defs>
               
               {/* Static background curve */}
               <path 
                 d="M0 180 Q 50 170, 100 150 T 200 110 T 300 80 T 400 40 L 400 200 L 0 200 Z" 
                 fill="url(#chartFill)" 
                 className="transition-all duration-700 ease-in-out"
               />
               
               {/* Animated Path */}
               <path 
                 d="M0 180 Q 50 170, 100 150 T 200 110 T 300 80 T 400 40"
                 fill="none" 
                 stroke={riskSettings.color} 
                 strokeWidth="3"
                 strokeLinecap="round"
                 className="chart-path transition-all duration-700 ease-in-out"
                 style={{ 
                    filter: `drop-shadow(0 0 8px ${riskSettings.color})`,
                    strokeDasharray: 1000,
                    strokeDashoffset: 0,
                    animation: 'draw 2s ease-out forwards'
                 }}
               />
             </svg>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase font-rajdhani">
              Projected Monthly Yield
            </p>
            <div 
              className="font-rajdhani text-6xl md:text-7xl font-bold text-white transition-colors duration-300"
              style={{ textShadow: `0 0 30px ${riskSettings.shadow}` }}
            >
              ${projectedYield.toLocaleString()}
            </div>
            <p className="text-[11px] text-slate-400 font-mono italic">
              *Based on historical performance & current market volatility.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Simulator;

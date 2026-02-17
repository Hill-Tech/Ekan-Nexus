import React from 'react';
import { useInView } from '../hooks/useInView';

const LogicStream: React.FC = () => {
  const { ref, isInView } = useInView(0.1);

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-void" id="architecture" ref={ref}>
      <div className={`max-w-4xl mx-auto text-center mb-24 relative z-10 reveal ${isInView ? 'active' : ''}`}>
        <h2 className="text-brand text-sm font-bold tracking-[0.3em] mb-4 uppercase font-rajdhani">
          The Architecture
        </h2>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-rajdhani">
          THE LOGIC STREAM
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto font-light text-lg font-sans">
          Decentralized kinetic processing powering the Ekan Nexus ecosystem.
        </p>
      </div>

      <div className="max-w-6xl mx-auto relative px-6">
        {/* Central Laser Spine with Flow Animation */}
        <div className={`absolute left-1/2 top-0 bottom-0 w-0.5 bg-[linear-gradient(to_bottom,transparent,#ec5b13,transparent)] bg-[length:100%_200%] animate-flow -translate-x-1/2 z-20 md:z-0 block opacity-50 shadow-[0_0_10px_#ec5b13] transition-opacity duration-1000 pointer-events-none ${isInView ? 'opacity-50' : 'opacity-0'}`}></div>

        {/* Phase 1 */}
        <div className={`flex flex-col md:flex-row items-center justify-start mb-32 relative z-10 reveal delay-100 ${isInView ? 'active' : ''}`}>
          <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-3 h-3 bg-brand rounded-full shadow-[0_0_15px_#ec5b13] -translate-x-1/2 animate-pulse-fast z-30"></div>
          
          <div className="w-full md:w-[45%] md:pr-12 text-center md:text-right order-1">
            <div className="glass-panel p-8 rounded-2xl hover:border-brand/50 transition-all duration-500 group cursor-default relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-20 h-20 bg-brand/5 rounded-bl-full -mr-10 -mt-10 transition-all group-hover:scale-150"></div>
              
              <div className="flex items-center justify-center md:justify-end mb-4 relative z-10">
                <span className="text-brand/50 font-rajdhani font-bold text-xl mr-4">01</span>
                <div className="p-3 bg-brand/10 rounded-full group-hover:bg-brand/20 transition-colors">
                  <span className="material-symbols-outlined text-brand">language</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand transition-colors font-rajdhani uppercase relative z-10">Data Ingestion</h3>
              <p className="text-gray-400 leading-relaxed text-sm relative z-10">
                Our cyber-kinetic edge nodes capture multi-dimensional data streams across the network, normalizing raw input with sub-millisecond latency.
              </p>
            </div>
          </div>
        </div>

        {/* Phase 2 */}
        <div className={`flex flex-col md:flex-row items-center justify-end mb-32 relative z-10 reveal delay-300 ${isInView ? 'active' : ''}`}>
          <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-3 h-3 bg-brand rounded-full shadow-[0_0_15px_#ec5b13] -translate-x-1/2 animate-pulse-fast [animation-delay:0.5s] z-30"></div>
          
          <div className="w-full md:w-[45%] md:pl-12 text-center md:text-left">
             <div className="glass-panel p-8 rounded-2xl hover:border-brand/50 transition-all duration-500 group cursor-default relative overflow-hidden backdrop-blur-xl">
               <div className="absolute top-0 left-0 w-20 h-20 bg-brand/5 rounded-br-full -ml-10 -mt-10 transition-all group-hover:scale-150"></div>
              
              <div className="flex items-center justify-center md:justify-start mb-4 relative z-10">
                <div className="p-3 bg-brand/10 rounded-full group-hover:bg-brand/20 transition-colors">
                   <span className="material-symbols-outlined text-brand">psychology</span>
                </div>
                <span className="text-brand/50 font-rajdhani font-bold text-xl ml-4">02</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand transition-colors font-rajdhani uppercase relative z-10">Pattern Recognition</h3>
              <p className="text-gray-400 leading-relaxed text-sm relative z-10">
                Deep-sync neural layers analyze kinetic signals to identify emerging trends, anomaly clusters, and predictive cycles within the stream.
              </p>
            </div>
          </div>
        </div>

         {/* Phase 3 */}
         <div className={`flex flex-col md:flex-row items-center justify-start relative z-10 reveal delay-500 ${isInView ? 'active' : ''}`}>
          <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-3 h-3 bg-brand rounded-full shadow-[0_0_15px_#ec5b13] -translate-x-1/2 animate-pulse-fast [animation-delay:1s] z-30"></div>
          
          <div className="w-full md:w-[45%] md:pr-12 text-center md:text-right order-1">
            <div className="glass-panel p-8 rounded-2xl hover:border-brand/50 transition-all duration-500 group cursor-default relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-20 h-20 bg-brand/5 rounded-bl-full -mr-10 -mt-10 transition-all group-hover:scale-150"></div>

              <div className="flex items-center justify-center md:justify-end mb-4 relative z-10">
                <span className="text-brand/50 font-rajdhani font-bold text-xl mr-4">03</span>
                <div className="p-3 bg-brand/10 rounded-full group-hover:bg-brand/20 transition-colors">
                    <span className="material-symbols-outlined text-brand">bolt</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand transition-colors font-rajdhani uppercase relative z-10">Execution</h3>
              <p className="text-gray-400 leading-relaxed text-sm relative z-10">
                Automated smart-contracts trigger instantly based on verified logic, deploying resources across the Nexus with surgical precision.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LogicStream;
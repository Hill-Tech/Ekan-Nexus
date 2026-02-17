import React from 'react';
import { TradeData } from '../types';
import { useInView } from '../hooks/useInView';

const TRADES: TradeData[] = [
  { pair: 'XAUUSD', time: '14:02:05', type: 'BUY', price: '1932.50', profit: '+$420.00' },
  { pair: 'BTCUSD', time: '14:02:12', type: 'SELL', price: '64210.00', profit: '+$1,120.50' },
  { pair: 'EURUSD', time: '14:02:45', type: 'BUY', price: '1.0842', profit: '+$85.00' },
  { pair: 'GBPUSD', time: '14:03:01', type: 'BUY', price: '1.2640', profit: '+$210.20' },
  { pair: 'USDJPY', time: '14:03:15', type: 'SELL', price: '148.20', profit: '+$310.00' },
  { pair: 'ETHUSD', time: '14:03:30', type: 'BUY', price: '3450.00', profit: '+$890.00' },
];

const TradeCard: React.FC<{ trade: TradeData; className?: string; style?: React.CSSProperties }> = ({ trade, className, style }) => (
  <div 
    className={`glass-panel p-4 min-w-[280px] flex flex-col gap-2 rounded-sm border-brand/20 hover:border-brand/60 transition-colors group ${className || ''}`}
    style={style}
  >
    <div className="flex justify-between items-center">
      <span className="font-bold text-white text-md font-rajdhani">{trade.pair}</span>
      <span className="font-mono text-[9px] text-gray-500">{trade.time} UTC</span>
    </div>
    <div className="flex justify-between items-end">
      <div>
        <span
          className={`text-[10px] font-mono font-bold px-2 py-0.5 border rounded-full ${
            trade.type === 'BUY'
              ? 'text-emerald-400 border-emerald-400/30'
              : 'text-red-500 border-red-500/30'
          }`}
        >
          {trade.type}
        </span>
        <p className="font-mono text-[11px] mt-1 text-gray-400">@ {trade.price}</p>
      </div>
      <div className="text-right">
        <span className="text-brand font-mono text-md font-bold shadow-brand/20 drop-shadow-md">
          {trade.profit}
        </span>
      </div>
    </div>
  </div>
);

const Ticker: React.FC = () => {
  const { ref, isInView } = useInView(0.1);

  return (
    <section ref={ref} className="w-full bg-black/40 backdrop-blur-md border-y border-brand/20 py-6 relative overflow-hidden z-20">
      {/* Header Label */}
      <div className={`container mx-auto px-6 mb-4 reveal ${isInView ? 'active' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-brand rounded-full animate-pulse"></div>
          <h2 className="font-mono text-[10px] tracking-widest text-brand uppercase">
            LIVE_TRADE_LOG
          </h2>
        </div>
      </div>

      {/* Infinite Scroll Ticker */}
      <div className="flex gap-6 animate-ticker w-max hover:[animation-play-state:paused] ticker-content">
        {[...TRADES, ...TRADES, ...TRADES, ...TRADES].map((trade, idx) => (
          <TradeCard 
            key={`${trade.pair}-${idx}`} 
            trade={trade}
            className={`reveal ${isInView ? 'active' : ''}`}
            style={{ transitionDelay: `${Math.min(idx * 50, 1500)}ms` }}
          />
        ))}
      </div>
    </section>
  );
};

export default Ticker;

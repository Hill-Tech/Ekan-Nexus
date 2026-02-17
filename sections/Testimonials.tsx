import React from 'react';
import { useInView } from '../hooks/useInView';

const Testimonials: React.FC = () => {
  const { ref, isInView } = useInView(0.1);
  const testimonials = [
    { name: "S. VETROV", role: "Prop Trader", text: "The XAU/USD scalping logic is unlike anything I've seen. Latency is virtually zero." },
    { name: "M. CHEN", role: "Quant Lead", text: "Integration with my existing grid was seamless. The yield simulator is surprisingly accurate." },
    { name: "ALEX K.", role: "Retail Investor", text: "Started with the Starter plan, upgraded to Pro within a week. The ROI is undeniable." }
  ];

  return (
    <section className="py-24 px-6 bg-void relative overflow-hidden" ref={ref}>
        <div className="max-w-7xl mx-auto">
            <h2 className={`text-brand text-sm font-bold tracking-[0.3em] mb-12 text-center uppercase font-rajdhani reveal ${isInView ? 'active' : ''}`}>User_Feedback</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                    <div key={i} className={`glass-panel p-8 rounded-xl border-l-4 border-brand relative group hover:bg-white/5 transition-all reveal ${isInView ? 'active' : ''}`} style={{ transitionDelay: `${(i + 1) * 100}ms` }}>
                        <span className="material-symbols-outlined text-brand absolute top-4 right-4 opacity-30 text-3xl">format_quote</span>
                        <p className="text-gray-300 italic mb-6 text-sm leading-relaxed font-sans">"{t.text}"</p>
                        <div>
                            <p className="font-rajdhani font-bold text-white text-lg">{t.name}</p>
                            <p className="text-brand text-[10px] uppercase font-mono">{t.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Testimonials;

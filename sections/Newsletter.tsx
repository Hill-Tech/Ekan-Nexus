import React from 'react';

const Newsletter: React.FC = () => {
  return (
    <section className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-md">
                <h3 className="text-2xl font-rajdhani font-bold text-white mb-2">NEURAL_UPDATES</h3>
                <p className="text-gray-500 text-sm font-sans">Get low-latency signals and system updates delivered directly to your inbox.</p>
            </div>
            <form className="flex-grow max-w-lg w-full flex gap-2" onSubmit={e => e.preventDefault()}>
                <input 
                    type="email" 
                    placeholder="OPERATOR_EMAIL@DOMAIN.COM" 
                    className="flex-grow bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm focus:border-brand outline-none transition-colors font-mono text-white"
                />
                <button className="bg-brand px-6 py-3 font-bold text-xs uppercase tracking-widest hover:brightness-110 font-mono text-white">Subscribe</button>
            </form>
        </div>
    </section>
  );
};

export default Newsletter;

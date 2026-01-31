
import React, { useState, useRef } from 'react';
import Header from './components/Header';
import AniChat from './components/AniChat';
import ProductCard from './components/ProductCard';
import { FWD_PRODUCTS, ADVISOR_INFO, TESTIMONIALS } from './constants';
import { InsuranceProduct } from './types';

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<InsuranceProduct | null>(null);
  const [activeStrategy, setActiveStrategy] = useState<string | null>(null);

  const toggleStrategy = (fundName: string) => {
    setActiveStrategy(activeStrategy === fundName ? null : fundName);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 w-full py-20 flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="lg:w-3/5 z-10 text-center flex flex-col items-center lg:items-start lg:text-left">
              <div className="inline-block bg-orange-100 text-fwd-orange px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.3em] mb-6 animate-in fade-in slide-in-from-bottom-2">
                Esklusibo para sa ating mga Guro
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-[800] text-gray-900 leading-[0.9] mb-8 tracking-tighter animate-in fade-in slide-in-from-bottom-4 duration-700">
                Alagaan ang inyong <span className="text-fwd-orange">Kinabukasan.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-500 max-w-xl leading-relaxed mb-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 mx-auto lg:mx-0 text-center lg:text-left">
                Isang karangalan po na paglingkuran ang mga humuhubog ng isipan ng ating kabataan. Narito kami para sa inyong kapanatagan.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full">
                <a 
                  href={ADVISOR_INFO.messenger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-fwd-orange text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:brightness-110 transition-all hover:scale-105 text-center shadow-xl shadow-fwd-orange/20"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.452 5.508 3.727 7.274V22l3.322-1.823c.915.253 1.889.394 2.951.394 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.574l-2.541-2.712-4.965 2.712 5.456-5.795 2.607 2.712 4.9-2.712-5.457 5.795z"/></svg>
                  <span>Chat sa Messenger</span>
                </a>
                <button 
                   onClick={() => window.dispatchEvent(new CustomEvent('openAni'))}
                   className="w-full sm:w-auto group flex items-center justify-center space-x-3 px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest text-fwd-orange hover:bg-orange-50 transition-all border-2 border-fwd-orange/20"
                >
                  <span>Tanungin si Ani</span>
                  <div className="w-2 h-2 bg-fwd-orange rounded-full group-hover:scale-150 transition-transform"></div>
                </button>
              </div>
            </div>

            <div className="lg:w-2/5 relative animate-in fade-in slide-in-from-right-8 duration-1000">
              <div className="relative">
                <div className="absolute -inset-4 bg-orange-50 rounded-[3rem]"></div>
                <img 
                  src={ADVISOR_INFO.image} 
                  alt={ADVISOR_INFO.name} 
                  className="relative z-10 w-full aspect-[4/5] object-cover rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border-4 border-white"
                />
                <div className="absolute -bottom-8 -left-8 z-20 bg-white p-6 rounded-[2rem] shadow-2xl border border-gray-50 max-w-[200px]">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Inyong Katuwang</p>
                  <p className="text-sm font-extrabold text-gray-900 leading-tight">{ADVISOR_INFO.name}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="bg-fwd-black py-12">
            <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-around gap-8 text-center">
                <div>
                    <p className="text-fwd-orange text-3xl font-extrabold">24/7</p>
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mt-1">AI Guro Support</p>
                </div>
                <div>
                    <p className="text-fwd-orange text-3xl font-extrabold">160+</p>
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mt-1">Ligtas na Karamdaman</p>
                </div>
                <div>
                    <p className="text-fwd-orange text-3xl font-extrabold">₱0</p>
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mt-1">Medical Exam (The One)</p>
                </div>
            </div>
        </section>

        {/* Protection Plans Section */}
        <section id="plans" className="py-32">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Mga Planong Alay para sa Guro.</h2>
              <div className="w-20 h-1.5 bg-fwd-orange mx-auto rounded-full mb-6"></div>
              <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                Pinili namin ang pinaka-angkop na proteksyon para sa inyong propesyon at pamilya. I-click lamang ang messenger icon para sa direktang konsultasyon.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {FWD_PRODUCTS.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onSelect={(p) => setSelectedProduct(p)} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-32 bg-orange-50/30">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h4 className="text-fwd-orange font-bold text-xs uppercase tracking-[0.4em] mb-4">Mga Kwento ng Malasakit</h4>
              <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Mula sa Inyong mga Kasamahan.</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-500">
                  <div className="flex items-center space-x-4 mb-6">
                    <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover shadow-md" />
                    <div>
                      <p className="font-extrabold text-gray-900 leading-none mb-1">{t.name}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t.school}</p>
                    </div>
                  </div>
                  <div className="relative">
                    <span className="absolute -top-4 -left-2 text-6xl text-fwd-orange/10 font-serif leading-none">“</span>
                    <p className="text-gray-600 text-sm italic leading-relaxed relative z-10">
                      {t.quote}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Advisor Profile Section */}
        <section id="advisor" className="py-32 bg-gray-50/50">
          <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
                <div className="relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-fwd-orange/10 rounded-full blur-3xl"></div>
                    <img src={ADVISOR_INFO.image} alt={ADVISOR_INFO.name} className="relative z-10 w-full aspect-square object-cover rounded-[3rem] shadow-2xl border-8 border-white" />
                </div>
            </div>
            <div className="lg:w-1/2">
              <h4 className="text-fwd-orange font-bold text-xs uppercase tracking-[0.4em] mb-4">Kilalanin ang Inyong Kasama</h4>
              <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-8 tracking-tighter">
                {ADVISOR_INFO.name}
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed italic">
                "Bilang inyong Financial Advisor, tungkulin ko pong gabayan kayo sa bawat hakbang ng inyong financial journey. Ang bawat guro ay karapat-dapat sa isang kampanteng bukas."
              </p>
              
              <div className="space-y-6 mb-12">
                  <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-fwd-orange">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04kM12 21.48l.342-1.31M6.342 21.017A11.952 11.952 0 0012 21.48c1.947 0 3.799-.462 5.432-1.282m0-11.2a11.956 11.956 0 01-2.083 8.356" /></svg>
                      </div>
                      <span className="text-gray-900 font-bold uppercase tracking-widest text-xs">Licensed Financial Expert</span>
                  </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={ADVISOR_INFO.messenger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-4 bg-fwd-orange text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:brightness-110 transition-all shadow-2xl shadow-orange-500/20 active:scale-95"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.452 5.508 3.727 7.274V22l3.322-1.823c.915.253 1.889.394 2.951.394 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.574l-2.541-2.712-4.965 2.712 5.456-5.795 2.607 2.712 4.9-2.712-5.457 5.795z"/></svg>
                  <span>Mensahe sa Messenger</span>
                </a>
                <a 
                  href={ADVISOR_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-4 border-2 border-fwd-orange text-fwd-orange px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-orange-50 transition-all active:scale-95"
                >
                   <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  <span>Facebook Profile</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Primary Floating Messenger Button */}
      <a 
        href={ADVISOR_INFO.messenger}
        target="_blank"
        rel="noopener noreferrer"
        title="Direct Messenger"
        className="fixed bottom-6 left-6 w-16 h-16 bg-[#0084FF] text-white rounded-full shadow-2xl flex items-center justify-center z-[150] hover:scale-110 transition-transform active:scale-95 animate-bounce-slow"
      >
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.452 5.508 3.727 7.274V22l3.322-1.823c.915.253 1.889.394 2.951.394 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.574l-2.541-2.712-4.965 2.712 5.456-5.795 2.607 2.712 4.9-2.712-5.457 5.795z"/></svg>
      </a>

      <footer className="bg-white py-24 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
            {/* Corner Footer Logo */}
            <div className="flex flex-col items-center mb-12">
                <div className="bg-fwd-orange px-5 py-2.5 rounded-xl shadow-lg">
                    <span className="text-white font-[900] text-3xl tracking-tighter">FWD</span>
                </div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mt-3">Guro-Kalinga</span>
            </div>
            
            <p className="text-gray-900 font-extrabold text-sm mb-6 tracking-[0.2em] uppercase">Securing the legacy of those who teach.</p>
            
            <div className="space-y-2 mb-12">
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.3em]">© 2026 FWD Life Insurance Corporation. All rights reserved.</p>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.3em]">Regulated by the Insurance Commission</p>
                <p className="text-fwd-orange font-extrabold text-xs uppercase tracking-[0.2em] mt-2">Licensed Financial Advisor: {ADVISOR_INFO.name}</p>
            </div>

            <div className="max-w-3xl mx-auto pt-10 border-t border-gray-50">
                <p className="text-[9px] text-gray-300 leading-relaxed italic uppercase tracking-widest text-center px-4">
                  Disclaimer: Ang impormasyong nakasaad dito ay para sa layuning pang-edukasyon lamang. Lahat ng insurance products ay saklaw ng terms and conditions ng opisyal na policy contract mula sa FWD Philippines. Mangyaring kumonsulta sa inyong licensed advisor para sa mas detalyadong pagsusuri ng inyong pangangailangang pinansyal.
                </p>
            </div>
        </div>
      </footer>

      <AniChat />

      {/* Modern Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-fwd-black/90 backdrop-blur-md overflow-y-auto">
          <div className="bg-white rounded-[3rem] w-full max-w-4xl overflow-hidden animate-in fade-in zoom-in duration-300 my-8">
            <div className="flex flex-col lg:flex-row h-full">
                <div className="lg:w-2/5 relative h-64 lg:h-auto">
                    <img src={selectedProduct.image} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:bg-gradient-to-r"></div>
                    <div className="absolute bottom-8 left-8 text-white">
                        <span className="bg-fwd-orange px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 inline-block">Plan Detail</span>
                        <h2 className="text-4xl font-extrabold leading-tight tracking-tighter">{selectedProduct.name}</h2>
                    </div>
                </div>
                <div className="lg:w-3/5 p-12 max-h-[80vh] overflow-y-auto">
                    <button 
                        onClick={() => setSelectedProduct(null)}
                        className="absolute top-8 right-8 text-gray-400 hover:text-fwd-orange transition-colors"
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                    
                    <div className="mb-10">
                        <p className="text-xl text-gray-600 leading-relaxed font-medium mb-8 text-center lg:text-left">{selectedProduct.description}</p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {selectedProduct.benefits.map((b, i) => (
                            <div key={i} className="flex items-start space-x-3 p-5 bg-gray-50 rounded-[1.5rem] border border-gray-100">
                                <div className="w-6 h-6 bg-fwd-orange text-white rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <span className="text-sm font-bold text-gray-900 leading-snug">{b}</span>
                            </div>
                            ))}
                        </div>
                    </div>

                    {selectedProduct.investmentFunds && (
                        <div className="mb-10">
                            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-[0.3em] mb-6">Investment Performance</h3>
                            <div className="border border-gray-100 rounded-[2rem] overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50">
                                        <tr className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest">
                                            <th className="p-5">Fund</th>
                                            <th className="p-5 text-center">Risk</th>
                                            <th className="p-5 text-right">Returns</th>
                                            <th className="p-5"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {selectedProduct.investmentFunds.map((fund, idx) => (
                                            <React.Fragment key={idx}>
                                                <tr 
                                                  className="cursor-pointer hover:bg-orange-50 transition-colors group" 
                                                  onClick={() => toggleStrategy(fund.name)}
                                                >
                                                    <td className="p-5 font-extrabold text-sm text-gray-900">{fund.name}</td>
                                                    <td className="p-5 text-center">
                                                        <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${
                                                            fund.riskLevel === 'High' ? 'bg-red-100 text-red-600' :
                                                            fund.riskLevel === 'Medium' ? 'bg-orange-100 text-orange-600' :
                                                            'bg-green-100 text-green-600'
                                                        }`}>{fund.riskLevel}</span>
                                                    </td>
                                                    <td className="p-5 text-right font-extrabold text-green-600">{fund.perf1yr}</td>
                                                    <td className="p-5 text-right">
                                                        <svg 
                                                          className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${activeStrategy === fund.name ? 'rotate-180 text-fwd-orange' : ''}`} 
                                                          fill="none" 
                                                          stroke="currentColor" 
                                                          viewBox="0 0 24 24"
                                                        >
                                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                                        </svg>
                                                    </td>
                                                </tr>
                                                {activeStrategy === fund.name && (
                                                    <tr className="bg-orange-50/20">
                                                        <td colSpan={4} className="p-6 pt-0 animate-in fade-in slide-in-from-top-1 duration-300">
                                                            <div className="pt-4 border-t border-orange-100/50">
                                                                <p className="text-[10px] font-extrabold text-fwd-orange uppercase tracking-[0.2em] mb-2">Strategy & Objectives</p>
                                                                <p className="text-sm text-gray-600 leading-relaxed italic">
                                                                    {fund.strategy}
                                                                </p>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col gap-4">
                        <a 
                            href={ADVISOR_INFO.messenger}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-fwd-orange text-white py-5 rounded-2xl font-extrabold text-sm uppercase tracking-widest text-center hover:brightness-110 transition-all shadow-xl shadow-fwd-orange/20 flex items-center justify-center space-x-3 active:scale-95"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.452 5.508 3.727 7.274V22l3.322-1.823c.915.253 1.889.394 2.951.394 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.574l-2.541-2.712-4.965 2.712 5.456-5.795 2.607 2.712 4.9-2.712-5.457 5.795z"/></svg>
                            <span>Kausapin si Geromar sa Messenger</span>
                        </a>
                        <button 
                            onClick={() => setSelectedProduct(null)}
                            className="w-full text-gray-400 py-2 font-bold text-xs uppercase tracking-widest hover:text-gray-600 transition-all"
                        >
                            Bumalik sa Overview
                        </button>
                    </div>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

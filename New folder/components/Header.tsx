
import React from 'react';
import { ADVISOR_INFO } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-[100] border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Left Corner Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-fwd-orange px-3 py-1.5 rounded-lg shadow-sm">
              <span className="text-white font-[900] text-xl tracking-tighter">FWD</span>
            </div>
            <div className="hidden sm:flex flex-col border-l border-gray-100 pl-3">
              <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">Guro-Kalinga</span>
              <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter -mt-0.5">Partner for Life</span>
            </div>
          </div>

          {/* Right side nav and action */}
          <div className="flex items-center space-x-4 md:space-x-8">
            <nav className="hidden md:flex space-x-8">
              <a href="#plans" className="text-[10px] font-black text-gray-900 hover:text-fwd-orange transition-colors uppercase tracking-[0.2em]">Mga Plano</a>
              <a href="#advisor" className="text-[10px] font-black text-gray-900 hover:text-fwd-orange transition-colors uppercase tracking-[0.2em]">Iyong Advisor</a>
            </nav>
            
            <div className="flex items-center space-x-3">
              <a 
                href={ADVISOR_INFO.messenger}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat with Geromar"
                className="w-10 h-10 bg-blue-50 text-[#0084FF] rounded-full flex items-center justify-center hover:bg-blue-100 transition-all active:scale-95 shadow-sm border border-blue-100"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.452 5.508 3.727 7.274V22l3.322-1.823c.915.253 1.889.394 2.951.394 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.574l-2.541-2.712-4.965 2.712 5.456-5.795 2.607 2.712 4.9-2.712-5.457 5.795z"/></svg>
              </a>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('openAni'))}
                className="bg-fwd-orange text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-fwd-orange/20"
              >
                Tanungin si Ani
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


import React, { useState, useRef, useEffect } from 'react';
import { aniAssistant } from '../services/geminiService';
import { ChatMessage } from '../types';
import { ADVISOR_INFO } from '../constants';

const AniChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: `Mabuhay, Teacher! Isang mapagpalang araw po sa inyo. Ako po si Ani, ang inyong katuwang dito sa FWD Philippines. Batid ko po ang inyong dedikasyon sa paghubog ng kinabukasan ng ating mga kabataan. Narito po ako para tulungan kayong pangalagaan ang inyong sariling "pundar" at pamilya nang may malasakit. Paano ko po kayo matutulungang maging kampante ngayong araw, Ma'am/Sir?`,
      timestamp: new Date(),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleOpenAni = () => setIsOpen(true);
    window.addEventListener('openAni', handleOpenAni);
    return () => window.removeEventListener('openAni', handleOpenAni);
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      text: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const history = messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    const responseText = await aniAssistant.sendMessage(inputValue, history);

    const modelMessage: ChatMessage = {
      role: 'model',
      text: responseText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, modelMessage]);
    setIsLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-fwd-orange text-white rounded-full shadow-2xl flex items-center justify-center z-[150] hover:scale-110 transition-transform active:scale-95 group overflow-hidden"
      >
        {isOpen ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <div className="relative flex items-center justify-center">
             <div className="absolute inset-0 bg-white/20 animate-ping"></div>
             <span className="text-2xl">👩‍🏫</span>
          </div>
        )}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[90vw] md:w-[420px] h-[650px] max-h-[80vh] bg-white rounded-[2.5rem] shadow-2xl z-[150] flex flex-col overflow-hidden border border-gray-100 animate-in slide-in-from-bottom-4 duration-300 ease-out">
          <div className="bg-fwd-black p-6 text-white border-b border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-fwd-orange rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg">
                    A
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-fwd-black rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-extrabold text-lg leading-none">Ani</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-fwd-orange mt-1">FWD Guro-Kalinga Partner</p>
                </div>
              </div>
              <div className="text-[10px] bg-white/10 px-3 py-1 rounded-full font-bold uppercase tracking-widest text-white/60">
                Online po
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div
                  className={`max-w-[88%] p-5 rounded-[1.5rem] text-sm font-medium leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-fwd-orange text-white rounded-tr-none'
                      : 'bg-white text-gray-800 rounded-tl-none border border-gray-100/50'
                  }`}
                >
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
                  ))}
                  
                  {/* Smart Messenger Link Highlight inside the chat bubble */}
                  {msg.text.includes('m.me/geromar.albao') && (
                    <div className="mt-4">
                      <a 
                        href={ADVISOR_INFO.messenger}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-transform"
                      >
                         <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.452 5.508 3.727 7.274V22l3.322-1.823c.915.253 1.889.394 2.951.394 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.574l-2.541-2.712-4.965 2.712 5.456-5.795 2.607 2.712 4.9-2.712-5.457 5.795z"/></svg>
                        <span>Kausapin na si Geromar</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start animate-in fade-in duration-300">
                <div className="bg-white p-5 rounded-[1.5rem] rounded-tl-none border border-gray-100 shadow-sm flex space-x-2">
                  <div className="w-2 h-2 bg-fwd-orange rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-fwd-orange rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-fwd-orange rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-5 bg-white border-t border-gray-100">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Tanungin po si Ani, Teacher..."
                className="w-full bg-gray-100 border-none rounded-[1.5rem] px-6 py-4 pr-14 text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-fwd-orange/10 focus:bg-white transition-all placeholder:text-gray-400"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="absolute right-2 w-10 h-10 bg-fwd-orange text-white rounded-full flex items-center justify-center hover:brightness-110 transition-all disabled:opacity-20 disabled:grayscale shadow-lg shadow-fwd-orange/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
            <div className="flex items-center justify-center space-x-2 mt-4">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <p className="text-[9px] text-gray-400 uppercase font-black tracking-[0.2em]">
                Selyadong Proteksyon para sa inyo, Teacher
              </p>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default AniChat;

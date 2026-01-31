
import React, { useState } from 'react';

const InquiryForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    address: '',
    phone: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    // In a real app, this data would be sent to a backend or Geromar's email
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-[3rem] p-12 text-center shadow-2xl shadow-orange-500/5 border border-orange-100 animate-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-extrabold text-gray-900 mb-4">Maraming Salamat, Teacher!</h3>
        <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
          Natanggap na po namin ang inyong detalye. Asahan po ninyo ang tawag o mensahe mula kay Geromar Albao sa loob ng 24 oras para sa inyong libreng konsultasyon.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-fwd-orange font-bold uppercase tracking-widest text-xs hover:underline"
        >
          Mag-fill out ulit para sa ibang plano
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-orange-500/5 border border-gray-50">
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Simulan ang Iyong Proteksyon</h3>
        <p className="text-gray-500 font-medium">Teacher, punan lamang ang form na ito para sa inyong esklusibong financial assessment.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Buong Pangalan (Name)</label>
            <input 
              required
              type="text"
              placeholder="Hal: Maria Santos"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-fwd-orange/5 focus:bg-white focus:border-fwd-orange/30 transition-all"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Edad (Age)</label>
            <input 
              required
              type="number"
              placeholder="Hal: 35"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-fwd-orange/5 focus:bg-white focus:border-fwd-orange/30 transition-all"
              value={formData.age}
              onChange={(e) => setFormData({...formData, age: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Tirahan (Complete Address)</label>
          <input 
            required
            type="text"
            placeholder="Barangay, City, Province"
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-fwd-orange/5 focus:bg-white focus:border-fwd-orange/30 transition-all"
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Numero ng Cellphone</label>
            <input 
              required
              type="tel"
              placeholder="09XX XXX XXXX"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-fwd-orange/5 focus:bg-white focus:border-fwd-orange/30 transition-all"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
            <input 
              required
              type="email"
              placeholder="teacher@email.com"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-fwd-orange/5 focus:bg-white focus:border-fwd-orange/30 transition-all"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>

        <div className="pt-6">
          <button 
            type="submit"
            className="w-full bg-fwd-orange text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-fwd-orange/20 hover:brightness-110 transition-all active:scale-[0.98]"
          >
            Ipadala ang Detalye kay Geromar
          </button>
          <p className="text-[9px] text-center text-gray-400 mt-6 uppercase font-bold tracking-widest">
            🛡️ Ang inyong impormasyon ay selyado at protektado sa ilalim ng Data Privacy Act.
          </p>
        </div>
      </form>
    </div>
  );
};

export default InquiryForm;

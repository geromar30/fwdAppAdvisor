
import React, { useState } from 'react';
import { InsuranceProduct } from '../types';
import PerformanceChart from './PerformanceChart';
import { ADVISOR_INFO } from '../constants';

interface ProductCardProps {
  product: InsuranceProduct;
  onSelect: (product: InsuranceProduct) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const [activeFundIndex, setActiveFundIndex] = useState(0);

  const hasFunds = product.investmentFunds && product.investmentFunds.length > 0;
  const activeFund = hasFunds ? product.investmentFunds![activeFundIndex] : null;

  return (
    <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:border-fwd-orange/30 hover:shadow-2xl hover:shadow-orange-500/5 transition-all duration-500 group flex flex-col h-full">
      <div className="h-64 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-6 left-6">
          <span className="bg-fwd-black text-white px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-xl">
            {product.category}
          </span>
        </div>
      </div>
      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-2xl font-extrabold text-gray-900 mb-2 group-hover:text-fwd-orange transition-colors">{product.name}</h3>
        <p className="text-gray-400 text-xs font-bold mb-4 uppercase tracking-wider">{product.tagline}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {product.description}
        </p>

        {hasFunds && (
          <div className="mb-6 pt-6 border-t border-gray-50">
            <div className="flex flex-wrap gap-2 mb-4">
              {product.investmentFunds!.map((fund, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveFundIndex(idx);
                  }}
                  className={`text-[9px] font-extrabold px-3 py-1 rounded-full border transition-all uppercase tracking-tighter ${
                    activeFundIndex === idx
                      ? 'bg-fwd-orange border-fwd-orange text-white'
                      : 'bg-white border-gray-100 text-gray-400 hover:border-fwd-orange/50 hover:text-fwd-orange'
                  }`}
                >
                  {fund.name}
                </button>
              ))}
            </div>
            {activeFund && <PerformanceChart fund={activeFund} />}
          </div>
        )}

        <div className="mt-auto space-y-3 pt-4">
          <button 
            onClick={() => onSelect(product)}
            className="w-full bg-fwd-orange text-white py-4 rounded-2xl font-bold text-sm tracking-widest uppercase hover:brightness-110 shadow-lg shadow-fwd-orange/10 transition-all flex items-center justify-center space-x-2 active:scale-95"
          >
            <span>Tignan ang Detalye</span>
          </button>
          
          <a 
            href={ADVISOR_INFO.messenger}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full border-2 border-fwd-orange/20 text-fwd-orange py-4 rounded-2xl font-bold text-xs tracking-widest uppercase hover:bg-orange-50 transition-all flex items-center justify-center space-x-2 active:scale-95"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.452 5.508 3.727 7.274V22l3.322-1.823c.915.253 1.889.394 2.951.394 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.574l-2.541-2.712-4.965 2.712 5.456-5.795 2.607 2.712 4.9-2.712-5.457 5.795z"/></svg>
            <span>Chat kay Geromar</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

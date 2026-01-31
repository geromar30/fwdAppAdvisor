
import React, { useState } from 'react';
import { InvestmentFund } from '../types';

interface PerformanceChartProps {
  fund: InvestmentFund;
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ fund }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const width = 300;
  const height = 100;
  const paddingX = 15;
  const paddingY = 20;
  
  const data = fund.history;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  
  const points = data.map((val, i) => ({
    x: paddingX + (i * (width - 2 * paddingX)) / (data.length - 1),
    y: height - paddingY - ((val - min) * (height - 2 * paddingY)) / range,
    val
  }));

  const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

  return (
    <div className="relative group/chart mt-4 mb-2 animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-3">
        <div className="flex flex-col">
          <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">
            Investment Trend
          </span>
          <span className="text-[11px] font-black text-fwd-orange">
            {fund.name}
          </span>
        </div>
        <div className="flex flex-col items-end">
          {hoveredIndex !== null ? (
            <div className="text-right animate-in fade-in slide-in-from-right-2">
              <span className="text-[9px] font-bold text-gray-400 uppercase block leading-none mb-1">Pundar Value</span>
              <span className="text-base font-black text-gray-900 leading-none">
                {points[hoveredIndex].val.toFixed(1)}%
              </span>
            </div>
          ) : (
            <div className="text-right">
              <span className="text-[9px] font-bold text-gray-400 uppercase block leading-none mb-1">1-Yr Return</span>
              <span className="text-base font-black text-green-600 leading-none">
                {fund.perf1yr}
              </span>
            </div>
          )}
        </div>
      </div>
      
      <div className="relative h-[100px]">
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          className="w-full h-full overflow-visible"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <defs>
            <linearGradient id={`gradient-${fund.name}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FF6600" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FF6600" stopOpacity="0" />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
              <feOffset dx="0" dy="2" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Grid Lines */}
          <line x1={paddingX} y1={paddingY} x2={width - paddingX} y2={paddingY} stroke="#f9fafb" strokeWidth="1" />
          <line x1={paddingX} y1={height/2} x2={width - paddingX} y2={height/2} stroke="#f9fafb" strokeWidth="1" />
          <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="#f3f4f6" strokeWidth="1" />
          
          {/* Vertical Tracking Line */}
          {hoveredIndex !== null && (
            <line
              x1={points[hoveredIndex].x}
              y1={paddingY}
              x2={points[hoveredIndex].x}
              y2={height - paddingY}
              stroke="#FF6600"
              strokeWidth="1"
              strokeDasharray="4 2"
              className="animate-in fade-in duration-200"
            />
          )}

          {/* Fill Area */}
          <path
            d={`${pathD} L ${points[points.length - 1].x},${height - paddingY} L ${points[0].x},${height - paddingY} Z`}
            fill={`url(#gradient-${fund.name})`}
            className="transition-all duration-700"
          />

          {/* Trend Line */}
          <path
            d={pathD}
            fill="none"
            stroke="#FF6600"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#shadow)"
            className="transition-all duration-700"
          />
          
          {/* Interaction Circles */}
          {points.map((p, i) => (
            <g key={i} onMouseEnter={() => setHoveredIndex(i)} className="cursor-pointer">
              {hoveredIndex === i && (
                <>
                  <circle cx={p.x} cy={p.y} r="6" fill="white" stroke="#FF6600" strokeWidth="2" className="animate-in zoom-in duration-200" />
                  <circle cx={p.x} cy={p.y} r="3" fill="#FF6600" className="animate-in zoom-in duration-200" />
                </>
              )}
              {/* Invisible Hitbox for better hover experience */}
              <rect
                x={p.x - (width - 2 * paddingX) / (data.length - 1) / 2}
                y={0}
                width={(width - 2 * paddingX) / (data.length - 1)}
                height={height}
                fill="transparent"
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="flex justify-between text-[8px] text-gray-400 mt-2 uppercase font-black tracking-widest">
        <span className="flex flex-col">
          <span>Simulation Start</span>
          <span className="text-gray-900 font-bold">Base 100%</span>
        </span>
        <span className="text-right flex flex-col">
          <span>Current Market</span>
          <span className="text-fwd-orange font-bold">Up {((data[data.length-1]-data[0])/data[0]*100).toFixed(1)}%</span>
        </span>
      </div>
    </div>
  );
};

export default PerformanceChart;

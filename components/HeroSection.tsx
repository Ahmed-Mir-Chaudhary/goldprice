import React from 'react';
import { METALS, generateChartData } from '../constants';
import { ArrowUp, ArrowDown } from 'lucide-react';
import Sparkline from './Sparkline';

const HeroSection: React.FC = () => {
  const metalsList = Object.values(METALS);

  return (
    <section className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metalsList.map((metal, index) => {
          const isGold = metal.symbol === 'Au';
          const trendColor = metal.trend === 'up' ? 'text-green-600' : 'text-red-600';
          const TrendIcon = metal.trend === 'up' ? ArrowUp : ArrowDown;
          // Generate deterministic mock data for sparklines
          const sparkData = generateChartData(20, metal.priceUSD).map(pt => ({ value: pt.value }));

          return (
            <div 
              key={metal.symbol}
              className={`
                bg-white border border-gray-border rounded-lg p-5 flex flex-col justify-between shadow-sm
                ${isGold ? 'lg:col-span-1 ring-1 ring-gold-500/30' : ''}
              `}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h2 className={`font-bold ${isGold ? 'text-xl text-gold-500' : 'text-lg text-gray-900'}`}>
                    {metal.name}
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">Live Price / oz</p>
                </div>
                <div className={`flex items-center text-sm font-semibold ${trendColor} bg-gray-50 px-2 py-1 rounded`}>
                  <TrendIcon size={14} className="mr-1" />
                  {Math.abs(metal.changePercent)}%
                </div>
              </div>

              <div className="mt-2 space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight">
                    ${metal.priceUSD.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-400 font-medium">USD</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-medium text-gray-600">
                    ₨ {metal.pricePKR.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-400">PKR</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-end">
                 <span className="text-xs text-gray-400">24H Trend</span>
                 <Sparkline data={sparkData} color={metal.trend === 'up' ? '#16a34a' : '#dc2626'} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HeroSection;
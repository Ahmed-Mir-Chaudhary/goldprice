import React, { useState } from 'react';
import { TimeRange } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generateChartData } from '../constants';

const ChartSection: React.FC = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('24h');
  
  // Generate distinct data based on selection to simulate interactivity
  const data = React.useMemo(() => {
    return generateChartData(30, 2300);
  }, [timeRange]);

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="bg-white border border-gray-border rounded-lg p-6">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-xl font-bold text-gray-900">Gold Price History</h2>
          
          <div className="flex bg-gray-100 rounded-lg p-1 space-x-1">
            {(['24h', '7d', '30d', '1y'] as TimeRange[]).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`
                  px-4 py-1.5 text-xs font-semibold rounded-md transition-all
                  ${timeRange === range 
                    ? 'bg-white text-gold-500 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-900'}
                `}
              >
                {range.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="h-[300px] w-full">
           <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="time" hide />
              <YAxis 
                domain={['auto', 'auto']} 
                orientation="right" 
                tick={{fontSize: 12, fill: '#9ca3af'}} 
                axisLine={false}
                tickLine={false}
                tickFormatter={(val) => `$${val.toFixed(0)}`}
              />
              <Tooltip 
                formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e5e5e5' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#D4AF37" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorGold)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default ChartSection;
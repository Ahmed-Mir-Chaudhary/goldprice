import React, { useState } from 'react';
import { METALS } from '../constants';

const MetalTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState('GOLD');
  const activeMetal = METALS[activeTab];

  return (
    <section className="container mx-auto px-4 py-4">
      {/* Tab Headers */}
      <div className="flex space-x-1 border-b border-gray-border mb-6 overflow-x-auto no-scrollbar">
        {Object.keys(METALS).map((key) => {
          const isActive = key === activeTab;
          return (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`
                px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors
                ${isActive 
                  ? 'border-b-2 border-gold-500 text-gold-500' 
                  : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent'}
              `}
            >
              {METALS[key].name}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Placeholder Chart for Tab */}
        <div className="lg:col-span-2 bg-white border border-gray-border rounded-lg p-6 min-h-[300px] flex flex-col justify-center items-center text-gray-400">
           <div className="w-full h-full bg-gray-50 rounded flex items-center justify-center border border-dashed border-gray-200">
              <span>Detailed {activeMetal.name} Chart Placeholder</span>
           </div>
        </div>

        {/* Info List */}
        <div className="lg:col-span-1 bg-white border border-gray-border rounded-lg p-0 overflow-hidden">
          <div className="bg-gray-50 px-5 py-3 border-b border-gray-border">
             <h3 className="font-semibold text-gray-900">Today's Statistics</h3>
          </div>
          <div className="divide-y divide-gray-100">
            <StatRow label="Today High" value={`$${activeMetal.high.toLocaleString()}`} />
            <StatRow label="Today Low" value={`$${activeMetal.low.toLocaleString()}`} />
            <StatRow label="Yesterday Close" value={`$${activeMetal.yesterday.toLocaleString()}`} />
            <StatRow label="30-Day High" value={`$${activeMetal.monthHigh.toLocaleString()}`} />
            <StatRow label="30-Day Low" value={`$${activeMetal.monthLow.toLocaleString()}`} />
          </div>
        </div>
      </div>
    </section>
  );
};

const StatRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex justify-between items-center px-5 py-3.5 hover:bg-gray-50 transition-colors">
    <span className="text-sm text-gray-500">{label}</span>
    <span className="text-sm font-semibold text-gray-900 font-mono">{value}</span>
  </div>
);

export default MetalTabs;
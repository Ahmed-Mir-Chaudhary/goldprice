import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AdPlaceholder from './components/AdPlaceholder';
import MetalTabs from './components/MetalTabs';
import ChartSection from './components/ChartSection';
import MarketTable from './components/MarketTable';
import SeoBlock from './components/SeoBlock';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-gold-500 selection:text-white">
      <Header />
      
      <main className="flex flex-col">
        {/* Top Fold */}
        <HeroSection />
        
        <div className="container mx-auto px-4">
          <AdPlaceholder label="Google Responsive Ad" />
        </div>

        {/* Detailed Stats */}
        <MetalTabs />

        {/* Main Chart */}
        <ChartSection />

        {/* Data Table */}
        <MarketTable />

        {/* Mid Page Ad */}
        <div className="container mx-auto px-4">
          <AdPlaceholder label="Google In-Article Ad" heightClass="h-64" />
        </div>

        {/* Content & News */}
        <SeoBlock />
        <BlogSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
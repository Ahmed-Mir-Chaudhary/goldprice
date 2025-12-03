import React from 'react';

const SeoBlock: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          Today's Gold Price: Live Market Rates & Analysis
        </h1>
        <article className="prose prose-gray max-w-none text-gray-600 leading-relaxed">
          <p className="mb-4">
            Welcome to the most accurate source for live gold and metal prices. Our real-time tracker provides up-to-the-minute data for Gold (24K, 22K, 18K), Silver, Platinum, and Palladium. Whether you are an investor, jeweler, or just tracking the market, our dashboard offers the comprehensive insights you need to make informed decisions.
          </p>
          <p className="mb-4">
            The global precious metals market is influenced by various economic factors including inflation rates, currency fluctuations (USD/PKR), and geopolitical events. We aggregate data from major global exchanges to ensure you see the most precise spot prices available.
          </p>
          <p>
            Stay ahead of the curve with our interactive charts, historical data analysis, and expert market forecasts. We update our rates every 60 seconds during market hours to reflect the dynamic nature of commodity trading. Bookmark this page for daily updates on bullion rates and trend analysis.
          </p>
        </article>
      </div>
    </section>
  );
};

export default SeoBlock;
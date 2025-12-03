import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-border mt-12 py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm text-gray-600 font-medium">
          <a href="#" className="hover:text-gold-500 transition-colors">About Us</a>
          <a href="#" className="hover:text-gold-500 transition-colors">Contact</a>
          <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a>
        </div>
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} GoldLive Tracker. Data provided for informational purposes only.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
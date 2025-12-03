import React from 'react';

interface AdPlaceholderProps {
  label: string;
  className?: string;
  heightClass?: string;
}

const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ 
  label, 
  className = '', 
  heightClass = 'h-24' 
}) => {
  return (
    <div 
      className={`w-full ${heightClass} bg-gray-50 border-2 border-dashed border-gray-dashed flex items-center justify-center text-gray-400 text-sm font-medium uppercase tracking-wide my-6 ${className}`}
      aria-label="Advertisement Placeholder"
    >
      {label}
    </div>
  );
};

export default AdPlaceholder;
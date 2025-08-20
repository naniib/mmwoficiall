import React from 'react';

interface InfoItem {
  label: string;
  value: string | React.ReactNode;
}

interface InfoPanelProps {
  title: string;
  items: InfoItem[];
  className?: string;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ title, items, className = '' }) => {
  return (
    <div className={`bg-gray-800 rounded-xl p-6 border border-gray-700 ${className}`}>
      <h3 className="text-white font-semibold text-lg mb-4">{title}</h3>
      
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
            <span className="text-gray-400 text-sm">{item.label}</span>
            <div className="text-white font-medium text-sm">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoPanel;
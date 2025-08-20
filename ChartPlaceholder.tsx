import React from 'react';
import { TrendingUp, BarChart3 } from 'lucide-react';

interface ChartPlaceholderProps {
  title: string;
  height?: string;
  type?: 'line' | 'bar';
}

const ChartPlaceholder: React.FC<ChartPlaceholderProps> = ({ 
  title, 
  height = 'h-64', 
  type = 'line' 
}) => {
  return (
    <div className={`bg-gray-800 rounded-xl p-6 border border-gray-700 ${height}`}>
      <h3 className="text-white font-semibold text-lg mb-4">{title}</h3>
      
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          {type === 'line' ? (
            <TrendingUp className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          ) : (
            <BarChart3 className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          )}
          <p className="text-gray-400 text-sm mb-2">Chart data loading...</p>
          <div className="flex space-x-1 justify-center">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>

      {/* Mock chart elements */}
      <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between opacity-20">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="bg-purple-500 w-2 rounded-t"
            style={{ height: `${Math.random() * 40 + 10}px` }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default ChartPlaceholder;
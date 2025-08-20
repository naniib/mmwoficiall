import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface WarningBannerProps {
  message: string;
  onClose?: () => void;
}

const WarningBanner: React.FC<WarningBannerProps> = ({ message, onClose }) => {
  return (
    <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-lg p-4 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-red-400 font-semibold text-sm mb-1">Market Warning</h4>
            <p className="text-red-300 text-sm">{message}</p>
          </div>
        </div>
        
        {onClose && (
          <button 
            onClick={onClose}
            className="text-red-400 hover:text-red-300 transition-colors ml-4 flex-shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default WarningBanner;
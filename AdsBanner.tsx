import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';

const AdsBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 mb-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Sparkles className="h-5 w-5 text-yellow-300" />
              <span className="text-white font-semibold text-sm uppercase tracking-wide">Featured</span>
            </div>
            <h3 className="text-white text-xl font-bold mb-2">
              Discover Next-Gen DeFi Platform
            </h3>
            <p className="text-white/90 text-sm mb-4 max-w-md">
              Join thousands of traders on CryptoVault - the most advanced decentralized trading platform with zero fees on your first month.
            </p>
            <button className="bg-white text-purple-600 px-6 py-2 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors flex items-center space-x-2">
              <span>Get Started</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
          
          <div className="hidden md:block ml-8">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Sparkles className="h-12 w-12 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdsBanner;
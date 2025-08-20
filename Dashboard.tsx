import React, { useState, useEffect } from 'react';
import MemeCard from '../components/MemeCard';
import AdsBanner from '../components/AdsBanner';
import WarningBanner from '../components/WarningBanner';
import memesData from '../data/memes.json';

const Dashboard: React.FC = () => {
  const [memes, setMemes] = useState(memesData);
  const [showWarningBanner, setShowWarningBanner] = useState(true);

  // Check if there are any memes with warnings
  const memesWithWarnings = memes.filter(meme => meme.warning);

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Track <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Meme Coins</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover, track, and analyze the hottest meme cryptocurrencies in real-time. 
            Join the community and never miss the next big trend.
          </p>
        </div>

        {/* Ads Banner */}
        <AdsBanner />

        {/* Warning Banner */}
        {showWarningBanner && memesWithWarnings.length > 0 && (
          <WarningBanner
            message={`${memesWithWarnings.length} coin${memesWithWarnings.length > 1 ? 's have' : ' has'} active warnings. Click on individual coins for details.`}
            onClose={() => setShowWarningBanner(false)}
          />
        )}

        {/* Featured Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Featured Meme Coins</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memes
              .filter(meme => meme.featured)
              .map(meme => (
                <MemeCard key={meme.id} meme={meme} />
              ))}
          </div>
        </div>

        {/* All Coins Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">All Meme Coins</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memes.map(meme => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-xl p-6 text-center border border-gray-700">
            <h3 className="text-3xl font-bold text-purple-400 mb-2">{memes.length}</h3>
            <p className="text-gray-400">Tracked Coins</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 text-center border border-gray-700">
            <h3 className="text-3xl font-bold text-blue-400 mb-2">$24.7B</h3>
            <p className="text-gray-400">Total Market Cap</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 text-center border border-gray-700">
            <h3 className="text-3xl font-bold text-green-400 mb-2">1.2M+</h3>
            <p className="text-gray-400">Active Traders</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
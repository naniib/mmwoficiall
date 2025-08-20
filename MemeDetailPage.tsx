import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, TrendingUp, TrendingDown, Globe, Twitter, MessageSquare, AlertTriangle } from 'lucide-react';
import ChartPlaceholder from '../components/ChartPlaceholder';
import InfoPanel from '../components/InfoPanel';
import VotingSystem from '../components/VotingSystem';
import ChatSection from '../components/ChatSection';
import WarningBanner from '../components/WarningBanner';
import memesData from '../data/memes.json';

const MemeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const meme = memesData.find(m => m.id === parseInt(id || '0'));

  if (!meme) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Meme coin not found</h1>
          <Link to="/" className="text-purple-400 hover:text-purple-300 transition-colors">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const isPositive = meme.change24h > 0;

  const formatPrice = (price: number) => {
    if (price < 0.01) {
      return price.toFixed(8);
    }
    return price.toFixed(4);
  };

  const tokenInfo = [
    { label: 'Total Supply', value: meme.totalSupply },
    { label: 'Circulating Supply', value: meme.circulatingSupply },
    { label: 'Max Supply', value: meme.maxSupply },
    { label: 'Market Cap', value: `$${meme.marketCap}` },
    { label: '24h Volume', value: `$${meme.volume24h}` }
  ];

  const socialLinks = [
    { label: 'Website', value: meme.website, icon: Globe },
    { label: 'Twitter', value: meme.twitter, icon: Twitter },
    { label: 'Telegram', value: meme.telegram, icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>

        {/* Warning Banner */}
        {meme.warning && (
          <div className="mb-8">
            <WarningBanner message={meme.warning} />
          </div>
        )}

        {/* Header */}
        <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 mb-8">
          <div className="flex items-center space-x-6 mb-6">
            <img 
              src={meme.image} 
              alt={meme.name}
              className="w-20 h-20 rounded-full object-cover ring-4 ring-purple-500"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-2">
                <h1 className="text-3xl font-bold text-white">{meme.name}</h1>
                <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm font-medium">
                  {meme.symbol}
                </span>
                {meme.featured && (
                  <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                )}
              </div>
              <p className="text-gray-400 text-lg mb-4">{meme.description}</p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.value}
                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <link.icon className="h-4 w-4" />
                    <span className="text-sm">{link.label}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Price Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-700/50 rounded-lg">
              <p className="text-gray-400 text-sm mb-1">Current Price</p>
              <p className="text-2xl font-bold text-white">${formatPrice(meme.price)}</p>
            </div>
            <div className="text-center p-4 bg-gray-700/50 rounded-lg">
              <p className="text-gray-400 text-sm mb-1">24h Change</p>
              <div className={`flex items-center justify-center space-x-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                <span className="text-xl font-bold">{isPositive ? '+' : ''}{meme.change24h.toFixed(2)}%</span>
              </div>
            </div>
            <div className="text-center p-4 bg-gray-700/50 rounded-lg">
              <p className="text-gray-400 text-sm mb-1">Market Cap</p>
              <p className="text-2xl font-bold text-white">${meme.marketCap}</p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Charts and Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Price Chart */}
            <ChartPlaceholder title="Price Chart (24h)" height="h-80" />
            
            {/* Volume Chart */}
            <ChartPlaceholder title="Volume Chart (24h)" height="h-64" type="bar" />
            
            {/* Token Information */}
            <InfoPanel title="Token Information" items={tokenInfo} />
          </div>

          {/* Right Column - Interactive Components */}
          <div className="space-y-8">
            {/* Voting System */}
            <VotingSystem initialUpvotes={1247} initialDownvotes={342} />
            
            {/* Chat Section */}
            <ChatSection />
          </div>
        </div>

        {/* Additional Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h4 className="text-gray-400 text-sm mb-2">All Time High</h4>
            <p className="text-white font-bold text-lg">$0.7316</p>
            <p className="text-red-400 text-sm">-88.3% from ATH</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h4 className="text-gray-400 text-sm mb-2">All Time Low</h4>
            <p className="text-white font-bold text-lg">$0.00008547</p>
            <p className="text-green-400 text-sm">+99.9% from ATL</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h4 className="text-gray-400 text-sm mb-2">7d Change</h4>
            <p className="text-green-400 font-bold text-lg">+12.45%</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h4 className="text-gray-400 text-sm mb-2">30d Change</h4>
            <p className="text-red-400 font-bold text-lg">-5.23%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemeDetailPage;
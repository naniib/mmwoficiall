import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, ExternalLink, AlertTriangle } from 'lucide-react';

interface MemeData {
  id: number;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: string;
  volume24h: string;
  image: string;
  warning: string | null;
  featured: boolean;
}

interface MemeCardProps {
  meme: MemeData;
}

const MemeCard: React.FC<MemeCardProps> = ({ meme }) => {
  const navigate = useNavigate();
  const isPositive = meme.change24h > 0;

  const handleCardClick = () => {
    navigate(`/meme/${meme.id}`);
  };

  const formatPrice = (price: number) => {
    if (price < 0.01) {
      return price.toFixed(8);
    }
    return price.toFixed(4);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300 cursor-pointer group hover:shadow-lg hover:shadow-purple-500/20 hover:-translate-y-1 relative"
    >
      {/* Featured Badge */}
      {meme.featured && (
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
          Featured
        </div>
      )}

      {/* Warning Indicator */}
      {meme.warning && (
        <div className="absolute -top-2 -left-2 bg-red-500 text-white p-1 rounded-full">
          <AlertTriangle className="h-3 w-3" />
        </div>
      )}
      
      <div className="flex items-center space-x-4 mb-4">
        <img 
          src={meme.image} 
          alt={meme.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-600 group-hover:ring-purple-500 transition-colors"
        />
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg group-hover:text-purple-400 transition-colors">
            {meme.name}
          </h3>
          <p className="text-gray-400 text-sm">{meme.symbol}</p>
        </div>
        <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-400 transition-colors" />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Price</span>
          <span className="text-white font-semibold">${formatPrice(meme.price)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">24h Change</span>
          <div className={`flex items-center space-x-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span className="font-semibold">{isPositive ? '+' : ''}{meme.change24h.toFixed(2)}%</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Market Cap</span>
          <span className="text-white font-semibold">${meme.marketCap}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Volume 24h</span>
          <span className="text-white font-semibold">${meme.volume24h}</span>
        </div>
      </div>

      {/* Hover effect border */}
      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-purple-500/50 transition-colors pointer-events-none"></div>
    </div>
  );
};

export default MemeCard;
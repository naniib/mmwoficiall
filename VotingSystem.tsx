import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, TrendingUp } from 'lucide-react';

interface VotingSystemProps {
  initialUpvotes?: number;
  initialDownvotes?: number;
}

const VotingSystem: React.FC<VotingSystemProps> = ({ 
  initialUpvotes = 0, 
  initialDownvotes = 0 
}) => {
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [downvotes, setDownvotes] = useState(initialDownvotes);
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);

  const handleUpvote = () => {
    if (userVote === 'up') {
      setUpvotes(upvotes - 1);
      setUserVote(null);
    } else {
      if (userVote === 'down') {
        setDownvotes(downvotes - 1);
      }
      setUpvotes(upvotes + 1);
      setUserVote('up');
    }
  };

  const handleDownvote = () => {
    if (userVote === 'down') {
      setDownvotes(downvotes - 1);
      setUserVote(null);
    } else {
      if (userVote === 'up') {
        setUpvotes(upvotes - 1);
      }
      setDownvotes(downvotes + 1);
      setUserVote('down');
    }
  };

  const totalVotes = upvotes + downvotes;
  const positivePercentage = totalVotes > 0 ? (upvotes / totalVotes) * 100 : 50;

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center space-x-2 mb-4">
        <TrendingUp className="h-5 w-5 text-purple-400" />
        <h3 className="text-white font-semibold text-lg">Community Sentiment</h3>
      </div>

      <div className="space-y-4">
        {/* Vote buttons */}
        <div className="flex space-x-4">
          <button
            onClick={handleUpvote}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all ${
              userVote === 'up'
                ? 'bg-green-500/20 border-green-500 text-green-400'
                : 'border-gray-600 text-gray-300 hover:border-green-500 hover:text-green-400 hover:bg-green-500/10'
            }`}
          >
            <ThumbsUp className="h-4 w-4" />
            <span className="font-semibold">{upvotes}</span>
          </button>
          
          <button
            onClick={handleDownvote}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all ${
              userVote === 'down'
                ? 'bg-red-500/20 border-red-500 text-red-400'
                : 'border-gray-600 text-gray-300 hover:border-red-500 hover:text-red-400 hover:bg-red-500/10'
            }`}
          >
            <ThumbsDown className="h-4 w-4" />
            <span className="font-semibold">{downvotes}</span>
          </button>
        </div>

        {/* Sentiment bar */}
        <div>
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Bearish</span>
            <span>Bullish</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-red-500 to-green-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${positivePercentage}%` }}
            ></div>
          </div>
          <div className="text-center mt-2">
            <span className="text-white font-semibold">{Math.round(positivePercentage)}% Bullish</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VotingSystem;
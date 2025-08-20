import React, { useState } from 'react';
import { MessageCircle, Send, User } from 'lucide-react';

interface Message {
  id: number;
  user: string;
  message: string;
  timestamp: string;
  avatar?: string;
}

const ChatSection: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      user: 'CryptoTrader99',
      message: 'This coin is going to the moon! 🚀',
      timestamp: '2 min ago'
    },
    {
      id: 2,
      user: 'MemeKing',
      message: 'HODL strong! The fundamentals are solid.',
      timestamp: '5 min ago'
    },
    {
      id: 3,
      user: 'DiamondHands',
      message: 'Just bought more. This is the way! 💎🙌',
      timestamp: '8 min ago'
    }
  ]);
  
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: messages.length + 1,
        user: 'You',
        message: newMessage,
        timestamp: 'now'
      };
      setMessages([message, ...messages]);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 h-96 flex flex-col">
      {/* Header */}
      <div className="flex items-center space-x-2 p-4 border-b border-gray-700">
        <MessageCircle className="h-5 w-5 text-purple-400" />
        <h3 className="text-white font-semibold text-lg">Community Chat</h3>
        <span className="bg-green-500 text-xs px-2 py-1 rounded-full text-white">Live</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div key={message.id} className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-white font-medium text-sm">{message.user}</span>
                <span className="text-gray-400 text-xs">{message.timestamp}</span>
              </div>
              <p className="text-gray-300 text-sm break-words">{message.message}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatSection;
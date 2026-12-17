import React, { useState } from 'react';
import { MessageSquare, Globe, MapPin, Sparkles, ShieldCheck, Zap, Heart, ArrowRight, Loader2, Radio } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';

interface ChatLobbyProps {
  onOpenAuth: () => void;
  darkMode: boolean;
}

const POPULAR_INTERESTS = ['Coding', 'Music', 'Travel', 'Gaming', 'Tech', 'Books', 'Movies', 'Sports', 'Art', 'Coffee'];

export const ChatLobby: React.FC<ChatLobbyProps> = ({ onOpenAuth, darkMode }) => {
  const { region, setRegion, selectedInterest, setSelectedInterest, startSearching, isSearching, cancelSearching } = useChat();
  const { currentUser } = useAuth();
  const [customInterest, setCustomInterest] = useState('');

  const handleInterestSelect = (interest: string) => {
    if (selectedInterest === interest) {
      setSelectedInterest('');
    } else {
      setSelectedInterest(interest);
    }
  };

  const handleStart = () => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    startSearching();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
      
      {/* Hero Matchmaking Card */}
      <div className={`relative overflow-hidden rounded-3xl border p-8 sm:p-12 text-center transition-all shadow-2xl ${
        darkMode 
          ? 'bg-gradient-to-b from-zinc-900 via-zinc-900/90 to-zinc-950 border-zinc-800' 
          : 'bg-gradient-to-b from-white via-zinc-50 to-zinc-100 border-zinc-200'
      }`}>
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 rounded-full bg-teal-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Instant Stranger Matchmaking</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Talk to Strangers{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Instantly & Safely
            </span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg">
            Connect with people worldwide or right here in Bangladesh. Minimal, secure, zero clutter.
          </p>

          {/* Region Tabs */}
          <div className="flex justify-center items-center space-x-3 pt-2">
            <button
              onClick={() => setRegion('worldwide')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-semibold text-sm transition-all ${
                region === 'worldwide'
                  ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/25 scale-105'
                  : darkMode ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-zinc-200 text-zinc-700 hover:bg-zinc-300'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Worldwide</span>
            </button>

            <button
              onClick={() => setRegion('bangladesh')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-semibold text-sm transition-all ${
                region === 'bangladesh'
                  ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/25 scale-105'
                  : darkMode ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-zinc-200 text-zinc-700 hover:bg-zinc-300'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>Bangladesh Only</span>
            </button>
          </div>

          {/* Interest Selector */}
          <div className="pt-2">
            <p className="text-xs font-medium text-zinc-400 mb-2">Optional Interest Match</p>
            <div className="flex flex-wrap justify-center gap-2">
              {POPULAR_INTERESTS.map(interest => (
                <button
                  key={interest}
                  onClick={() => handleInterestSelect(interest)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    selectedInterest === interest
                      ? 'bg-emerald-500 text-zinc-950 font-bold'
                      : darkMode ? 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700' : 'bg-zinc-200 text-zinc-700 hover:bg-zinc-300'
                  }`}
                >
                  #{interest}
                </button>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-4">
            {isSearching ? (
              <div className="flex flex-col items-center space-y-4">
                <div className="flex items-center space-x-3 px-6 py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold animate-pulse">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Searching for stranger {selectedInterest ? `interested in #${selectedInterest}` : ''}...</span>
                </div>
                <button
                  onClick={cancelSearching}
                  className="text-xs text-zinc-400 hover:text-zinc-200 underline"
                >
                  Cancel Search
                </button>
              </div>
            ) : (
              <button
                onClick={handleStart}
                className="w-full sm:w-auto px-10 py-4 rounded-2xl font-bold text-lg bg-gradient-to-r from-emerald-500 to-teal-400 text-zinc-950 hover:opacity-95 shadow-xl shadow-emerald-500/30 transition-all hover:scale-105 flex items-center justify-center space-x-3 mx-auto"
              >
                <MessageSquare className="w-6 h-6" />
                <span>Start Chatting Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`p-6 rounded-2xl border transition-all ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'
        }`}>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold mb-2">Lightning Fast</h3>
          <p className="text-sm text-zinc-400">
            Instant peer-to-peer matchmaking queue with zero registration hassle for quick anonymous chats.
          </p>
        </div>

        <div className={`p-6 rounded-2xl border transition-all ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'
        }`}>
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold mb-2">100% Secure & Private</h3>
          <p className="text-sm text-zinc-400">
            Strict 18+ verification, AI moderation, blocking, reporting, and no exposure of personal identity.
          </p>
        </div>

        <div className={`p-6 rounded-2xl border transition-all ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'
        }`}>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold mb-2">Friends & DMs</h3>
          <p className="text-sm text-zinc-400">
            Had a great conversation? Send friend requests and keep in touch with persistent private messaging.
          </p>
        </div>
      </div>

    </div>
  );
};

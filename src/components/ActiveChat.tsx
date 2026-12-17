import React, { useState, useEffect, useRef } from 'react';
import { Send, SkipForward, XCircle, UserPlus, Flag, ShieldAlert, Sparkles, Loader2, Smile } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';

interface ActiveChatProps {
  darkMode: boolean;
}

export const ActiveChat: React.FC<ActiveChatProps> = ({ darkMode }) => {
  const { activeChat, strangerProfile, messages, sendMessage, nextStranger, endChat, isStrangerTyping, sendFriendRequest, blockUser, reportUser } = useChat();
  const { currentUser } = useAuth();
  const [inputText, setInputText] = useState('');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Harassment');
  const [reportDetails, setReportDetails] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStrangerTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!strangerProfile) return;
    reportUser('stranger_peer', reportReason, reportDetails, activeChat?.id);
    setReportModalOpen(false);
  };

  if (!activeChat) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 h-[calc(100vh-5rem)] flex flex-col">
      
      {/* Chat Header */}
      <div className={`p-4 rounded-2xl border mb-4 flex items-center justify-between ${
        darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'
      }`}>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img src={strangerProfile?.avatar || 'https://api.dicebear.com/7.x/bottts/svg?seed=stranger'} alt="Stranger" className="w-10 h-10 rounded-full bg-zinc-800" />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-zinc-900"></span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-sm sm:text-base">Stranger</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-medium">
                {strangerProfile?.country || 'Worldwide'}
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              {strangerProfile?.interests ? `Interests: #${strangerProfile.interests.join(', #')}` : 'Connected securely'}
            </p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={sendFriendRequest}
            className={`p-2 rounded-xl border text-xs font-medium flex items-center space-x-1 transition-colors ${
              darkMode ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-emerald-400' : 'bg-zinc-100 border-zinc-200 hover:bg-zinc-200 text-emerald-600'
            }`}
            title="Add Friend"
          >
            <UserPlus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Friend</span>
          </button>

          <button
            onClick={() => setReportModalOpen(true)}
            className={`p-2 rounded-xl border text-xs font-medium flex items-center space-x-1 transition-colors ${
              darkMode ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-amber-400' : 'bg-zinc-100 border-zinc-200 hover:bg-zinc-200 text-amber-600'
            }`}
            title="Report / Block"
          >
            <Flag className="w-4 h-4" />
            <span className="hidden sm:inline">Report</span>
          </button>

          <button
            onClick={nextStranger}
            className="px-3.5 py-2 rounded-xl font-semibold bg-emerald-500 text-zinc-950 text-xs hover:opacity-95 shadow-md shadow-emerald-500/20 flex items-center space-x-1"
          >
            <SkipForward className="w-4 h-4" />
            <span>Next</span>
          </button>

          <button
            onClick={endChat}
            className={`p-2 rounded-xl border text-xs font-medium ${
              darkMode ? 'border-zinc-700 text-zinc-400 hover:text-red-400' : 'border-zinc-200 text-zinc-600 hover:text-red-600'
            }`}
            title="End Chat"
          >
            <XCircle className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Feed Area */}
      <div className={`flex-1 rounded-2xl border p-4 sm:p-6 overflow-y-auto space-y-4 flex flex-col ${
        darkMode ? 'bg-zinc-950/50 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
      }`}>
        {messages.map(msg => {
          const isMe = msg.senderId === currentUser?.uid;
          const isSystem = msg.senderId === 'system';

          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center my-2">
                <div className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                  {msg.text}
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75% ] sm:max-w-[65%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                isMe
                  ? 'bg-emerald-500 text-zinc-950 font-medium rounded-br-sm shadow-md shadow-emerald-500/10'
                  : darkMode ? 'bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-bl-sm' : 'bg-white border border-zinc-200 text-zinc-900 rounded-bl-sm shadow-sm'
              }`}>
                <p>{msg.text}</p>
                <div className={`text-[10px] mt-1 text-right ${isMe ? 'text-zinc-800' : 'text-zinc-500'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        })}

        {isStrangerTyping && (
          <div className="flex justify-start">
            <div className={`px-4 py-2.5 rounded-2xl rounded-bl-sm flex items-center space-x-1.5 ${
              darkMode ? 'bg-zinc-900 border border-zinc-800 text-zinc-400' : 'bg-white border border-zinc-200 text-zinc-600'
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-xs ml-1">Stranger is typing...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Composer */}
      <form onSubmit={handleSend} className="mt-4 flex items-center space-x-3">
        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder="Type a message to stranger..."
          className={`flex-1 px-4 py-3.5 rounded-2xl border text-sm outline-none transition-colors ${
            darkMode 
              ? 'bg-zinc-900 border-zinc-800 focus:border-emerald-500 text-zinc-100' 
              : 'bg-white border-zinc-200 focus:border-emerald-500 text-zinc-900 shadow-sm'
          }`}
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="px-6 py-3.5 rounded-2xl font-bold bg-emerald-500 text-zinc-950 hover:opacity-95 disabled:opacity-50 shadow-lg shadow-emerald-500/20 transition-all flex items-center space-x-2"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>

      {/* Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className={`w-full max-w-md rounded-2xl border p-6 ${darkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'}`}>
            <h3 className="text-lg font-bold mb-2">Report & Block Stranger</h3>
            <p className="text-xs text-zinc-400 mb-4">Help us keep PODA AI CHAT safe and civil.</p>
            
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Reason</label>
                <select
                  value={reportReason}
                  onChange={e => setReportReason(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`}
                >
                  <option value="Harassment">Harassment or Abuse</option>
                  <option value="Inappropriate Content">Inappropriate Content</option>
                  <option value="Spam or Bot">Spam or Bot</option>
                  <option value="Underage Suspicion">Underage Suspicion</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Additional Details (Optional)</label>
                <textarea
                  value={reportDetails}
                  onChange={e => setReportDetails(e.target.value)}
                  placeholder="Describe what happened..."
                  rows={3}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`}
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className={`flex-1 py-2.5 rounded-xl border text-sm font-medium ${darkMode ? 'border-zinc-700 hover:bg-zinc-800' : 'border-zinc-300 hover:bg-zinc-100'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-red-500 text-white font-semibold text-sm hover:opacity-90 shadow-md shadow-red-500/20"
                >
                  Submit & Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

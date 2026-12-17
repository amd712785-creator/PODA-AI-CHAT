import React, { useState, useEffect } from 'react';
import { MessageSquare, Users, Shield, User, LogOut, Sun, Moon, Sparkles, Menu, X, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenAuth: () => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, onOpenAuth, darkMode, setDarkMode }) => {
  const { currentUser, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [onlineCount, setOnlineCount] = useState(1428);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount(prev => prev + Math.floor(Math.random() * 7) - 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${
      darkMode ? 'bg-zinc-950/80 border-zinc-800 text-zinc-100' : 'bg-white/80 border-zinc-200 text-zinc-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div 
          onClick={() => setCurrentTab('chat')} 
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-zinc-950" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              PODA
            </span>
            <span className={`text-xl font-light tracking-tight ml-1 ${darkMode ? 'text-zinc-100' : 'text-zinc-800'}`}>
              AI CHAT
            </span>
          </div>
          <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 ml-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{onlineCount.toLocaleString()} online</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-1">
          <button
            onClick={() => setCurrentTab('chat')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
              currentTab === 'chat' 
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                : darkMode ? 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat Lobby</span>
          </button>

          <button
            onClick={() => setCurrentTab('friends')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
              currentTab === 'friends' 
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                : darkMode ? 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Friends</span>
          </button>

          <button
            onClick={() => setCurrentTab('safety')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
              currentTab === 'safety' 
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                : darkMode ? 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Safety</span>
          </button>

          {currentUser?.isAdmin && (
            <button
              onClick={() => setCurrentTab('admin')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
                currentTab === 'admin' 
                  ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                  : darkMode ? 'text-red-400 hover:bg-zinc-900' : 'text-red-600 hover:bg-zinc-100'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Admin</span>
            </button>
          )}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border transition-colors ${
              darkMode ? 'bg-zinc-900 border-zinc-800 text-yellow-400 hover:bg-zinc-800' : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:bg-zinc-200'
            }`}
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {currentUser ? (
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setCurrentTab('profile')}
                className={`flex items-center space-x-2.5 px-3 py-1.5 rounded-lg border transition-all ${
                  darkMode ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800' : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100'
                }`}
              >
                <img src={currentUser.avatar} alt="Avatar" className="w-7 h-7 rounded-full bg-zinc-800" />
                <span className="text-sm font-medium truncate max-w-[100px]">{currentUser.displayName}</span>
              </button>

              <button
                onClick={() => logout()}
                className={`p-2 rounded-lg border transition-colors ${
                  darkMode ? 'border-zinc-800 hover:bg-zinc-950 text-zinc-400 hover:text-red-400' : 'border-zinc-200 hover:bg-zinc-100 text-zinc-600 hover:text-red-600'
                }`}
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={onOpenAuth}
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 hover:opacity-95 shadow-lg shadow-emerald-500/20 transition-all"
              >
                Sign In
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center space-x-2 md:hidden">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border ${darkMode ? 'bg-zinc-900 border-zinc-800 text-yellow-400' : 'bg-zinc-100 border-zinc-200 text-zinc-700'}`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg border ${darkMode ? 'border-zinc-800 text-zinc-300' : 'border-zinc-200 text-zinc-700'}`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-b px-4 py-4 space-y-3 ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <div className="flex items-center justify-between px-2 py-1 bg-emerald-500/10 rounded-lg text-xs font-medium text-emerald-500 border border-emerald-500/20 mb-2">
            <span>Online Users</span>
            <span className="font-bold">{onlineCount.toLocaleString()}</span>
          </div>
          <button
            onClick={() => { setCurrentTab('chat'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 hover:bg-emerald-500/10 hover:text-emerald-500"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat Lobby</span>
          </button>
          <button
            onClick={() => { setCurrentTab('friends'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 hover:bg-emerald-500/10 hover:text-emerald-500"
          >
            <Users className="w-4 h-4" />
            <span>Friends</span>
          </button>
          <button
            onClick={() => { setCurrentTab('safety'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 hover:bg-emerald-500/10 hover:text-emerald-500"
          >
            <Shield className="w-4 h-4" />
            <span>Safety Guidelines</span>
          </button>
          {currentUser?.isAdmin && (
            <button
              onClick={() => { setCurrentTab('admin'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 text-red-500 hover:bg-red-500/10"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </button>
          )}

          <div className="pt-2 border-t border-zinc-800 flex flex-col space-y-2">
            {currentUser ? (
              <>
                <button
                  onClick={() => { setCurrentTab('profile'); setMobileMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 hover:bg-zinc-800"
                >
                  <img src={currentUser.avatar} alt="Avatar" className="w-6 h-6 rounded-full" />
                  <span>{currentUser.displayName}</span>
                </button>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-zinc-800 flex items-center space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => { onOpenAuth(); setMobileMenuOpen(false); }}
                className="w-full py-2.5 rounded-lg text-sm font-semibold bg-emerald-500 text-zinc-950 text-center"
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

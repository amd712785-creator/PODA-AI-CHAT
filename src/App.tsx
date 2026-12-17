import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ChatProvider, useChat } from './context/ChatContext';
import { Navbar } from './components/Navbar';
import { ChatLobby } from './components/ChatLobby';
import { ActiveChat } from './components/ActiveChat';
import { FriendsPage } from './components/FriendsPage';
import { ProfileSettings } from './components/ProfileSettings';
import { SafetyPage } from './components/SafetyPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';

function MainAppContent() {
  const [currentTab, setCurrentTab] = useState('chat');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const { activeChat } = useChat();

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-100 text-zinc-900'
    }`}>
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenAuth={() => setAuthModalOpen(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="pb-12">
        {activeChat ? (
          <ActiveChat darkMode={darkMode} />
        ) : (
          <>
            {currentTab === 'chat' && <ChatLobby onOpenAuth={() => setAuthModalOpen(true)} darkMode={darkMode} />}
            {currentTab === 'friends' && <FriendsPage darkMode={darkMode} />}
            {currentTab === 'profile' && <ProfileSettings darkMode={darkMode} />}
            {currentTab === 'safety' && <SafetyPage darkMode={darkMode} />}
            {currentTab === 'admin' && <AdminDashboard darkMode={darkMode} />}
          </>
        )}
      </main>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        darkMode={darkMode}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ChatProvider>
        <MainAppContent />
      </ChatProvider>
    </AuthProvider>
  );
}

import React, { useState } from 'react';
import { Users, UserCheck, UserX, MessageSquare, Shield, Sparkles } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';

interface FriendsPageProps {
  darkMode: boolean;
}

export const FriendsPage: React.FC<FriendsPageProps> = ({ darkMode }) => {
  const { friends, friendRequests, acceptFriendRequest, rejectFriendRequest, removeFriend, activeDmFriendId, setActiveDmFriendId, dmMessages, sendDmMessage } = useChat();
  const { currentUser } = useAuth();
  const [dmText, setDmText] = useState('');

  const handleSendDm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDmFriendId || !dmText.trim()) return;
    sendDmMessage(activeDmFriendId, dmText);
    setDmText('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Friends & Connections</h1>
          <p className="text-sm text-zinc-400 mt-1">Manage friend requests and chat privately with accepted connections.</p>
        </div>
      </div>

      {/* Pending Requests */}
      {friendRequests.length > 0 && (
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
          <h2 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <span>Pending Friend Requests</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs">
              {friendRequests.length}
            </span>
          </h2>

          <div className="space-y-3">
            {friendRequests.map(req => (
              <div key={req.id} className={`p-4 rounded-xl border flex items-center justify-between ${darkMode ? 'bg-zinc-800/50 border-zinc-700' : 'bg-zinc-50 border-zinc-200'}`}>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 font-bold">
                    ?
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">Stranger Peer</h3>
                    <p className="text-xs text-zinc-400">Sent {new Date(req.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => acceptFriendRequest(req.id)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-semibold hover:opacity-90 flex items-center space-x-1 shadow-md shadow-emerald-500/20"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Accept</span>
                  </button>
                  <button
                    onClick={() => rejectFriendRequest(req.id)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold ${darkMode ? 'border-zinc-700 hover:bg-zinc-700 text-zinc-300' : 'border-zinc-300 hover:bg-zinc-100 text-zinc-700'}`}
                  >
                    <UserX className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Friends List */}
      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
        <h2 className="text-lg font-bold mb-4 flex items-center space-x-2">
          <Users className="w-5 h-5 text-emerald-500" />
          <span>My Friends</span>
        </h2>

        {friends.length === 0 ? (
          <div className="text-center py-12 text-zinc-400">
            <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
            <p className="text-sm font-medium">No friends added yet.</p>
            <p className="text-xs mt-1">Click "Add Friend" during any active stranger chat to connect.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {friends.map(friend => (
              <div key={friend.id} className={`p-4 rounded-xl border flex items-center justify-between ${darkMode ? 'bg-zinc-800/50 border-zinc-700' : 'bg-zinc-50 border-zinc-200'}`}>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${friend.friendId}`} alt="Friend" className="w-10 h-10 rounded-full bg-zinc-700" />
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-zinc-900"></span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">Friend #{friend.friendId.slice(-4)}</h3>
                    <p className="text-xs text-emerald-400">Online</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setActiveDmFriendId(friend.friendId)}
                    className="p-2.5 rounded-xl bg-emerald-500 text-zinc-950 hover:opacity-90 shadow-md shadow-emerald-500/20"
                    title="Direct Message"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeFriend(friend.friendId)}
                    className={`p-2.5 rounded-xl border ${darkMode ? 'border-zinc-700 text-zinc-400 hover:text-red-400' : 'border-zinc-300 text-zinc-600 hover:text-red-600'}`}
                    title="Remove Friend"
                  >
                    <UserX className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Direct Messaging Modal / Drawer if activeDmFriendId */}
      {activeDmFriendId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className={`w-full max-w-lg rounded-2xl border p-6 flex flex-col h-[500px] ${darkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'}`}>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div className="flex items-center space-x-3">
                <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${activeDmFriendId}`} alt="Friend" className="w-8 h-8 rounded-full bg-zinc-700" />
                <h3 className="font-bold text-sm">Direct Chat with Friend #{activeDmFriendId.slice(-4)}</h3>
              </div>
              <button
                onClick={() => setActiveDmFriendId(null)}
                className="text-zinc-400 hover:text-zinc-100 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {dmMessages.filter(m => m.senderId === activeDmFriendId || m.receiverId === activeDmFriendId).length === 0 ? (
                <div className="text-center py-20 text-zinc-500 text-xs">
                  No messages yet. Send a greeting to start chatting!
                </div>
              ) : (
                dmMessages
                  .filter(m => m.senderId === activeDmFriendId || m.receiverId === activeDmFriendId)
                  .map(dm => {
                    const isMe = dm.senderId === currentUser?.uid;
                    return (
                      <div key={dm.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${isMe ? 'bg-emerald-500 text-zinc-950 font-medium' : darkMode ? 'bg-zinc-800 text-zinc-100' : 'bg-zinc-100 text-zinc-900'}`}>
                          {dm.text}
                        </div>
                      </div>
                    );
                  })
              )}
            </div>

            <form onSubmit={handleSendDm} className="pt-3 border-t border-zinc-800 flex space-x-2">
              <input
                type="text"
                value={dmText}
                onChange={e => setDmText(e.target.value)}
                placeholder="Type private message..."
                className={`flex-1 px-4 py-2.5 rounded-xl border text-sm outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`}
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-sm hover:opacity-90 shadow-md shadow-emerald-500/20"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

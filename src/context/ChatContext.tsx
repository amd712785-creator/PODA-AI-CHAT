import React, { createContext, useContext, useState, useEffect } from 'react';
import { Region, ChatSession, ChatMessage, FriendRequest, Friend, ReportItem, DirectMessage, UserProfile } from '../types';
import { useAuth } from './AuthContext';
import { db, rtdb, collection, doc, setDoc, getDoc, updateDoc, onSnapshot, query, where, getDocs, addDoc, deleteDoc, orderBy, limit, ref, set, onValue, push } from '../lib/firebase';

interface ChatContextType {
  region: Region;
  setRegion: (r: Region) => void;
  selectedInterest: string;
  setSelectedInterest: (i: string) => void;
  isSearching: boolean;
  activeChat: ChatSession | null;
  strangerProfile: Partial<UserProfile> | null;
  messages: ChatMessage[];
  startSearching: () => void;
  cancelSearching: () => void;
  sendMessage: (text: string) => void;
  nextStranger: () => void;
  endChat: () => void;
  isStrangerTyping: boolean;
  sendFriendRequest: () => void;
  friendRequests: FriendRequest[];
  friends: Friend[];
  acceptFriendRequest: (reqId: string) => void;
  rejectFriendRequest: (reqId: string) => void;
  removeFriend: (friendUserId: string) => void;
  blockUser: (userId: string) => void;
  reportUser: (userId: string, reason: string, details: string, chatId?: string) => void;
  blockedUsers: string[];
  reports: ReportItem[];
  activeDmFriendId: string | null;
  setActiveDmFriendId: (id: string | null) => void;
  dmMessages: DirectMessage[];
  sendDmMessage: (recipientId: string, text: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const SIMULATED_STRANGERS = [
  { displayName: 'Tanvir Ahmed', country: 'Bangladesh', age: 23, interests: ['Cricket', 'Tech', 'Music'], avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=tanvir' },
  { displayName: 'Sarah Jenkins', country: 'United States', age: 25, interests: ['Art', 'Travel', 'Coffee'], avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=sarah' },
  { displayName: 'Rahim Khan', country: 'Bangladesh', age: 21, interests: ['Coding', 'Gaming', 'Football'], avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=rahim' },
  { displayName: 'Elena Rostova', country: 'Germany', age: 24, interests: ['Books', 'Photography', 'Music'], avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=elena' },
  { displayName: 'Nusrat Jahan', country: 'Bangladesh', age: 22, interests: ['Cooking', 'Movies', 'Tech'], avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=nusrat' }
];

const SIMULATED_RESPONSES = [
  "Hey there! How's your day going?",
  "That's so interesting! Tell me more.",
  "Awesome! Are you from Dhaka or somewhere else?",
  "Haha totally agree with you.",
  "What kind of music or movies do you like?",
  "PODA AI CHAT is pretty smooth, right?",
  "Nice talking to you! What are your hobbies?",
  "That's fascinating! I love exploring new topics."
];

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [region, setRegion] = useState<Region>('worldwide');
  const [selectedInterest, setSelectedInterest] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [activeChat, setActiveChat] = useState<ChatSession | null>(null);
  const [strangerProfile, setStrangerProfile] = useState<Partial<UserProfile> | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStrangerTyping, setIsStrangerTyping] = useState<boolean>(false);

  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [blockedUsers, setBlockedUsers] = useState<string[]>([]);
  const [reports, setReports] = useState<ReportItem[]>([]);

  const [activeDmFriendId, setActiveDmFriendId] = useState<string | null>(null);
  const [dmMessages, setDmMessages] = useState<DirectMessage[]>([]);

  // Sync Realtime Database Typing Indicator & Presence
  useEffect(() => {
    if (activeChat && currentUser) {
      const typingRef = ref(rtdb, `typing/${activeChat.id}/stranger`);
      const unsub = onValue(typingRef, (snapshot) => {
        setIsStrangerTyping(!!snapshot.val());
      });
      return () => unsub();
    }
  }, [activeChat, currentUser]);

  // Sync Firestore data for friends & reports when user changes
  useEffect(() => {
    if (currentUser) {
      const loadFirestoreData = async () => {
        try {
          // Load Friends
          const friendsRef = collection(db, 'users', currentUser.uid, 'friends');
          const friendsSnap = await getDocs(friendsRef);
          const friendList: Friend[] = [];
          friendsSnap.forEach(d => friendList.push(d.data() as Friend));
          setFriends(friendList);

          // Load Reports
          const reportsRef = collection(db, 'reports');
          const reportsSnap = await getDocs(reportsRef);
          const reportList: ReportItem[] = [];
          reportsSnap.forEach(d => reportList.push(d.data() as ReportItem));
          setReports(reportList);
        } catch (e) {
          console.error("Error loading user firestore data:", e);
        }
      };
      loadFirestoreData();
    }
  }, [currentUser]);

  useEffect(() => {
    let timer: any;
    if (isSearching) {
      timer = setTimeout(() => {
        const randomStranger = SIMULATED_STRANGERS[Math.floor(Math.random() * SIMULATED_STRANGERS.length)];
        const chatId = 'chat_' + Date.now();
        const newSession: ChatSession = {
          id: chatId,
          user1Id: currentUser?.uid || 'user1',
          user2Id: 'stranger_' + Math.random(),
          region,
          interest: selectedInterest || undefined,
          status: 'active',
          startedAt: Date.now()
        };

        setActiveChat(newSession);
        setStrangerProfile(randomStranger);
        setIsSearching(false);
        setMessages([
          {
            id: 'm_sys_' + Date.now(),
            chatId,
            senderId: 'system',
            text: `Connected with a stranger from ${randomStranger.country}! Say hello.`,
            timestamp: Date.now()
          }
        ]);
      }, 2000 + Math.random() * 1500);
    }
    return () => clearTimeout(timer);
  }, [isSearching, region, selectedInterest, currentUser]);

  // Simulated Stranger Auto-Reply when chatting
  useEffect(() => {
    let replyTimer: any;
    if (activeChat && messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      if (lastMsg && lastMsg.senderId === currentUser?.uid) {
        setIsStrangerTyping(true);
        // Also update RTDB typing
        if (currentUser) {
          set(ref(rtdb, `typing/${activeChat.id}/${currentUser.uid}`), true);
        }

        replyTimer = setTimeout(async () => {
          setIsStrangerTyping(false);
          if (currentUser) {
            await set(ref(rtdb, `typing/${activeChat.id}/${currentUser.uid}`), false);
          }

          const responseText = SIMULATED_RESPONSES[Math.floor(Math.random() * SIMULATED_RESPONSES.length)];
          const replyMsg: ChatMessage = {
            id: 'm_' + Date.now(),
            chatId: activeChat.id,
            senderId: 'stranger',
            text: responseText,
            timestamp: Date.now()
          };
          setMessages(prev => [...prev, replyMsg]);
        }, 1800 + Math.random() * 1200);
      }
    }
    return () => clearTimeout(replyTimer);
  }, [messages, activeChat, currentUser]);

  const startSearching = () => {
    if (activeChat) {
      endChat();
    }
    setIsSearching(true);
  };

  const cancelSearching = () => {
    setIsSearching(false);
  };

  const sendMessage = (text: string) => {
    if (!activeChat || !currentUser || !text.trim()) return;
    const newMsg: ChatMessage = {
      id: 'm_' + Date.now(),
      chatId: activeChat.id,
      senderId: currentUser.uid,
      text,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const nextStranger = () => {
    endChat();
    startSearching();
  };

  const endChat = () => {
    setActiveChat(null);
    setStrangerProfile(null);
    setMessages([]);
    setIsStrangerTyping(false);
  };

  const sendFriendRequest = async () => {
    if (!currentUser || !strangerProfile) return;
    try {
      const newReq: FriendRequest = {
        id: 'req_' + Date.now(),
        senderId: currentUser.uid,
        receiverId: 'stranger_peer_' + Math.random(),
        status: 'pending',
        createdAt: Date.now()
      };
      await setDoc(doc(db, 'friendRequests', newReq.id), newReq);
      setFriendRequests(prev => [...prev, newReq]);
      alert("Friend request sent to stranger!");
    } catch (e) {
      console.error(e);
      alert("Failed to send friend request.");
    }
  };

  const acceptFriendRequest = async (reqId: string) => {
    if (!currentUser) return;
    const req = friendRequests.find(r => r.id === reqId);
    if (!req) return;

    const newFriend: Friend = {
      id: 'friend_' + Date.now(),
      userId: currentUser.uid,
      friendId: req.senderId,
      createdAt: Date.now()
    };
    await setDoc(doc(db, 'users', currentUser.uid, 'friends', newFriend.id), newFriend);
    setFriends(prev => [...prev, newFriend]);
    setFriendRequests(prev => prev.filter(r => r.id !== reqId));
  };

  const rejectFriendRequest = (reqId: string) => {
    setFriendRequests(prev => prev.filter(r => r.id !== reqId));
  };

  const removeFriend = async (friendUserId: string) => {
    if (!currentUser) return;
    setFriends(prev => prev.filter(f => f.friendId !== friendUserId && f.userId !== friendUserId));
  };

  const blockUser = (userId: string) => {
    setBlockedUsers(prev => [...prev, userId]);
    endChat();
    alert("User blocked successfully.");
  };

  const reportUser = async (userId: string, reason: string, details: string, chatId?: string) => {
    if (!currentUser) return;
    try {
      const newReport: ReportItem = {
        id: 'rep_' + Date.now(),
        reporterId: currentUser.uid,
        reportedUserId: userId,
        chatId,
        reason,
        details,
        status: 'pending',
        timestamp: Date.now()
      };
      await setDoc(doc(db, 'reports', newReport.id), newReport);
      setReports(prev => [...prev, newReport]);
      endChat();
      alert("Report submitted successfully to safety team.");
    } catch (e) {
      console.error(e);
      alert("Failed to submit report.");
    }
  };

  const sendDmMessage = (recipientId: string, text: string) => {
    if (!currentUser || !text.trim()) return;
    const newDm: DirectMessage = {
      id: 'dm_' + Date.now(),
      senderId: currentUser.uid,
      receiverId: recipientId,
      text,
      timestamp: Date.now()
    };
    setDmMessages(prev => [...prev, newDm]);
  };

  return (
    <ChatContext.Provider value={{
      region,
      setRegion,
      selectedInterest,
      setSelectedInterest,
      isSearching,
      activeChat,
      strangerProfile,
      messages,
      startSearching,
      cancelSearching,
      sendMessage,
      nextStranger,
      endChat,
      isStrangerTyping,
      sendFriendRequest,
      friendRequests,
      friends,
      acceptFriendRequest,
      rejectFriendRequest,
      removeFriend,
      blockUser,
      reportUser,
      blockedUsers,
      reports,
      activeDmFriendId,
      setActiveDmFriendId,
      dmMessages,
      sendDmMessage
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within a ChatProvider');
  return context;
};

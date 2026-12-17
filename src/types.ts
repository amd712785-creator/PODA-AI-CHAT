export type Region = 'worldwide' | 'bangladesh';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  avatar: string;
  age: number;
  gender: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  country: string;
  interests: string[];
  createdAt: number;
  isOnline: boolean;
  isBanned?: boolean;
  isAdmin?: boolean;
  privacy: {
    showCountry: boolean;
    allowFriendRequests: boolean;
  };
}

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: number;
  isRead?: boolean;
}

export interface ChatSession {
  id: string;
  user1Id: string;
  user2Id: string;
  region: Region;
  interest?: string;
  status: 'active' | 'ended';
  startedAt: number;
  endedAt?: number;
  endedBy?: string;
}

export interface FriendRequest {
  id: string;
  senderId: string;
  receiverId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: number;
}

export interface Friend {
  id: string;
  userId: string;
  friendId: string;
  createdAt: number;
}

export interface ReportItem {
  id: string;
  reporterId: string;
  reportedUserId: string;
  chatId?: string;
  reason: string;
  details: string;
  status: 'pending' | 'resolved' | 'dismissed';
  timestamp: number;
}

export interface DirectMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
}

export interface User {
  uid: string;
  name: string;
  username: string;
  email: string;
  profilePicture: string;
  bio?: string;
  online?: boolean;
  lastSeen?: number;
  isPremium?: boolean;
  premiumType?: 'gold' | 'diamond' | 'silver' | 'owner' | 'lifetime';
  isAdmin?: boolean;
  isBanned?: boolean;
  blockedUsers?: { [key: string]: boolean };
  wallpaper?: string;
  coins?: number;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userProfile: string;
  content: string;
  timestamp: number;
  likes: { [key: string]: boolean };
  comments?: { [key: string]: Comment };
  isPremium?: boolean;
  premiumType?: string;
}

export interface Comment {
    id: string;
    userId: string;
    userName: string;
    userProfile: string;
    text: string;
    timestamp: number;
    likes?: { [key: string]: boolean };
    supports?: { [key: string]: boolean };
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
  status: 'sent' | 'delivered' | 'read';
  isPremium?: boolean;
  replyingTo?: {
    messageId: string;
    text: string;
    senderName: string;
  };
  deleted?: boolean;
  deletedFor?: { [key: string]: boolean };
}

export interface ChatListItem {
  id: string; // other user's id
  name: string;
  profilePicture: string;
  lastMessage: string;
  timestamp: number;
  unreadCount: number;
  isPremium?: boolean;
  premiumType?: string;
}

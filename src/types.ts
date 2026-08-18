export type ScreenType = 
  | 'welcome'
  | 'create-account'
  | 'set-location'
  | 'choose-interests'
  | 'home'
  | 'new-post'
  | 'posted-success';

export type TabType = 'home' | 'activity' | 'profile';

export type PostCategory = 'ask' | 'borrow' | 'sell' | 'recommend' | 'announcement' | 'event';

export interface UserProfile {
  name: string;
  phone: string;
  avatarUrl: string;
  neighborhood: string;
  joinedDate: string;
  interests: string[];
  toolsSharedCount: number;
  helpfulVotes: number;
}

export interface ReplyItem {
  id: string;
  author: string;
  authorAvatar?: string;
  authorInitial: string;
  location: string;
  timestamp: string;
  content: string;
}

export interface PostItem {
  id: string;
  category: PostCategory;
  author: string;
  authorInitial: string;
  authorAvatar?: string;
  location: string;
  timestamp: string;
  content: string;
  image?: string;
  replies: ReplyItem[];
  likes?: number;
  isLiked?: boolean;
}

export interface ActivityNotification {
  id: string;
  type: 'reply' | 'borrow_request' | 'recommendation' | 'event';
  title: string;
  description: string;
  timestamp: string;
  author: string;
  authorInitial: string;
  authorAvatar?: string;
  read: boolean;
  actionText?: string;
}

export interface NeighborhoodLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  verifiedNeighborsCount: number;
  activeItemsCount: number;
}

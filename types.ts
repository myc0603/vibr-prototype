
export interface Song {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  duration: string;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  followers: number;
  following: number;
  bio: string;
  isCurrentUser?: boolean; // To determine Recap vs Follow button
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  user: User;
  song: Song;
  content: string;
  likes: number;
  comments: number;
  commentsList?: Comment[];
  createdAt: string;
  songCount?: number; // To simulate multiple songs in a post (stacked effect)
}

export interface Notification {
  id: string;
  type: 'content' | 'user' | 'sync';
  user: User;      // The actor (who triggered the notification)
  text: string;    // Main notification text
  subText?: string; // Additional context (e.g. content preview)
  targetImage?: string; // Album cover for content notifications
  createdAt: string;
  isRead: boolean;
  roomData?: { id: string; code: string; name: string }; // For sync invites
}

export interface SyncRoom {
  id: string;
  code: string;
  name: string;
  host: User;
  participants: User[];
  isActive: boolean;
  currentSong?: Song;
}

export interface ChatMessage {
  id: string;
  user: User;
  text: string;
  timestamp: string;
}

export enum SidebarItemType {
  PROFILE = 'profile',
  SEARCH = 'search',
  NOTIFICATIONS = 'notifications',
  ARCHIVE = 'archive',
  SYNC = 'sync',
  HOME = 'home',
  SETTINGS = 'settings',
  CREATE = 'create',
}

export type ViewState = 'HOME' | 'PROFILE' | 'ARCHIVE' | 'SYNC';


import { Post, Song, User, Playlist, Notification, SyncRoom, ChatMessage, Comment } from './types';

export const MOCK_USERS: User[] = [
  { 
    id: 'u1', 
    name: '김예빈', 
    avatarUrl: 'https://picsum.photos/seed/u1/100/100',
    followers: 245,
    following: 128,
    bio: '음악으로 일상을 기록합니다 🎧\nIndie Pop | Jazz | Lo-fi',
    isCurrentUser: true
  },
  { 
    id: 'u2', 
    name: '김승호', 
    avatarUrl: 'https://picsum.photos/seed/u2/100/100',
    followers: 892,
    following: 45,
    bio: '새벽 감성 플레이리스트 🌙',
    isCurrentUser: false
  },
  { 
    id: 'u3', 
    name: '문예찬', 
    avatarUrl: 'https://picsum.photos/seed/u3/100/100',
    followers: 120,
    following: 300,
    bio: '운동할 때 듣는 힙합 모음 🔥',
    isCurrentUser: false
  },
  { 
    id: 'u4', 
    name: '장재혁', 
    avatarUrl: 'https://picsum.photos/seed/u4/100/100',
    followers: 120,
    following: 300,
    bio: '코딩할 때 듣는 팝송 모음 💻',
    isCurrentUser: false
  },
];

export const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', user: MOCK_USERS[1], text: '이 노래 도입부 소름 돋아요.. 너무 좋음!', createdAt: '5분 전' },
  { id: 'c2', user: MOCK_USERS[2], text: '공감합니다. 분위기 미쳤네요 ㄷㄷ', createdAt: '2분 전' },
  { id: 'c3', user: MOCK_USERS[3], text: '저도 플레이리스트에 바로 담았어요!', createdAt: '방금 전' },
];

export const MOCK_SONGS: Song[] = [
  { id: 's1', title: 'City Lights', artist: 'Midnight Blue', coverUrl: 'https://picsum.photos/seed/art1/400/400', duration: '3:42' },
  { id: 's2', title: 'Summer Breeze', artist: 'Ocean Waves', coverUrl: 'https://picsum.photos/seed/art2/400/400', duration: '2:55' },
  { id: 's3', title: 'Neon Dreams', artist: 'Retro Future', coverUrl: 'https://picsum.photos/seed/art3/400/400', duration: '4:10' },
  { id: 's4', title: 'Coffee Break', artist: 'Jazz Cafe', coverUrl: 'https://picsum.photos/seed/art4/400/400', duration: '3:15' },
  { id: 's5', title: 'Mountain High', artist: 'Nature Sounds', coverUrl: 'https://picsum.photos/seed/art5/400/400', duration: '5:01' },
  { id: 's6', title: 'Rainy Day', artist: 'Cloudy Sky', coverUrl: 'https://picsum.photos/seed/art6/400/400', duration: '3:30' },
  { id: 's7', title: 'Urban Night', artist: 'Seoul Beats', coverUrl: 'https://picsum.photos/seed/art7/400/400', duration: '2:45' },
  { id: 's8', title: 'Sunday Morning', artist: 'Acoustic Soul', coverUrl: 'https://picsum.photos/seed/art8/400/400', duration: '4:20' },
  { id: 's9', title: 'Workout Energy', artist: 'Power Gym', coverUrl: 'https://picsum.photos/seed/art9/400/400', duration: '3:50' },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    user: MOCK_USERS[0],
    song: MOCK_SONGS[0],
    content: '요즘 밤에 듣기 딱 좋은 노래 🌙 분위기 깡패네요.',
    likes: 124,
    comments: 12,
    commentsList: MOCK_COMMENTS,
    createdAt: '2시간 전',
    songCount: 1
  },
  {
    id: 'p2',
    user: MOCK_USERS[1],
    song: MOCK_SONGS[1],
    content: '드라이브 갈 때 필수! 시원한 느낌이 너무 좋아요.',
    likes: 89,
    comments: 5,
    commentsList: [MOCK_COMMENTS[0]],
    createdAt: '5시간 전',
    songCount: 3
  },
  {
    id: 'p3',
    user: MOCK_USERS[2],
    song: MOCK_SONGS[2],
    content: '작업할 때 노동요로 추천합니다. 💻☕️',
    likes: 245,
    comments: 34,
    commentsList: MOCK_COMMENTS,
    createdAt: '1일 전',
    songCount: 1
  },
  {
    id: 'p4',
    user: MOCK_USERS[3],
    song: MOCK_SONGS[3],
    content: '카페에서 듣기 좋은 재즈',
    likes: 56,
    comments: 8,
    commentsList: [],
    createdAt: '2일 전',
    songCount: 5
  },
  {
    id: 'p5',
    user: MOCK_USERS[2],
    song: MOCK_SONGS[4],
    content: '등산할 때 듣는 플레이리스트',
    likes: 23,
    comments: 2,
    createdAt: '3일 전',
    songCount: 1
  },
  {
    id: 'p6',
    user: MOCK_USERS[0],
    song: MOCK_SONGS[5],
    content: '비오는 날 감성',
    likes: 210,
    comments: 45,
    createdAt: '4일 전',
    songCount: 2
  },
  {
    id: 'p7',
    user: MOCK_USERS[1],
    song: MOCK_SONGS[6],
    content: '서울의 밤',
    likes: 112,
    comments: 10,
    createdAt: '5일 전',
    songCount: 1
  },
  {
    id: 'p8',
    user: MOCK_USERS[0],
    song: MOCK_SONGS[7],
    content: '등산할 때 듣는 플레이리스트',
    likes: 23,
    comments: 2,
    createdAt: '3일 전',
    songCount: 1
  },
  {
    id: 'p9',
    user: MOCK_USERS[0],
    song: MOCK_SONGS[8],
    content: '비오는 날 감성',
    likes: 210,
    comments: 45,
    createdAt: '4일 전',
    songCount: 2
  },
  {
    id: 'p10',
    user: MOCK_USERS[0],
    song: MOCK_SONGS[4],
    content: '서울의 밤',
    likes: 112,
    comments: 10,
    createdAt: '5일 전',
    songCount: 1
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n6',
    type: 'sync',
    user: MOCK_USERS[3], // 장재혁
    text: '님이 회원님을 협업 플레이리스트에 초대했습니다.',
    subText: '코딩할 때 듣는 팝송 모음 💻',
    roomData: { id: 'room2', code: '1102', name: '코딩 집중 모드 🔥' },
    createdAt: '지금',
    isRead: false
  },
  {
    id: 'n1',
    type: 'content',
    user: MOCK_USERS[1], // 김승호 (Mock data adjusted)
    text: '님이 회원님의 게시물을 좋아합니다.',
    subText: '드라이브 갈 때 필수! 시원한 느낌이 너무 좋아요.',
    targetImage: MOCK_SONGS[1].coverUrl,
    createdAt: '2분 전',
    isRead: false
  },
  {
    id: 'n2',
    type: 'user',
    user: MOCK_USERS[2], // 문예찬
    text: '님이 회원님을 팔로우하기 시작했습니다.',
    createdAt: '10분 전',
    isRead: false
  },
  {
    id: 'n3',
    type: 'content',
    user: MOCK_USERS[1], 
    text: '님이 댓글을 남겼습니다.',
    subText: '이 노래 제목이 뭔가요?',
    targetImage: MOCK_SONGS[2].coverUrl,
    createdAt: '1시간 전',
    isRead: true
  },
  {
    id: 'n4',
    type: 'user',
    user: MOCK_USERS[3], 
    text: '님이 새로운 게시물을 업로드했습니다.',
    createdAt: '1일 전',
    isRead: true
  }
];

export const MOCK_SYNC_ROOMS: SyncRoom[] = [
  {
    id: 'room1',
    code: '8291',
    name: '퇴근길 드라이브 🚗',
    host: MOCK_USERS[1], 
    participants: [MOCK_USERS[1], MOCK_USERS[2]],
    isActive: true,
    currentSong: MOCK_SONGS[1]
  },
  {
    id: 'room2',
    code: '1102',
    name: '코딩 집중 모드 🔥',
    host: MOCK_USERS[3],
    participants: [MOCK_USERS[3], MOCK_USERS[0]],
    isActive: true,
    currentSong: MOCK_SONGS[2]
  }
];

export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  { id: 'c1', user: MOCK_USERS[1], text: '이 노래 진짜 좋다!', timestamp: '오후 8:30' },
  { id: 'c2', user: MOCK_USERS[2], text: '그치? 드라이브할 때 딱이야.', timestamp: '오후 8:31' },
  { id: 'c3', user: MOCK_USERS[1], text: '다음 곡은 좀 신나는 걸로 갈까?', timestamp: '오후 8:32' },
];

export const INITIAL_PLAYLIST: Song[] = [
  MOCK_SONGS[0],
  MOCK_SONGS[1],
  MOCK_SONGS[2],
  MOCK_SONGS[3],
];

// Added missing mock data exports to fix compilation errors
export const MOCK_PLAYLISTS: Playlist[] = [
  {
    id: 'pl1',
    name: '새벽 감성 플레이리스트 🌙',
    songs: [MOCK_SONGS[0], MOCK_SONGS[5], MOCK_SONGS[6]]
  },
  {
    id: 'pl2',
    name: '운동할 때 듣는 곡 🔥',
    songs: [MOCK_SONGS[8], MOCK_SONGS[4]]
  },
  {
    id: 'pl3',
    name: '코딩 집중 모드 💻',
    songs: [MOCK_SONGS[2], MOCK_SONGS[3]]
  }
];

export const MOCK_LIKED_PLAYLIST: Playlist = {
  id: 'liked',
  name: '좋아요 표시한 곡',
  songs: [MOCK_SONGS[0], MOCK_SONGS[1], MOCK_SONGS[2], MOCK_SONGS[5]]
};

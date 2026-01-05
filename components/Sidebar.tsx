
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  User, 
  Search, 
  Box, 
  RefreshCcw, 
  Home, 
  Settings, 
  PlusCircle, 
  LogOut,
  ChevronRight,
  XCircle,
  Music,
  AtSign,
  Bell,
  Heart,
  ArrowRight,
  Users,
  RefreshCw
} from 'lucide-react';
import { SidebarItemType, SyncRoom } from '../types';
import { MOCK_SONGS, MOCK_USERS, MOCK_NOTIFICATIONS, MOCK_SYNC_ROOMS } from '../constants';

interface SidebarProps {
  isExpanded: boolean;
  toggleSidebar: () => void;
  activeItem: string;
  onNavigate: (item: SidebarItemType, data?: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isExpanded, toggleSidebar, activeItem, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ type: 'song' | 'user', data: any }[]>([]);
  
  // Drawer State
  const [activeDrawer, setActiveDrawer] = useState<SidebarItemType | null>(null);
  
  // Sync States
  const [roomCode, setRoomCode] = useState('');

  const menuItems = [
    { type: SidebarItemType.HOME, icon: Home, label: '홈' },
    { type: SidebarItemType.SEARCH, icon: Search, label: '검색' },
    { type: SidebarItemType.NOTIFICATIONS, icon: Bell, label: '알림' },
    { type: SidebarItemType.ARCHIVE, icon: Box, label: '보관함' },
    { type: SidebarItemType.SYNC, icon: RefreshCcw, label: 'Sync / 협업' },
    { type: SidebarItemType.PROFILE, icon: User, label: '프로필' },
    { type: SidebarItemType.SETTINGS, icon: Settings, label: '설정' },
  ];

  const isSearchOpen = activeDrawer === SidebarItemType.SEARCH;
  const isNotificationOpen = activeDrawer === SidebarItemType.NOTIFICATIONS;
  const isSyncOpen = activeDrawer === SidebarItemType.SYNC;
  
  // Any drawer open
  const isDrawerOpen = isSearchOpen || isNotificationOpen || isSyncOpen;

  // Close drawer if external navigation changes activeItem to non-drawer type
  useEffect(() => {
    const drawerTypes = [SidebarItemType.SEARCH, SidebarItemType.NOTIFICATIONS, SidebarItemType.SYNC];
    if (!drawerTypes.includes(activeItem as SidebarItemType)) {
      setActiveDrawer(null);
    }
  }, [activeItem]);

  // Search Logic
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    if (searchQuery.startsWith('@')) {
      // User Search
      const query = searchQuery.slice(1).toLowerCase();
      const users = MOCK_USERS.filter(user => 
        user.name.toLowerCase().includes(query) || 
        user.id.toLowerCase().includes(query)
      );
      setSearchResults(users.map(u => ({ type: 'user', data: u })));
    } else {
      // Music Search
      const query = searchQuery.toLowerCase();
      const songs = MOCK_SONGS.filter(song => 
        song.title.toLowerCase().includes(query) || 
        song.artist.toLowerCase().includes(query)
      );
      setSearchResults(songs.map(s => ({ type: 'song', data: s })));
    }
  }, [searchQuery]);

  const handleItemClick = (type: SidebarItemType) => {
    onNavigate(type);
    
    const drawerTypes = [SidebarItemType.SEARCH, SidebarItemType.NOTIFICATIONS, SidebarItemType.SYNC];
    
    if (drawerTypes.includes(type)) {
      // Toggle Drawer
      setActiveDrawer(prev => prev === type ? null : type);
    } else {
      // Close Drawer for other items
      setActiveDrawer(null);
    }

    if (type !== SidebarItemType.SEARCH) {
      setSearchQuery(''); 
    }
    if (type !== SidebarItemType.SYNC) {
      setRoomCode('');
    }
  };

  const handleJoinRoom = (room?: SyncRoom) => {
    onNavigate(SidebarItemType.SYNC, { roomId: room?.id || 'new', code: room?.code || roomCode });
    setActiveDrawer(null); 
  };

  return (
    <div className="flex h-full relative z-30">
      {/* 1. Main Icon Bar */}
      <nav 
        className={`
          h-full bg-background border-r-2 border-primary flex flex-col justify-between py-6 transition-all duration-300 ease-in-out z-40 relative
          ${isExpanded && !isDrawerOpen ? 'w-64' : 'w-20'}
        `}
      >
        <div className="px-4 mb-8 flex items-center justify-between">
          <button 
            onClick={toggleSidebar}
            disabled={isDrawerOpen} 
            className={`
              p-2 rounded-lg transition-colors border-2 border-transparent group
              ${isDrawerOpen ? 'opacity-50 cursor-not-allowed' : 'hover:bg-accent hover:text-primary hover:border-primary'}
            `}
          >
             <Menu className="w-6 h-6" />
          </button>
          
          {isExpanded && !isDrawerOpen && (
            <button onClick={() => onNavigate(SidebarItemType.HOME)}>
              <span className="font-black text-xl tracking-tighter text-secondary animate-fade-in">VIBR</span>
            </button>
          )}
        </div>

        <div className="flex-1 px-3 space-y-4">
          {menuItems.map((item, index) => {
            const isActive = activeItem === item.type;
            const showLabel = isExpanded && !isDrawerOpen;

            return (
              <button 
                key={index}
                onClick={() => handleItemClick(item.type)}
                className={`
                  w-full flex items-center p-3 rounded-xl transition-all duration-200 group
                  border-2 
                  ${isActive 
                    ? 'bg-white border-primary shadow-[4px_4px_0px_0px_#00214D]' 
                    : 'border-transparent hover:bg-grayish hover:border-primary/30'}
                `}
                title={item.label}
              >
                <div className="relative">
                   <item.icon className={`w-6 h-6 flex-shrink-0 transition-transform ${isActive ? 'text-secondary' : 'text-primary group-hover:scale-110'}`} />
                   {item.type === SidebarItemType.NOTIFICATIONS && (
                     <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-secondary rounded-full border border-white animate-pulse"></span>
                   )}
                   {item.type === SidebarItemType.SYNC && (
                     <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-accent rounded-full border border-white"></span>
                   )}
                </div>
                
                {showLabel && (
                  <span className="ml-4 font-bold whitespace-nowrap overflow-hidden animate-fade-in text-primary">
                    {item.label}
                  </span>
                )}
              </button>
            )
          })}

          <div className="h-[2px] bg-grayish mx-2 my-4" />

          <button 
            onClick={() => onNavigate(SidebarItemType.CREATE)}
            className={`
              w-full flex items-center p-3 rounded-xl transition-all duration-200 group
              bg-primary text-white hover:bg-secondary hover:shadow-[4px_4px_0px_0px_#00EBC7]
            `}
            title="생성"
          >
            <PlusCircle className="w-6 h-6 flex-shrink-0" />
            {isExpanded && !isDrawerOpen && (
              <span className="ml-4 font-bold whitespace-nowrap overflow-hidden animate-fade-in">
                생성
              </span>
            )}
          </button>
        </div>

        <div className="px-3 mt-auto">
          <button className="w-full flex items-center p-3 text-gray-400 hover:text-secondary transition-colors">
              <LogOut className="w-6 h-6" />
              {isExpanded && !isDrawerOpen && <span className="ml-4 font-medium text-sm animate-fade-in">로그아웃</span>}
          </button>
        </div>
      </nav>

      {/* 2. Slide-out Search Drawer */}
      <div 
        className={`
          absolute top-0 left-20 h-full bg-white border-r-2 border-primary z-30 transition-transform duration-300 ease-in-out shadow-[8px_0px_20px_rgba(0,0,0,0.05)]
          ${isSearchOpen ? 'translate-x-0 w-[400px]' : '-translate-x-full w-[400px] opacity-0 pointer-events-none'}
        `}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b-2 border-primary/10">
            <h2 className="text-3xl font-black text-primary mb-6">검색</h2>
            <div className="relative">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="음악 검색, @사용자 검색"
                className="w-full pl-10 pr-10 py-3 bg-grayish rounded-xl border-2 border-transparent focus:bg-white focus:border-primary focus:outline-none focus:ring-0 transition-all font-bold text-primary placeholder:text-gray-400"
                autoFocus={isSearchOpen}
              />
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary"
                >
                  <XCircle className="w-5 h-5 fill-current text-gray-200" />
                </button>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
            {!searchQuery ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-300">
                <Search className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-bold text-sm">새로운 음악과 친구를 찾아보세요</p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="p-4 text-center text-gray-400 font-bold text-sm">
                검색 결과가 없습니다.
              </div>
            ) : (
              <div className="space-y-1">
                {searchResults.map((result, idx) => (
                  <button 
                    key={idx}
                    className="w-full flex items-center p-3 hover:bg-grayish rounded-xl transition-colors text-left group"
                  >
                    {result.type === 'song' ? (
                      <>
                        <div className="relative w-12 h-12 mr-4 flex-shrink-0">
                          <img src={result.data.coverUrl} alt="cover" className="w-full h-full rounded-md object-cover border border-gray-200" />
                          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-gray-100">
                            <Music className="w-3 h-3 text-secondary" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-primary truncate group-hover:text-secondary transition-colors">{result.data.title}</p>
                          <p className="text-xs text-gray-500 truncate">{result.data.artist}</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="relative w-12 h-12 mr-4 flex-shrink-0">
                          <img src={result.data.avatarUrl} alt="avatar" className="w-full h-full rounded-full object-cover border border-gray-200" />
                          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-gray-100">
                            <AtSign className="w-3 h-3 text-accent" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center">
                            <p className="font-bold text-primary truncate group-hover:text-accent transition-colors">{result.data.name}</p>
                            {result.data.isCurrentUser && <span className="ml-2 text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-bold">ME</span>}
                          </div>
                          <p className="text-xs text-gray-500 truncate">@{result.data.id} • 팔로워 {result.data.followers}</p>
                        </div>
                      </>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="p-4 bg-grayish/30 border-t border-primary/10 text-center">
             <span className="text-xs font-bold text-gray-400">@를 입력하여 사용자 검색</span>
          </div>
        </div>
      </div>

      {/* 3. Slide-out Notifications Drawer */}
      <div 
        className={`
          absolute top-0 left-20 h-full bg-white border-r-2 border-primary z-30 transition-transform duration-300 ease-in-out shadow-[8px_0px_20px_rgba(0,0,0,0.05)]
          ${isNotificationOpen ? 'translate-x-0 w-[400px]' : '-translate-x-full w-[400px] opacity-0 pointer-events-none'}
        `}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b-2 border-primary/10 flex items-center justify-between">
            <h2 className="text-3xl font-black text-primary">알림</h2>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
            <div className="space-y-4 p-2">
              <div className="text-sm font-bold text-secondary uppercase tracking-wider px-2">이번 주</div>
              
              {MOCK_NOTIFICATIONS.map((noti) => (
                <div 
                  key={noti.id}
                  className="flex flex-col p-3 hover:bg-grayish rounded-xl transition-colors cursor-pointer group relative"
                >
                  <div className="flex items-start">
                    {!noti.isRead && (
                      <div className="absolute top-5 right-3 w-2 h-2 bg-secondary rounded-full"></div>
                    )}
                    <div className="relative mr-4 flex-shrink-0">
                      {noti.type === 'sync' ? (
                        <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center border-2 border-accent">
                          <RefreshCw className="w-6 h-6 text-primary" />
                        </div>
                      ) : noti.type === 'user' ? (
                        <div className="w-12 h-12">
                          <img src={noti.user.avatarUrl} alt={noti.user.name} className="w-full h-full rounded-full object-cover border border-gray-200" />
                          <div className="absolute -bottom-1 -right-1 bg-primary text-white p-0.5 rounded-full border border-white">
                            <User className="w-3 h-3" />
                          </div>
                        </div>
                      ) : (
                        <div className="w-12 h-12">
                          <img src={noti.targetImage} alt="content" className="w-full h-full rounded-md object-cover border border-gray-200" />
                          <div className="absolute -bottom-1 -right-1 bg-secondary text-white p-0.5 rounded-full border border-white">
                            <Heart className="w-3 h-3 fill-current" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <p className="text-sm text-primary leading-snug">
                        <span className="font-bold mr-1">{noti.user.name}</span>
                        {noti.text}
                      </p>
                      {noti.subText && (
                        <p className={`text-xs font-medium mt-1 truncate border-l-2 pl-2 ${noti.type === 'sync' ? 'border-accent text-primary/70 italic' : 'border-gray-300 text-gray-500'}`}>
                          {noti.subText}
                        </p>
                      )}
                      <p className="text-[10px] text-gray-400 font-bold mt-1.5">{noti.createdAt}</p>
                    </div>
                  </div>

                  {/* Accept Button for Sync Invites - Moved to Bottom Right */}
                  {noti.type === 'sync' && noti.roomData && (
                    <div className="mt-2 flex justify-end">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate(SidebarItemType.SYNC, { roomId: noti.roomData?.id, code: noti.roomData?.code });
                          setActiveDrawer(null);
                        }}
                        className="bg-primary text-white text-xs font-black px-6 py-2 rounded-lg hover:bg-secondary hover:shadow-[4px_4px_0px_0px_#00EBC7] transition-all"
                      >
                        초대 수락
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 text-center">
              <button className="text-xs font-bold text-gray-400 hover:text-primary transition-colors">
                지난 알림 모두 보기
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Slide-out Sync Drawer */}
      <div 
        className={`
          absolute top-0 left-20 h-full bg-white border-r-2 border-primary z-30 transition-transform duration-300 ease-in-out shadow-[8px_0px_20px_rgba(0,0,0,0.05)]
          ${isSyncOpen ? 'translate-x-0 w-[400px]' : '-translate-x-full w-[400px] opacity-0 pointer-events-none'}
        `}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b-2 border-primary/10">
            <h2 className="text-3xl font-black text-primary mb-1">Sync</h2>
            <p className="text-gray-500 font-medium text-sm">친구와 실시간으로 음악을 공유하세요</p>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
            <div className="mb-6">
              <label className="text-sm font-bold text-primary mb-2 block uppercase tracking-wider">방 번호 입력</label>
              <div className="flex">
                <input 
                  type="text" 
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value)}
                  placeholder="CODE"
                  className="flex-1 pl-4 pr-4 py-3 bg-grayish rounded-l-xl border-2 border-r-0 border-primary focus:bg-white focus:outline-none focus:ring-0 transition-all font-bold text-primary placeholder:text-gray-400 uppercase tracking-widest"
                />
                <button 
                  onClick={() => handleJoinRoom()}
                  disabled={!roomCode}
                  className="bg-primary text-white px-4 rounded-r-xl border-2 border-primary hover:bg-secondary hover:border-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="mb-10">
              <button 
                onClick={() => handleJoinRoom()}
                className="w-full py-4 bg-secondary text-white font-black text-lg rounded-xl shadow-[4px_4px_0px_0px_#00EBC7] border-2 border-transparent hover:border-primary hover:shadow-[6px_6px_0px_0px_#00214D] hover:-translate-y-1 transition-all active:shadow-none active:translate-y-0"
              >
                새로운 방 생성
              </button>
            </div>
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-bold text-primary uppercase tracking-wider">기존 방</label>
                <button className="text-xs font-bold text-gray-400 hover:text-primary">새로고침</button>
              </div>
              <div className="space-y-4">
                {MOCK_SYNC_ROOMS.map(room => (
                  <div 
                    key={room.id}
                    onClick={() => handleJoinRoom(room)}
                    className="group bg-white border-2 border-primary rounded-xl p-4 cursor-pointer hover:bg-highlight hover:shadow-[4px_4px_0px_0px_#00214D] transition-all relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start mb-2 relative z-10">
                      <div className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">LIVE</div>
                      <div className="flex items-center text-gray-500 text-xs font-bold">
                        <Users className="w-3 h-3 mr-1" />
                        {room.participants.length}
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-primary mb-3 relative z-10 group-hover:text-primary transition-colors">{room.name}</h3>
                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex -space-x-2">
                        {room.participants.map((p, i) => (
                          <img key={i} src={p.avatarUrl} alt={p.name} className="w-8 h-8 rounded-full border-2 border-white" />
                        ))}
                      </div>
                      <div className="text-xs font-bold text-gray-400 group-hover:text-primary/70">#{room.code}</div>
                    </div>
                    <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-gray-100 rounded-full group-hover:bg-white/30 transition-colors z-0"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

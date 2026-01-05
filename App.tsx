
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import PostCard from './components/PostCard';
import RightPanel from './components/RightPanel';
import ProfilePage from './components/ProfilePage';
import ArchivePage from './components/ArchivePage';
import SyncPage from './components/SyncPage';
import CreatePostModal from './components/CreatePostModal';
import PostDetailModal from './components/PostDetailModal';
import { MOCK_POSTS, INITIAL_PLAYLIST, MOCK_SONGS, MOCK_USERS } from './constants';
import { Song, SidebarItemType, ViewState, Post } from './types';

const App: React.FC = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [currentSong, setCurrentSong] = useState<Song | null>(MOCK_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlist, setPlaylist] = useState<Song[]>(INITIAL_PLAYLIST);
  
  // Navigation State
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [activeSidebarItem, setActiveSidebarItem] = useState<string>(SidebarItemType.HOME);
  const [viewUserId, setViewUserId] = useState<string | null>(null);
  
  // Sync Data
  const [syncRoomData, setSyncRoomData] = useState<{roomId?: string, code?: string} | null>(null);

  // Modal State
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [preSelectedSong, setPreSelectedSong] = useState<Song | undefined>(undefined);
  
  // Post Detail Modal State
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const toggleSidebar = () => {
    setIsSidebarExpanded(prev => !prev);
  };

  const handlePlaySong = (song: Song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
      if (!playlist.find(s => s.id === song.id)) {
        setPlaylist([song, ...playlist]);
      }
    }
  };

  const handleOpenCreatePost = (song?: Song) => {
    setPreSelectedSong(song);
    setCreateModalOpen(true);
  };

  const handleNavigate = (item: SidebarItemType, data?: any) => {
    setActiveSidebarItem(item);
    
    if (item === SidebarItemType.CREATE) {
      handleOpenCreatePost();
      return;
    }

    if (item === SidebarItemType.SYNC) {
      if (data && (data.roomId || data.code)) {
        setSyncRoomData(data);
        setCurrentView('SYNC');
        setViewUserId(null);
        setIsSidebarExpanded(false);
      }
      return;
    }

    if (item === SidebarItemType.PROFILE) {
      setCurrentView('PROFILE');
      setViewUserId(MOCK_USERS[0].id);
    } else if (item === SidebarItemType.HOME) {
      setCurrentView('HOME');
      setViewUserId(null);
    } else if (item === SidebarItemType.ARCHIVE) {
      setCurrentView('ARCHIVE');
      setViewUserId(null);
    }
  };

  const handleUserClick = (userId: string) => {
    setActiveSidebarItem(SidebarItemType.PROFILE); 
    setCurrentView('PROFILE');
    setViewUserId(userId);
  };

  const handleOpenPostDetail = (post: Post) => {
    setSelectedPost(post);
  };

  const handleClosePostDetail = () => {
    setSelectedPost(null);
  };

  // Content Renderer
  const renderContent = () => {
    if (currentView === 'SYNC') {
      return (
        <SyncPage 
          onLeave={() => {
            setCurrentView('HOME');
            setActiveSidebarItem(SidebarItemType.HOME);
            setSyncRoomData(null);
          }}
          initialRoomId={syncRoomData?.roomId}
          initialCode={syncRoomData?.code}
          onOpenCreatePost={handleOpenCreatePost}
        />
      );
    }

    if (currentView === 'ARCHIVE') {
      return <ArchivePage onPlaySong={handlePlaySong} />;
    }

    if (currentView === 'PROFILE' && viewUserId) {
      const user = MOCK_USERS.find(u => u.id === viewUserId) || MOCK_USERS[0];
      const userPosts = MOCK_POSTS.filter(p => p.user.id === viewUserId);
      const displayPosts = userPosts.length > 0 ? userPosts : MOCK_POSTS.filter(p => p.user.id === 'u1');

      return (
        <ProfilePage 
          user={user} 
          posts={displayPosts} 
          onPlay={handlePlaySong} 
          onOpenDetail={handleOpenPostDetail} 
        />
      );
    }

    return (
      <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-2xl mx-auto">
            <div className="space-y-4">
              {MOCK_POSTS.map((post) => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  onPlay={handlePlaySong}
                  isPlaying={isPlaying && currentSong?.id === post.song.id}
                  onUserClick={handleUserClick}
                  onOpenDetail={handleOpenPostDetail}
                />
              ))}
              <div className="py-8 text-center">
                 <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            </div>
          </div>
        </div>
    );
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans text-primary">
      <Sidebar 
        isExpanded={isSidebarExpanded} 
        toggleSidebar={toggleSidebar} 
        activeItem={activeSidebarItem}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {currentView !== 'SYNC' && (
          <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b-2 border-primary px-6 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-black italic tracking-tighter text-primary uppercase">
              {currentView === 'HOME' ? 'FEED' : currentView}
            </h1>
          </header>
        )}
        {renderContent()}
      </main>

      {currentView !== 'SYNC' && (
        <RightPanel 
          currentSong={currentSong} 
          isPlaying={isPlaying} 
          togglePlay={() => setIsPlaying(!isPlaying)}
          playlist={playlist}
          onOpenCreatePost={handleOpenCreatePost}
        />
      )}

      {/* Modals */}
      <CreatePostModal 
        isOpen={isCreateModalOpen} 
        onClose={() => {
          setCreateModalOpen(false);
          setPreSelectedSong(undefined);
        }}
        initialSong={preSelectedSong}
      />

      <PostDetailModal 
        isOpen={!!selectedPost}
        post={selectedPost}
        onClose={handleClosePostDetail}
        onPlay={handlePlaySong}
        isPlaying={isPlaying && currentSong?.id === selectedPost?.song.id}
      />
    </div>
  );
};

export default App;

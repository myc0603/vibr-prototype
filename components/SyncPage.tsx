import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Copy, 
  LogOut, 
  Send, 
  Music, 
  Plus, 
  ChevronUp, 
  ChevronDown, 
  Trash2, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Download,
  CheckCircle2,
  PlusCircle,
  FolderPlus
} from 'lucide-react';
import { SyncRoom, User, ChatMessage, Song } from '../types';
import { MOCK_USERS, MOCK_CHAT_MESSAGES, MOCK_SONGS, MOCK_SYNC_ROOMS, INITIAL_PLAYLIST, MOCK_PLAYLISTS } from '../constants';

interface SyncPageProps {
  onLeave: () => void;
  initialRoomId?: string;
  initialCode?: string;
  onOpenCreatePost?: (song: Song) => void;
}

const SyncPage: React.FC<SyncPageProps> = ({ onLeave, initialRoomId, initialCode, onOpenCreatePost }) => {
  // --- STATE: Left Panel (Participants) ---
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [invitedUsers, setInvitedUsers] = useState<Set<string>>(new Set());
  
  // --- STATE: Center Panel (Chat) ---
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_CHAT_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // --- STATE: Right Panel (Shared Playlist & Player) ---
  const [sharedPlaylist, setSharedPlaylist] = useState<Song[]>(INITIAL_PLAYLIST);
  const [currentSong, setCurrentSong] = useState<Song>(INITIAL_PLAYLIST[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicSearchQuery, setMusicSearchQuery] = useState('');
  const [isMusicSearchOpen, setIsMusicSearchOpen] = useState(false);
  
  // New State for playlist dropdown in player
  const [isPlaylistDropdownOpen, setIsPlaylistDropdownOpen] = useState(false);
  
  // Mock Room Info
  const roomInfo = MOCK_SYNC_ROOMS.find(r => r.id === initialRoomId) || MOCK_SYNC_ROOMS[0];

  // Auto-scroll chat
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  // --- HANDLERS: Left Panel ---
  const handleInvite = (userId: string) => {
    setInvitedUsers(prev => new Set(prev).add(userId));
    // Simulate notification logic here if needed
    setTimeout(() => {
        // Reset invite state after a while just for visual feedback
        // setInvitedUsers(prev => { const n = new Set(prev); n.delete(userId); return n; });
    }, 3000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomInfo.code);
    alert(`방 코드 복사 완료: ${roomInfo.code}`);
  };

  // --- HANDLERS: Center Panel ---
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      user: MOCK_USERS[0], // Current User
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
    setChatInput('');
  };

  // --- HANDLERS: Right Panel ---
  const handleAddSong = (song: Song) => {
    if (!sharedPlaylist.find(s => s.id === song.id)) {
      setSharedPlaylist([...sharedPlaylist, song]);
    }
    setMusicSearchQuery('');
    // Keep search open? Let's close it to focus on playlist
    // setIsMusicSearchOpen(false); 
  };

  const handleRemoveSong = (id: string) => {
    setSharedPlaylist(sharedPlaylist.filter(s => s.id !== id));
  };

  const handleReorderSong = (index: number, direction: 'up' | 'down') => {
    const newPlaylist = [...sharedPlaylist];
    if (direction === 'up' && index > 0) {
      [newPlaylist[index], newPlaylist[index - 1]] = [newPlaylist[index - 1], newPlaylist[index]];
    } else if (direction === 'down' && index < newPlaylist.length - 1) {
      [newPlaylist[index], newPlaylist[index + 1]] = [newPlaylist[index + 1], newPlaylist[index]];
    }
    setSharedPlaylist(newPlaylist);
  };

  const handleExportPlaylist = () => {
    alert('현재 플레이리스트가 내 보관함에 저장되었습니다!');
  };

  const handleAddToPlaylist = (playlistName: string) => {
    alert(`'${currentSong?.title}' 곡이 '${playlistName}' 플레이리스트에 저장되었습니다.`);
    setIsPlaylistDropdownOpen(false);
  };

  const handlePlay = () => setIsPlaying(!isPlaying);

  // Filter Users
  const filteredUsers = MOCK_USERS.filter(u => 
    !u.isCurrentUser && 
    (u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) || u.id.includes(userSearchQuery))
  );

  // Filter Music
  const filteredMusic = MOCK_SONGS.filter(s => 
    s.title.toLowerCase().includes(musicSearchQuery.toLowerCase()) || 
    s.artist.toLowerCase().includes(musicSearchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full w-full bg-background overflow-hidden animate-fade-in">
      
      {/* 1. LEFT PANEL: Participants & Invite */}
      <div className="w-80 border-r-2 border-primary flex flex-col bg-gray-50/50">
        
        {/* Room Header */}
        <div className="p-6 border-b-2 border-primary/20">
           <h2 className="text-xl font-black text-primary truncate mb-1">{roomInfo.name}</h2>
           <button 
             onClick={handleCopyCode}
             className="flex items-center text-xs font-bold text-gray-500 hover:text-secondary transition-colors"
           >
             <Copy className="w-3 h-3 mr-1" />
             CODE: {roomInfo.code}
           </button>
        </div>

        {/* Invite Search */}
        <div className="p-4">
          <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">참가자 리스트</h3>
          <div className="relative mb-4">
            <input 
              type="text" 
              placeholder="사용자 검색..." 
              value={userSearchQuery}
              onChange={(e) => setUserSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border-2 border-primary focus:outline-none focus:ring-1 focus:ring-accent text-sm font-medium"
            />
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>

          {/* User List */}
          <div className="space-y-2 overflow-y-auto max-h-[calc(100vh-350px)] custom-scrollbar pr-1">
            {/* Show search results if query exists, else show participants (mock same list for now) */}
            {filteredUsers.map(user => {
               const isInvited = invitedUsers.has(user.id);
               return (
                <div key={user.id} className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="flex items-center space-x-2 truncate">
                    <img src={user.avatarUrl} alt={user.name} className="w-8 h-8 rounded-full border border-gray-200" />
                    <span className="font-bold text-sm text-primary truncate">{user.name}</span>
                  </div>
                  <button 
                    onClick={() => handleInvite(user.id)}
                    disabled={isInvited}
                    className={`
                      text-xs font-bold px-2 py-1 rounded transition-colors
                      ${isInvited ? 'bg-green-100 text-green-600' : 'bg-primary text-white hover:bg-secondary'}
                    `}
                  >
                    {isInvited ? '초대됨' : '초대'}
                  </button>
                </div>
               );
            })}
             {/* Fallback empty state */}
             {filteredUsers.length === 0 && (
               <p className="text-xs text-center text-gray-400 py-4">검색된 사용자가 없습니다.</p>
             )}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-auto p-4">
          <button 
            onClick={onLeave}
            className="flex items-center text-secondary font-bold hover:text-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5 mr-2" />
            나가기
          </button>
        </div>
      </div>

      {/* 2. CENTER PANEL: Chat */}
      <div className="flex-1 flex flex-col bg-white">
        
        {/* Chat Header (Optional visually, creates spacing) */}
        <div className="p-4 border-b border-gray-100 bg-white shadow-sm z-10">
          <div className="flex -space-x-2 overflow-hidden justify-center py-1">
             {/* Mock avatars for active chatters */}
             {roomInfo.participants.map((u, i) => (
               <img key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src={u.avatarUrl} alt={u.name} />
             ))}
          </div>
        </div>

        {/* Messages Area */}
        <div 
          ref={chatScrollRef}
          className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4 bg-grayish/20"
        >
          {messages.map((msg) => {
            const isMe = msg.user.id === MOCK_USERS[0].id; // Current user check
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[70%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <img src={msg.user.avatarUrl} alt={msg.user.name} className="w-8 h-8 rounded-full border border-gray-200" />
                  </div>
                  
                  {/* Bubble */}
                  <div className={`mx-2 flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                     <div className="flex items-baseline space-x-2 mb-1">
                       <span className="text-xs font-bold text-gray-600">{msg.user.name}</span>
                       <span className="text-[10px] text-gray-400">{msg.timestamp}</span>
                     </div>
                     <div className={`
                       px-4 py-2.5 rounded-2xl font-medium text-sm shadow-sm
                       ${isMe 
                         ? 'bg-primary text-white rounded-tr-none' 
                         : 'bg-white border border-gray-200 text-primary rounded-tl-none'}
                     `}>
                       {msg.text}
                     </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-200">
           <form onSubmit={handleSendMessage} className="relative">
             <input 
               type="text" 
               placeholder="메시지를 입력하세요..." 
               value={chatInput}
               onChange={(e) => setChatInput(e.target.value)}
               className="w-full pl-5 pr-12 py-3 bg-grayish rounded-full border border-transparent focus:bg-white focus:border-primary focus:outline-none transition-all font-medium"
             />
             <button 
               type="submit"
               disabled={!chatInput.trim()}
               className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-secondary text-white rounded-full hover:bg-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
             >
               <Send className="w-4 h-4" />
             </button>
           </form>
        </div>
      </div>

      {/* 3. RIGHT PANEL: Shared Player & Playlist */}
      <div className="w-[420px] bg-background border-l-2 border-primary flex flex-col h-full overflow-hidden">
        
        {/* Now Playing Section */}
        <div className="p-6 border-b-2 border-primary/20 bg-gray-50/30 relative">
           <div className="flex items-center space-x-4 mb-4">
              <div className="w-20 h-20 rounded-xl border-2 border-primary overflow-hidden shadow-[4px_4px_0px_0px_#FDE24F] flex-shrink-0">
                <img src={currentSong.coverUrl} alt="Cover" className={`w-full h-full object-cover ${isPlaying ? 'animate-pulse' : ''}`} />
              </div>
              <div className="min-w-0 flex-1">
                 <h3 className="text-lg font-black text-primary truncate">{currentSong.title}</h3>
                 <p className="text-sm font-bold text-gray-500 truncate mb-2">{currentSong.artist}</p>
                 
                 {/* Player Quick Actions (New) */}
                 <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => onOpenCreatePost && onOpenCreatePost(currentSong)}
                      className="p-1.5 bg-primary text-white rounded-full hover:bg-secondary transition-colors"
                      title="게시"
                    >
                       <PlusCircle className="w-3.5 h-3.5" />
                    </button>
                    <div className="relative">
                       <button 
                         onClick={() => setIsPlaylistDropdownOpen(!isPlaylistDropdownOpen)}
                         className={`p-1.5 rounded-full border border-primary transition-colors ${isPlaylistDropdownOpen ? 'bg-accent text-primary' : 'bg-white hover:bg-gray-100'}`}
                         title="저장"
                       >
                          <FolderPlus className="w-3.5 h-3.5" />
                       </button>

                       {/* Playlist Dropdown */}
                       {isPlaylistDropdownOpen && (
                         <>
                           <div className="fixed inset-0 z-10" onClick={() => setIsPlaylistDropdownOpen(false)}></div>
                           <div className="absolute top-full left-0 mt-2 w-48 bg-white border-2 border-primary rounded-xl shadow-lg z-20 overflow-hidden animate-slide-down">
                              <div className="max-h-40 overflow-y-auto custom-scrollbar">
                                {MOCK_PLAYLISTS.map(pl => (
                                  <button 
                                    key={pl.id}
                                    onClick={() => handleAddToPlaylist(pl.name)}
                                    className="w-full text-left px-3 py-2 text-xs font-bold text-primary hover:bg-grayish hover:text-secondary flex items-center justify-between group"
                                  >
                                    <span className="truncate">{pl.name}</span>
                                    <Plus className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                                  </button>
                                ))}
                              </div>
                           </div>
                         </>
                       )}
                    </div>
                 </div>

              </div>
           </div>

           {/* Progress & Controls */}
           <div className="mb-2">
              <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden border border-primary/30 mb-2">
                 <div className="bg-secondary h-full rounded-full w-[40%]"></div>
              </div>
              <div className="flex items-center justify-center space-x-6">
                 <button className="text-primary hover:text-secondary"><SkipBack className="w-6 h-6 fill-current" /></button>
                 <button onClick={handlePlay} className="p-2 bg-primary text-white rounded-full hover:scale-105 transition-transform">
                    {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
                 </button>
                 <button className="text-primary hover:text-secondary"><SkipForward className="w-6 h-6 fill-current" /></button>
              </div>
           </div>
        </div>

        {/* Playlist Action Bar */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-primary/10 bg-white relative z-20">
           <span className="text-sm font-black text-primary uppercase tracking-wider flex items-center">
             <Music className="w-4 h-4 mr-1" />
             Playlist ({sharedPlaylist.length})
           </span>
           <div className="flex space-x-2">
             <button 
               onClick={() => setIsMusicSearchOpen(!isMusicSearchOpen)}
               className={`p-1.5 rounded-lg border transition-all ${isMusicSearchOpen ? 'bg-primary text-white border-primary' : 'bg-white border-gray-200 hover:border-primary text-gray-500'}`}
               title="음악 추가"
             >
               {isMusicSearchOpen ? <ChevronUp className="w-4 h-4" /> : <Search className="w-4 h-4" />}
             </button>
             <button 
               onClick={handleExportPlaylist}
               className="p-1.5 rounded-lg border border-gray-200 hover:border-primary hover:bg-highlight hover:text-primary text-gray-500 transition-colors"
               title="보관함으로 내보내기"
             >
               <Download className="w-4 h-4" />
             </button>
           </div>
        </div>

        {/* Music Search Dropdown (Overlay) */}
        {isMusicSearchOpen && (
          <div className="bg-grayish/30 p-3 border-b-2 border-primary/20 animate-slide-down">
             <div className="relative mb-2">
               <input 
                 type="text" 
                 placeholder="함께 들을 음악 검색..." 
                 value={musicSearchQuery}
                 onChange={(e) => setMusicSearchQuery(e.target.value)}
                 autoFocus
                 className="w-full pl-8 pr-3 py-2 rounded-lg border border-primary/50 focus:border-primary focus:outline-none text-sm"
               />
               <Search className="w-4 h-4 absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400" />
             </div>
             
             {/* Results */}
             <div className="bg-white rounded-lg border border-gray-200 max-h-48 overflow-y-auto custom-scrollbar">
               {musicSearchQuery && filteredMusic.map(song => (
                 <div key={song.id} className="flex items-center p-2 hover:bg-gray-50 border-b border-gray-100 last:border-0">
                    <img src={song.coverUrl} alt="" className="w-8 h-8 rounded object-cover mr-2" />
                    <div className="flex-1 min-w-0 mr-2">
                       <div className="text-xs font-bold truncate">{song.title}</div>
                       <div className="text-[10px] text-gray-500 truncate">{song.artist}</div>
                    </div>
                    <button 
                      onClick={() => handleAddSong(song)}
                      className="p-1 text-primary hover:text-white hover:bg-secondary rounded-full transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                 </div>
               ))}
               {musicSearchQuery && filteredMusic.length === 0 && (
                 <div className="p-3 text-center text-xs text-gray-400">검색 결과가 없습니다.</div>
               )}
               {!musicSearchQuery && (
                 <div className="p-3 text-center text-xs text-gray-400">검색어를 입력하세요.</div>
               )}
             </div>
          </div>
        )}

        {/* Playlist Items */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white p-2 space-y-2">
          {sharedPlaylist.map((song, idx) => (
             <div 
               key={`${song.id}-${idx}`}
               className={`
                 group flex items-center p-2 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all
                 ${currentSong.id === song.id ? 'bg-primary/5 border-primary/20' : ''}
               `}
             >
                {/* Playing Indicator / Index */}
                <div className="w-6 text-center text-xs font-bold mr-2 text-gray-400">
                  {currentSong.id === song.id ? <CheckCircle2 className="w-4 h-4 text-secondary mx-auto" /> : idx + 1}
                </div>
                
                <img src={song.coverUrl} alt="" className="w-10 h-10 rounded object-cover border border-gray-200 mr-3" />
                
                <div 
                  className="flex-1 min-w-0 cursor-pointer"
                  onClick={() => setCurrentSong(song)}
                >
                   <p className={`text-sm font-bold truncate ${currentSong.id === song.id ? 'text-primary' : 'text-gray-700'}`}>{song.title}</p>
                   <p className="text-xs text-gray-500 truncate">{song.artist}</p>
                </div>

                {/* Controls (Reorder/Delete) */}
                <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                   <button onClick={() => handleReorderSong(idx, 'up')} disabled={idx === 0} className="hover:text-accent disabled:opacity-20"><ChevronUp className="w-3 h-3" /></button>
                   <button onClick={() => handleReorderSong(idx, 'down')} disabled={idx === sharedPlaylist.length - 1} className="hover:text-accent disabled:opacity-20"><ChevronDown className="w-3 h-3" /></button>
                </div>
                <button 
                  onClick={() => handleRemoveSong(song.id)}
                  className="ml-1 p-1.5 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
             </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SyncPage;
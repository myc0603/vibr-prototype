import React, { useState } from 'react';
import { Song } from '../types';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  ListPlus, 
  Plus, 
  Shuffle, 
  Repeat,
  Box,
  PlusCircle,
  FolderPlus,
  Library,
  Check
} from 'lucide-react';
import { MOCK_PLAYLISTS } from '../constants';

interface RightPanelProps {
  currentSong: Song | null;
  isPlaying: boolean;
  togglePlay: () => void;
  playlist: Song[];
  onOpenCreatePost?: (song: Song) => void;
}

const RightPanel: React.FC<RightPanelProps> = ({ currentSong, isPlaying, togglePlay, playlist, onOpenCreatePost }) => {
  const [progress, setProgress] = useState(30);
  const [isPlaylistDropdownOpen, setIsPlaylistDropdownOpen] = useState(false);

  const handleAddToPlaylist = (playlistName: string) => {
    alert(`'${currentSong?.title}' 곡이 '${playlistName}' 플레이리스트에 저장되었습니다.`);
    setIsPlaylistDropdownOpen(false);
  };

  if (!currentSong) {
    return (
      <aside className="w-96 hidden lg:flex flex-col border-l-2 border-primary bg-gray-50 p-8 items-center justify-center text-center">
        <p className="text-gray-400 font-bold">재생 중인 음악이 없습니다.</p>
        <p className="text-gray-400 text-sm mt-2">피드에서 음악을 선택해보세요.</p>
      </aside>
    );
  }

  return (
    <aside className="w-96 hidden lg:flex flex-col border-l-2 border-primary bg-background h-full overflow-hidden">
      
      {/* 1. Now Playing Section */}
      <div className="p-8 border-b-2 border-primary/20 relative">
        <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-4 text-center">Now Playing</h2>
        
        {/* Album Art */}
        <div className="w-full aspect-square rounded-2xl border-2 border-primary shadow-[8px_8px_0px_0px_#FDE24F] overflow-hidden mb-6 relative">
             <img 
               src={currentSong.coverUrl} 
               alt={currentSong.title} 
               className={`w-full h-full object-cover ${isPlaying ? 'animate-pulse' : ''}`}
             />
             {/* Vinyl effect center hole */}
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full border-2 border-white z-10"></div>
        </div>

        {/* Title Info & Quick Actions */}
        <div className="text-center mb-6">
          <h3 className="text-2xl font-black text-primary truncate">{currentSong.title}</h3>
          <p className="text-gray-500 font-bold mb-3">{currentSong.artist}</p>

          {/* New Action Buttons (Post & Archive) */}
          <div className="flex items-center justify-center space-x-3">
             <button 
               onClick={() => onOpenCreatePost && onOpenCreatePost(currentSong)}
               className="flex items-center space-x-1 bg-primary text-white px-3 py-1.5 rounded-full text-xs font-bold hover:bg-secondary hover:scale-105 transition-all shadow-sm"
               title="이 곡으로 게시물 작성"
             >
               <PlusCircle className="w-3.5 h-3.5" />
               <span>게시</span>
             </button>
             
             <div className="relative">
               <button 
                 onClick={() => setIsPlaylistDropdownOpen(!isPlaylistDropdownOpen)}
                 className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-bold border border-primary transition-all shadow-sm
                   ${isPlaylistDropdownOpen ? 'bg-accent text-primary' : 'bg-white text-primary hover:bg-gray-50'}
                 `}
                 title="보관함에 저장"
               >
                 <FolderPlus className="w-3.5 h-3.5" />
                 <span>저장</span>
               </button>

               {/* Add to Playlist Dropdown */}
               {isPlaylistDropdownOpen && (
                 <>
                   <div className="fixed inset-0 z-10" onClick={() => setIsPlaylistDropdownOpen(false)}></div>
                   <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-48 bg-white border-2 border-primary rounded-xl shadow-[4px_4px_0px_0px_#00214D] z-20 overflow-hidden animate-slide-down">
                      <div className="bg-gray-100 px-3 py-2 text-xs font-bold text-gray-500 border-b border-gray-200">
                        플레이리스트 선택
                      </div>
                      <div className="max-h-40 overflow-y-auto custom-scrollbar">
                        {MOCK_PLAYLISTS.map(pl => (
                          <button 
                            key={pl.id}
                            onClick={() => handleAddToPlaylist(pl.name)}
                            className="w-full text-left px-3 py-2 text-sm font-bold text-primary hover:bg-grayish hover:text-secondary flex items-center justify-between group"
                          >
                            <span className="truncate">{pl.name}</span>
                            <Plus className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                          </button>
                        ))}
                      </div>
                      <button 
                         className="w-full text-left px-3 py-2 text-xs font-bold text-accent hover:bg-grayish border-t border-gray-100 flex items-center"
                         onClick={() => {
                           alert('새 플레이리스트 생성 기능');
                           setIsPlaylistDropdownOpen(false);
                         }}
                      >
                        <Plus className="w-3 h-3 mr-1" /> 새 플레이리스트
                      </button>
                   </div>
                 </>
               )}
             </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden border border-primary">
            <div 
              className="bg-accent h-full rounded-full" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs font-bold text-gray-400 mt-2">
            <span>1:12</span>
            <span>{currentSong.duration}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-6">
          <button className="text-gray-400 hover:text-primary transition-colors">
            <Shuffle className="w-5 h-5" />
          </button>
          <button className="text-primary hover:text-secondary transition-colors">
            <SkipBack className="w-8 h-8 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center hover:bg-secondary hover:scale-105 transition-all shadow-[4px_4px_0px_0px_#00EBC7] active:shadow-none active:translate-x-1 active:translate-y-1"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
          </button>

          <button className="text-primary hover:text-secondary transition-colors">
            <SkipForward className="w-8 h-8 fill-current" />
          </button>
          <button className="text-gray-400 hover:text-primary transition-colors">
            <Repeat className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 2. Playlist / Queue */}
      <div className="flex-1 overflow-y-auto p-6 bg-grayish/30">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <ListPlus className="w-5 h-5" />
            재생 목록
          </h3>
          <div className="flex gap-2">
             <button className="p-1.5 bg-white border border-primary rounded-md hover:bg-accent hover:text-white transition-colors" title="보관함에 추가">
                <Box className="w-4 h-4" />
             </button>
             <button className="p-1.5 bg-secondary text-white border border-primary rounded-md hover:bg-primary transition-colors" title="추가">
                <Plus className="w-4 h-4" />
             </button>
          </div>
        </div>

        <ul className="space-y-3">
          {playlist.map((song, idx) => (
            <li 
              key={`${song.id}-${idx}`}
              className={`
                flex items-center p-2 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-primary/20
                ${currentSong.id === song.id ? 'bg-white border-primary shadow-sm' : 'hover:bg-white'}
              `}
            >
              <span className={`w-6 text-center text-xs font-bold mr-2 ${currentSong.id === song.id ? 'text-secondary' : 'text-gray-400'}`}>
                {idx + 1}
              </span>
              <img src={song.coverUrl} alt="mini" className="w-10 h-10 rounded border border-primary object-cover" />
              <div className="ml-3 flex-1 min-w-0">
                <p className={`text-sm font-bold truncate ${currentSong.id === song.id ? 'text-secondary' : 'text-primary'}`}>{song.title}</p>
                <p className="text-xs text-gray-500 truncate">{song.artist}</p>
              </div>
              <button className="p-1 text-gray-400 hover:text-primary">
                <Plus className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default RightPanel;
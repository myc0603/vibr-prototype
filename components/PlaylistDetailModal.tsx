import React, { useState, useEffect } from 'react';
import { 
  X, 
  Play, 
  Search, 
  Trash2, 
  GripVertical, 
  CheckSquare, 
  Square,
  ChevronUp,
  ChevronDown,
  Plus,
  Music
} from 'lucide-react';
import { Song, Playlist } from '../types';
import { MOCK_SONGS } from '../constants';

interface PlaylistDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  playlist: Playlist | null;
  onPlaySong: (song: Song) => void;
}

const PlaylistDetailModal: React.FC<PlaylistDetailModalProps> = ({ isOpen, onClose, playlist, onPlaySong }) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [selectedSongIds, setSelectedSongIds] = useState<Set<string>>(new Set());
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (playlist) {
      setSongs(playlist.songs);
      setSelectedSongIds(new Set());
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  }, [playlist, isOpen]);

  if (!isOpen || !playlist) return null;

  const toggleSelectSong = (id: string) => {
    const newSelected = new Set(selectedSongIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedSongIds(newSelected);
  };

  const deleteSelectedSongs = () => {
    setSongs(songs.filter(s => !selectedSongIds.has(s.id)));
    setSelectedSongIds(new Set());
  };

  const moveSong = (index: number, direction: 'up' | 'down') => {
    const newSongs = [...songs];
    if (direction === 'up' && index > 0) {
      [newSongs[index], newSongs[index - 1]] = [newSongs[index - 1], newSongs[index]];
    } else if (direction === 'down' && index < newSongs.length - 1) {
      [newSongs[index], newSongs[index + 1]] = [newSongs[index + 1], newSongs[index]];
    }
    setSongs(newSongs);
  };

  const handleAddSong = (song: Song) => {
    // Avoid duplicates
    if (!songs.find(s => s.id === song.id)) {
      setSongs([...songs, song]);
    }
    setSearchQuery('');
    // Keep search open for multiple adds or close it? Let's keep it open for convenience.
  };

  // Filter for search results
  const searchResults = searchQuery 
    ? MOCK_SONGS.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()) || s.artist.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const firstCover = songs.length > 0 ? songs[0].coverUrl : 'https://via.placeholder.com/400?text=Empty';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-[8px_8px_0px_0px_#00214D] border-2 border-primary flex flex-col max-h-[85vh] overflow-hidden">
        
        {/* Header Section */}
        <div className="relative bg-grayish border-b-2 border-primary p-6">
          <button onClick={onClose} className="absolute top-4 right-4 p-1 hover:bg-white rounded-full transition-colors z-10">
            <X className="w-6 h-6 text-primary" />
          </button>

          <div className="flex items-center space-x-6">
             {/* Cover */}
             <div className="relative w-28 h-28 flex-shrink-0">
               <div className="absolute inset-0 bg-primary translate-x-1 translate-y-1 rounded-xl"></div>
               <img src={firstCover} alt={playlist.name} className="relative w-full h-full object-cover rounded-xl border-2 border-primary z-10" />
               <div className="absolute -bottom-2 -right-2 z-20 bg-secondary text-white text-xs font-bold px-2 py-0.5 rounded-full border border-primary">
                 {songs.length}곡
               </div>
             </div>

             {/* Info */}
             <div className="flex-1 min-w-0">
               <h2 className="text-2xl font-black text-primary leading-tight mb-1">{playlist.name}</h2>
               <p className="text-sm font-bold text-gray-500 mb-3">Created by Me</p>
               
               <div className="flex items-center space-x-2">
                 <button 
                   className="flex-1 bg-primary text-white py-1.5 px-4 rounded-lg font-bold text-sm flex items-center justify-center space-x-2 hover:bg-secondary border-2 border-transparent hover:border-black transition-all shadow-sm hover:shadow-md"
                   onClick={() => songs.length > 0 && onPlaySong(songs[0])}
                 >
                   <Play className="w-4 h-4 fill-current" />
                   <span>재생</span>
                 </button>
                 <button 
                   onClick={() => setIsSearchOpen(!isSearchOpen)}
                   className={`p-1.5 rounded-lg border-2 transition-all ${isSearchOpen ? 'bg-accent border-primary text-primary' : 'bg-white border-primary/30 text-gray-500 hover:border-primary hover:text-primary'}`}
                 >
                   <Search className="w-5 h-5" />
                 </button>
               </div>
             </div>
          </div>
        </div>

        {/* Search Dropdown Area */}
        {isSearchOpen && (
          <div className="border-b-2 border-primary bg-accent/10 p-4 animate-fade-in">
            <div className="relative">
              <input 
                type="text" 
                autoFocus
                placeholder="추가할 음악 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border-2 border-primary focus:outline-none focus:ring-2 focus:ring-accent bg-white font-medium"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            
            {/* Search Results */}
            {searchQuery && (
              <div className="mt-2 bg-white border-2 border-primary rounded-xl max-h-40 overflow-y-auto custom-scrollbar">
                {searchResults.length > 0 ? (
                  searchResults.map(song => (
                    <button 
                      key={song.id} 
                      onClick={() => handleAddSong(song)}
                      className="w-full flex items-center p-2 hover:bg-grayish text-left border-b border-gray-100 last:border-0"
                    >
                      <img src={song.coverUrl} alt="" className="w-8 h-8 rounded border border-gray-200 mr-2" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm truncate">{song.title}</div>
                        <div className="text-xs text-gray-500 truncate">{song.artist}</div>
                      </div>
                      <Plus className="w-4 h-4 text-primary" />
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-center text-xs text-gray-400 font-medium">검색 결과 없음</div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Toolbar (Delete) */}
        {selectedSongIds.size > 0 && (
          <div className="flex items-center justify-between px-6 py-2 bg-secondary/10 border-b border-secondary/20">
            <span className="text-xs font-bold text-secondary">{selectedSongIds.size}개 선택됨</span>
            <button 
              onClick={deleteSelectedSongs}
              className="text-xs font-bold text-secondary flex items-center hover:underline"
            >
              <Trash2 className="w-3 h-3 mr-1" /> 삭제하기
            </button>
          </div>
        )}

        {/* Song List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white p-2">
          {songs.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-60">
              <Music className="w-12 h-12 mb-2" />
              <span className="font-bold">음악을 추가해보세요</span>
            </div>
          ) : (
            <ul className="space-y-1">
              {songs.map((song, idx) => (
                <li key={`${song.id}-${idx}`} className="group flex items-center p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                  
                  {/* Checkbox (Left) */}
                  <button 
                    onClick={() => toggleSelectSong(song.id)}
                    className="mr-3 text-gray-300 hover:text-primary transition-colors"
                  >
                    {selectedSongIds.has(song.id) ? (
                      <CheckSquare className="w-5 h-5 text-secondary" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>

                  {/* Song Info (Click to play individual) */}
                  <div className="flex items-center flex-1 min-w-0 cursor-pointer" onClick={() => onPlaySong(song)}>
                    <div className="relative w-10 h-10 mr-3 flex-shrink-0">
                       <img src={song.coverUrl} alt="cover" className="w-full h-full rounded border border-gray-200 object-cover" />
                       <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded flex items-center justify-center transition-colors">
                         <Play className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 fill-current drop-shadow-md" />
                       </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-primary truncate">{song.title}</p>
                      <p className="text-xs text-gray-500 truncate">{song.artist}</p>
                    </div>
                  </div>

                  {/* Reorder Controls (Right) */}
                  <div className="flex flex-col ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                       onClick={() => moveSong(idx, 'up')}
                       disabled={idx === 0}
                       className="p-0.5 hover:text-accent disabled:opacity-20"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button 
                       onClick={() => moveSong(idx, 'down')}
                       disabled={idx === songs.length - 1}
                       className="p-0.5 hover:text-accent disabled:opacity-20"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaylistDetailModal;
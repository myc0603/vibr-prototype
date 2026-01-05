import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Search, 
  Trash2, 
  ChevronUp, 
  ChevronDown, 
  Music,
  Image as ImageIcon,
  FolderOpen,
  Sparkles,
  Library
} from 'lucide-react';
import { Song, Playlist } from '../types';
import { MOCK_SONGS, MOCK_PLAYLISTS } from '../constants';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSong?: Song;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose, initialSong }) => {
  const [selectedSongs, setSelectedSongs] = useState<Song[]>([]);
  const [content, setContent] = useState('');
  const [customCover, setCustomCover] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Reset state on open
      if (initialSong) {
        setSelectedSongs([initialSong]);
      } else {
        setSelectedSongs([]);
      }
      setContent('');
      setCustomCover(null);
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  }, [isOpen, initialSong]);

  if (!isOpen) return null;

  // Active cover logic: Custom > First Song > Default Placeholder
  const activeCover = customCover || selectedSongs[0]?.coverUrl || 'https://via.placeholder.com/400?text=No+Music';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomCover(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSong = (song: Song) => {
    if (!selectedSongs.find(s => s.id === song.id)) {
      setSelectedSongs([...selectedSongs, song]);
    }
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const handleAddPlaylist = (playlist: Playlist) => {
    // Filter out songs that are already selected to avoid duplicates
    const newSongs = playlist.songs.filter(
      playlistSong => !selectedSongs.some(selected => selected.id === playlistSong.id)
    );
    
    if (newSongs.length > 0) {
      setSelectedSongs([...selectedSongs, ...newSongs]);
    }
    
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const handleRemoveSong = (id: string) => {
    setSelectedSongs(selectedSongs.filter(s => s.id !== id));
  };

  const moveSong = (index: number, direction: 'up' | 'down') => {
    const newSongs = [...selectedSongs];
    if (direction === 'up' && index > 0) {
      [newSongs[index], newSongs[index - 1]] = [newSongs[index - 1], newSongs[index]];
    } else if (direction === 'down' && index < newSongs.length - 1) {
      [newSongs[index], newSongs[index + 1]] = [newSongs[index + 1], newSongs[index]];
    }
    setSelectedSongs(newSongs);
  };

  const hasSearchQuery = searchQuery.trim().length > 0;

  // Filter individual songs for search
  const filteredSongs = MOCK_SONGS.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-[8px_8px_0px_0px_#00214D] border-2 border-primary flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-primary bg-white z-10">
          <h2 className="text-xl font-black text-primary">새 게시물 만들기</h2>
          <button onClick={onClose} className="p-1 hover:bg-grayish rounded-full transition-colors">
            <X className="w-6 h-6 text-primary" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          
          {/* Top Section: Image & List */}
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            
            {/* Left: Cover Image */}
            <div className="w-full md:w-1/3 flex-shrink-0">
              <div 
                className="group relative w-full aspect-square rounded-xl border-2 border-primary overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all bg-gray-100"
                onClick={() => fileInputRef.current?.click()}
              >
                <img src={activeCover} alt="Cover" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
                  <ImageIcon className="w-8 h-8 mb-2" />
                  <span className="text-xs font-bold">이미지 변경</span>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleFileChange}
                />
              </div>
            </div>

            {/* Right: Music List */}
            <div className="flex-1 min-w-0 flex flex-col">
              <label className="text-sm font-bold text-gray-500 mb-2 block">선택된 음악 <span className="text-secondary">*</span> ({selectedSongs.length})</label>
              <div className="flex-1 border-2 border-primary/20 rounded-xl overflow-y-auto max-h-[150px] p-2 bg-grayish/30 custom-scrollbar space-y-2 min-h-[150px]">
                {selectedSongs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400">
                    <Music className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-sm">검색 또는 내 보관함에서 추가해주세요</span>
                  </div>
                ) : (
                  selectedSongs.map((song, idx) => (
                    <div key={song.id} className="flex items-center bg-white p-2 rounded-lg border border-primary/10 shadow-sm">
                      <img src={song.coverUrl} alt="art" className="w-10 h-10 rounded border border-gray-200 object-cover flex-shrink-0" />
                      <div className="ml-3 flex-1 min-w-0">
                        <p className="text-sm font-bold truncate text-primary">{song.title}</p>
                        <p className="text-xs text-gray-500 truncate">{song.artist}</p>
                      </div>
                      
                      {/* Controls */}
                      <div className="flex items-center ml-2 space-x-1">
                        <div className="flex flex-col">
                          <button 
                            onClick={() => moveSong(idx, 'up')}
                            disabled={idx === 0}
                            className="p-0.5 hover:text-accent disabled:opacity-30 disabled:hover:text-current"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => moveSong(idx, 'down')}
                            disabled={idx === selectedSongs.length - 1}
                            className="p-0.5 hover:text-accent disabled:opacity-30 disabled:hover:text-current"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                        <button 
                          onClick={() => handleRemoveSong(song.id)}
                          className="p-1.5 text-gray-400 hover:text-secondary rounded-full hover:bg-secondary/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mb-6">
            <label className="text-sm font-bold text-gray-500 mb-2 block">음악 검색</label>
            <div className="relative z-20">
              <input 
                type="text" 
                placeholder="어떤 음악을 공유하고 싶나요?" 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all font-medium"
              />
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>

            {/* Search Results / Recommendations Dropdown */}
            {isSearchOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsSearchOpen(false)}></div>
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-primary rounded-xl shadow-lg max-h-60 overflow-y-auto custom-scrollbar z-20 py-2">
                  
                  {/* Playlist Recommendations (No Search Query) */}
                  {!hasSearchQuery && (
                    <>
                      <div className="px-4 py-2 flex items-center text-xs font-bold text-secondary uppercase tracking-wider bg-gray-50 border-b border-gray-100 mb-1">
                        <Sparkles className="w-3 h-3 mr-1" />
                        추천 (내 플레이리스트)
                      </div>
                      
                      {MOCK_PLAYLISTS.length > 0 ? (
                        MOCK_PLAYLISTS.map(playlist => (
                          <button 
                            key={playlist.id}
                            onClick={() => handleAddPlaylist(playlist)}
                            className="w-full flex items-center px-4 py-3 hover:bg-grayish transition-colors text-left group"
                          >
                            {/* Playlist Cover Stack Effect */}
                            <div className="relative mr-4">
                              <div className="absolute top-1 right-[-4px] w-10 h-10 bg-gray-200 border border-gray-300 rounded-lg transform rotate-6"></div>
                              <div className="absolute top-0.5 right-[-2px] w-10 h-10 bg-gray-100 border border-gray-300 rounded-lg transform rotate-3"></div>
                              <img 
                                src={playlist.songs[0]?.coverUrl} 
                                alt="playlist" 
                                className="relative w-10 h-10 rounded-lg border border-gray-300 object-cover z-10" 
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                               <p className="font-bold text-sm text-primary truncate group-hover:text-secondary transition-colors">
                                 {playlist.name}
                               </p>
                               <div className="flex items-center text-xs text-gray-500 mt-0.5">
                                 <Library className="w-3 h-3 mr-1" />
                                 <span>{playlist.songs.length}곡</span>
                               </div>
                             </div>
                             <div className="text-xs font-bold text-primary/30 px-2 py-1 border border-primary/20 rounded group-hover:bg-white">
                               선택
                             </div>
                          </button>
                        ))
                      ) : (
                         <div className="p-4 text-center text-gray-400 text-sm">보관함이 비어있습니다.</div>
                      )}
                    </>
                  )}

                  {/* Individual Song Search Results (Has Search Query) */}
                  {hasSearchQuery && (
                    <>
                      <div className="px-4 py-2 flex items-center text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50 border-b border-gray-100 mb-1">
                        <Music className="w-3 h-3 mr-1" />
                        검색 결과
                      </div>
                      {filteredSongs.length > 0 ? (
                        filteredSongs.map(song => (
                          <button 
                            key={song.id}
                            onClick={() => handleAddSong(song)}
                            className="w-full flex items-center px-4 py-2 hover:bg-grayish transition-colors text-left"
                          >
                             <img src={song.coverUrl} alt="art" className="w-10 h-10 rounded object-cover mr-3 border border-gray-200" />
                             <div>
                               <p className="font-bold text-sm text-primary">{song.title}</p>
                               <p className="text-xs text-gray-500">{song.artist}</p>
                             </div>
                          </button>
                        ))
                      ) : (
                        <div className="p-4 text-center text-gray-400 text-sm">검색 결과가 없습니다.</div>
                      )}
                    </>
                  )}

                </div>
              </>
            )}
          </div>

          {/* Content Textarea */}
          <div className="mb-2">
             <label className="text-sm font-bold text-gray-500 mb-2 block">내용</label>
             <textarea 
               value={content}
               onChange={(e) => setContent(e.target.value)}
               placeholder="이 음악에 대한 이야기를 들려주세요..." 
               className="w-full h-32 p-4 rounded-xl border-2 border-primary focus:outline-none focus:ring-2 focus:ring-accent resize-none font-medium custom-scrollbar placeholder:text-gray-300"
             />
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 border-t-2 border-primary bg-white flex items-center justify-between">
          <button className="flex items-center text-gray-500 font-bold hover:text-primary transition-colors">
            <FolderOpen className="w-5 h-5 mr-2" />
            임시 보관함
          </button>
          
          <div className="flex gap-3">
             <button className="px-6 py-2.5 rounded-full font-bold border-2 border-gray-300 text-gray-500 hover:border-primary hover:text-primary transition-colors">
               임시 저장
             </button>
             <button 
               className="px-8 py-2.5 rounded-full font-bold bg-primary text-white border-2 border-primary hover:bg-secondary hover:border-secondary hover:shadow-[4px_4px_0px_0px_#00EBC7] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
               disabled={selectedSongs.length === 0}
               onClick={onClose}
             >
               등록
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CreatePostModal;
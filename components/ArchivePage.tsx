import React, { useState } from 'react';
import { PlusCircle, Library, Play, Heart, ChevronRight } from 'lucide-react';
import { MOCK_PLAYLISTS, MOCK_LIKED_PLAYLIST } from '../constants';
import { Playlist, Song } from '../types';
import PlaylistDetailModal from './PlaylistDetailModal';

interface ArchivePageProps {
  onPlaySong: (song: Song) => void;
}

const ArchivePage: React.FC<ArchivePageProps> = ({ onPlaySong }) => {
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handlePlaylistClick = (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
    setIsDetailOpen(true);
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-primary italic uppercase tracking-tighter">My Archive</h1>
            <p className="text-gray-500 font-medium mt-1">나만의 플레이리스트를 관리하세요</p>
          </div>
          
          <button className="mt-4 md:mt-0 flex items-center bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-secondary hover:shadow-[4px_4px_0px_0px_#00EBC7] transition-all border-2 border-transparent hover:border-black">
            <PlusCircle className="w-5 h-5 mr-2" />
            <span>즉시 추가하기</span>
          </button>
        </div>

        {/* Playlists List */}
        <div className="flex flex-col space-y-4">
          
          {/* Liked Songs Item (Special) */}
          <div 
            onClick={() => handlePlaylistClick(MOCK_LIKED_PLAYLIST)}
            className="group flex items-center bg-white border-2 border-secondary rounded-xl p-4 cursor-pointer hover:shadow-[6px_6px_0px_0px_#FF5470] hover:-translate-y-1 transition-all duration-200"
          >
            {/* Icon/Cover Area */}
            <div className="relative w-16 h-16 mr-6 flex-shrink-0">
               <div className="absolute inset-0 bg-secondary/10 rounded-lg transform rotate-6 border border-secondary/20 transition-transform group-hover:rotate-12"></div>
               <div className="absolute inset-0 bg-white rounded-lg border-2 border-secondary flex items-center justify-center z-10">
                  <Heart className="w-8 h-8 text-secondary fill-secondary" />
               </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
               <h3 className="text-xl font-black text-secondary truncate">
                 {MOCK_LIKED_PLAYLIST.name}
               </h3>
               <p className="text-sm font-bold text-gray-400 mt-1 flex items-center">
                 <Heart className="w-4 h-4 mr-1 fill-current" />
                 {MOCK_LIKED_PLAYLIST.songs.length}곡 좋아요
               </p>
            </div>

            {/* Action */}
            <div className="px-4 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-200">
               <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center shadow-md">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
               </div>
            </div>
          </div>

          {/* User Playlists Items */}
          {MOCK_PLAYLISTS.map((playlist) => {
            const firstSong = playlist.songs[0];
            const coverUrl = firstSong ? firstSong.coverUrl : 'https://via.placeholder.com/400?text=Empty';

            return (
              <div 
                key={playlist.id}
                onClick={() => handlePlaylistClick(playlist)}
                className="group flex items-center bg-white border-2 border-primary rounded-xl p-4 cursor-pointer hover:bg-gray-50 hover:shadow-[6px_6px_0px_0px_#00EBC7] hover:-translate-y-1 transition-all duration-200"
              >
                {/* Cover Stack Area */}
                <div className="relative w-16 h-16 mr-6 flex-shrink-0">
                   <div className="absolute top-0 right-0 w-full h-full bg-primary/20 rounded-lg transform rotate-6 border border-primary/20 transition-transform group-hover:rotate-12"></div>
                   <div className="absolute top-0 right-0 w-full h-full bg-white rounded-lg border border-primary/20 transform rotate-3"></div>
                   <img 
                     src={coverUrl} 
                     alt={playlist.name} 
                     className="relative w-full h-full object-cover rounded-lg border-2 border-primary z-10" 
                   />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                   <h3 className="text-xl font-black text-primary truncate group-hover:text-secondary transition-colors">
                     {playlist.name}
                   </h3>
                   <p className="text-sm font-bold text-gray-400 mt-1 flex items-center">
                     <Library className="w-4 h-4 mr-1" />
                     {playlist.songs.length}곡 저장됨
                   </p>
                </div>

                {/* Arrow / Action */}
                <div className="px-2 text-gray-300 group-hover:text-primary transition-colors">
                   <ChevronRight className="w-8 h-8" />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Playlist Detail Modal */}
      <PlaylistDetailModal 
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        playlist={selectedPlaylist}
        onPlaySong={onPlaySong}
      />
    </div>
  );
};

export default ArchivePage;
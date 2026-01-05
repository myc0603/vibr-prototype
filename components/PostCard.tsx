
import React from 'react';
import { Post } from '../types';
import { Heart, MessageCircle, Share2, PlayCircle, MoreHorizontal } from 'lucide-react';

interface PostCardProps {
  post: Post;
  onPlay: (song: Post['song']) => void;
  isPlaying: boolean;
  onUserClick: (userId: string) => void;
  onOpenDetail: (post: Post) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onPlay, isPlaying, onUserClick, onOpenDetail }) => {
  return (
    <article 
      onClick={() => onOpenDetail(post)}
      className="bg-white border-2 border-primary rounded-2xl p-6 mb-8 shadow-[6px_6px_0px_0px_#00214D] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#00EBC7] transition-all duration-300 cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={(e) => {
            e.stopPropagation();
            onUserClick(post.user.id);
          }}
        >
          <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden bg-gray-100 group-hover:ring-2 ring-accent transition-all">
            <img src={post.user.avatarUrl} alt={post.user.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-none group-hover:text-secondary transition-colors">{post.user.name}</h3>
            <span className="text-xs text-gray-500 font-medium">{post.createdAt}</span>
          </div>
        </div>
        <button 
          onClick={(e) => e.stopPropagation()}
          className="text-gray-400 hover:text-primary"
        >
          <MoreHorizontal className="w-6 h-6" />
        </button>
      </div>

      {/* Album Cover & Play Trigger */}
      <div className="relative group w-full aspect-square md:aspect-video rounded-xl overflow-hidden border-2 border-primary mb-4 bg-gray-100">
        <img src={post.song.coverUrl} alt={post.song.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onPlay(post.song);
              }}
              className="transform scale-90 group-hover:scale-110 transition-transform duration-200"
            >
              <PlayCircle 
                className={`w-20 h-20 text-white fill-current drop-shadow-lg ${isPlaying ? 'text-accent' : 'text-white'}`} 
              />
              <span className="sr-only">Play</span>
            </button>
        </div>

        {/* Floating Song Info Tag */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg border-2 border-primary shadow-[4px_4px_0px_0px_#FDE24F]">
          <p className="font-black text-primary">{post.song.title}</p>
          <p className="text-xs font-bold text-gray-600">{post.song.artist}</p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center space-x-6 mb-4">
        <button 
          onClick={(e) => e.stopPropagation()}
          className="flex items-center space-x-1 group"
        >
          <Heart className="w-7 h-7 text-primary group-hover:text-secondary group-hover:fill-secondary transition-colors" />
          <span className="font-bold text-sm group-hover:text-secondary">{post.likes}</span>
        </button>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail(post);
          }}
          className="flex items-center space-x-1 group"
        >
          <MessageCircle className="w-7 h-7 text-primary group-hover:text-accent transition-colors" />
          <span className="font-bold text-sm group-hover:text-accent">{post.comments}</span>
        </button>
        <button 
          onClick={(e) => e.stopPropagation()}
          className="flex items-center space-x-1 group ml-auto"
        >
          <Share2 className="w-7 h-7 text-primary group-hover:text-highlight transition-colors" />
        </button>
      </div>

      {/* Content */}
      <div className="text-primary">
        <p className="text-base font-medium leading-relaxed line-clamp-3">
          {post.content}
        </p>
        <button className="text-gray-400 text-sm font-bold mt-2 hover:text-primary">더보기...</button>
      </div>
    </article>
  );
};

export default PostCard;

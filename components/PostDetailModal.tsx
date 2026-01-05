
import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreHorizontal, 
  PlayCircle,
  Bookmark,
  Send
} from 'lucide-react';
import { Post, Comment } from '../types';

interface PostDetailModalProps {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
  onPlay: (song: Post['song']) => void;
  isPlaying: boolean;
}

const PostDetailModal: React.FC<PostDetailModalProps> = ({ post, isOpen, onClose, onPlay, isPlaying }) => {
  const [commentText, setCommentText] = useState('');

  if (!isOpen || !post) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <button 
        onClick={onClose} 
        className="absolute top-4 right-6 text-white hover:scale-110 transition-transform z-[70]"
      >
        <X className="w-8 h-8" />
      </button>

      <div className="bg-white w-full max-w-5xl h-full max-h-[85vh] rounded-2xl border-2 border-primary shadow-2xl flex flex-col md:flex-row overflow-hidden animate-scale-up">
        
        {/* Left Section: Album Cover (Large) */}
        <div className="flex-1 bg-grayish flex items-center justify-center relative group overflow-hidden">
          <img 
            src={post.song.coverUrl} 
            alt={post.song.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <button 
              onClick={() => onPlay(post.song)}
              className="transform scale-100 hover:scale-110 transition-all"
            >
              <PlayCircle 
                className={`w-24 h-24 text-white fill-current drop-shadow-xl ${isPlaying ? 'text-accent' : 'text-white'}`} 
              />
            </button>
          </div>
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-5 py-3 rounded-xl border-2 border-primary shadow-[6px_6px_0px_0px_#FDE24F]">
            <p className="font-black text-xl text-primary">{post.song.title}</p>
            <p className="font-bold text-gray-600">{post.song.artist}</p>
          </div>
        </div>

        {/* Right Section: Interactions */}
        <div className="w-full md:w-[420px] flex flex-col bg-white border-l-2 border-primary">
          
          {/* 1. Header: Author Info */}
          <div className="p-4 border-b-2 border-primary/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={post.user.avatarUrl} 
                alt={post.user.name} 
                className="w-9 h-9 rounded-full border border-primary object-cover"
              />
              <span className="font-bold text-primary">{post.user.name}</span>
              <span className="text-xs text-secondary font-black">• 팔로우</span>
            </div>
            <MoreHorizontal className="w-5 h-5 text-gray-400 cursor-pointer hover:text-primary" />
          </div>

          {/* 2. Content & Comments List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
            {/* Post Content */}
            <div className="flex space-x-3">
               <img 
                 src={post.user.avatarUrl} 
                 alt={post.user.name} 
                 className="w-9 h-9 rounded-full border border-primary/20 object-cover flex-shrink-0"
               />
               <div className="text-sm">
                 <p className="font-bold text-primary mb-1">{post.user.name}</p>
                 <p className="text-primary/80 leading-relaxed font-medium">
                   {post.content}
                 </p>
                 <span className="text-[10px] text-gray-400 font-bold block mt-2">{post.createdAt}</span>
               </div>
            </div>

            {/* Divider */}
            <div className="h-[1px] bg-gray-100" />

            {/* Comments */}
            <div className="space-y-6">
              {post.commentsList && post.commentsList.length > 0 ? (
                post.commentsList.map((comment) => (
                  <div key={comment.id} className="flex space-x-3 group">
                    <img 
                      src={comment.user.avatarUrl} 
                      alt={comment.user.name} 
                      className="w-9 h-9 rounded-full border border-primary/10 object-cover flex-shrink-0"
                    />
                    <div className="flex-1 text-sm">
                      <p className="font-bold text-primary mb-1 inline-block mr-2">{comment.user.name}</p>
                      <p className="text-primary/70 inline font-medium">{comment.text}</p>
                      <div className="flex items-center space-x-3 mt-2">
                        <span className="text-[10px] text-gray-400 font-bold">{comment.createdAt}</span>
                      </div>
                    </div>
                    <Heart className="w-3.5 h-3.5 text-gray-300 group-hover:text-secondary cursor-pointer" />
                  </div>
                ))
              ) : (
                <div className="py-10 text-center">
                  <p className="text-sm text-gray-400 font-bold">아직 댓글이 없습니다.</p>
                  <p className="text-xs text-gray-300">첫 번째 댓글을 남겨보세요!</p>
                </div>
              )}
            </div>
          </div>

          {/* 3. Actions & Stats */}
          <div className="p-4 border-t-2 border-primary/10 bg-gray-50/30">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <Heart className="w-7 h-7 text-primary hover:text-secondary hover:fill-secondary cursor-pointer transition-colors" />
                <MessageCircle className="w-7 h-7 text-primary hover:text-accent cursor-pointer transition-colors" />
                <Share2 className="w-7 h-7 text-primary hover:text-highlight cursor-pointer transition-colors" />
              </div>
              <Bookmark className="w-7 h-7 text-primary hover:text-accent cursor-pointer transition-colors" />
            </div>
            <p className="font-black text-sm text-primary mb-1">좋아요 {post.likes}개</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{post.createdAt}</p>
          </div>

          {/* 4. Input Field */}
          <div className="p-4 border-t-2 border-primary flex items-center space-x-3 bg-white">
            <input 
              type="text" 
              placeholder="댓글 달기..." 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 py-1 text-sm font-medium focus:outline-none bg-white"
            />
            <button 
              disabled={!commentText.trim()}
              className="text-secondary font-black text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 transition-transform"
            >
              게시
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetailModal;

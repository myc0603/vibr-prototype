
import React from 'react';
import { User, Post } from '../types';
import { Heart, MessageCircle, MoreHorizontal } from 'lucide-react';

interface ProfilePageProps {
  user: User;
  posts: Post[];
  onPlay: (song: Post['song']) => void;
  onOpenDetail: (post: Post) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, posts, onPlay, onOpenDetail }) => {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-10 mb-12">
          
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary p-1 bg-white shadow-[8px_8px_0px_0px_#00214D]">
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-center mb-4 space-y-2 md:space-y-0">
              <h2 className="text-3xl font-black text-primary mr-6">{user.name}</h2>
              
              {/* Action Button */}
              {user.isCurrentUser ? (
                 <button className="px-6 py-2 bg-white border-2 border-primary text-primary font-bold rounded-full hover:bg-highlight hover:shadow-[4px_4px_0px_0px_#00214D] transition-all">
                   Recap
                 </button>
              ) : (
                 <button className="px-8 py-2 bg-primary text-white border-2 border-primary font-bold rounded-full hover:bg-secondary hover:border-secondary hover:shadow-[4px_4px_0px_0px_#00EBC7] transition-all">
                   팔로우
                 </button>
              )}
            </div>

            <div className="flex items-center justify-center md:justify-start space-x-6 mb-4 text-primary">
              <div className="flex flex-col items-center md:items-start">
                 <span className="font-bold text-xl">{user.followers}</span>
                 <span className="text-sm font-medium text-gray-500">팔로워</span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                 <span className="font-bold text-xl">{user.following}</span>
                 <span className="text-sm font-medium text-gray-500">팔로잉</span>
              </div>
            </div>

            <p className="text-primary font-medium whitespace-pre-wrap leading-relaxed max-w-md mx-auto md:mx-0">
              {user.bio}
            </p>
          </div>
        </div>

        {/* Tab / Filter */}
        <div className="flex border-b-2 border-primary/10 mb-8">
           <button className="px-6 py-3 font-bold border-b-2 border-primary text-primary -mb-[2px]">
             게시물
           </button>
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {posts.map((post) => {
             const hasMultiple = (post.songCount || 1) > 1;
             
             return (
              <div 
                key={post.id} 
                className="group relative cursor-pointer"
                onClick={() => onOpenDetail(post)}
              >
                {/* Stack Effect Layers */}
                {hasMultiple && (
                  <>
                    <div className="absolute inset-0 bg-grayish border-2 border-primary rounded-xl z-0 transform translate-x-1 translate-y-1 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300"></div>
                    <div className="absolute inset-0 bg-primary/10 border-2 border-primary rounded-xl z-0 transform translate-x-2 translate-y-2 group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-300"></div>
                  </>
                )}

                {/* Main Image Container */}
                <div className={`
                    relative z-10 aspect-square rounded-xl overflow-hidden border-2 border-primary bg-gray-100 shadow-sm
                    group-hover:-translate-y-1 transition-transform duration-300
                    ${hasMultiple ? 'group-hover:-translate-x-1' : ''} 
                `}>
                  <img src={post.song.coverUrl} alt={post.song.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white space-y-2">
                    <div className="flex items-center space-x-2 font-bold text-lg">
                      <Heart className="w-6 h-6 fill-current" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center space-x-2 font-bold text-lg">
                      <MessageCircle className="w-6 h-6 fill-current" />
                      <span>{post.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;

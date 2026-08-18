import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PostItem, UserProfile, PostCategory } from '../types';

interface HomeScreenProps {
  user: UserProfile;
  posts: PostItem[];
  unreadCount: number;
  onOpenNewPost: (category?: PostCategory) => void;
  onOpenReplyModal: (post: PostItem) => void;
  onLikePost: (postId: string) => void;
  onOpenMap: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  posts,
  unreadCount,
  onOpenNewPost,
  onOpenReplyModal,
  onLikePost,
  onOpenMap
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const filteredPosts = posts.filter(post => {
    const matchesFilter = 
      selectedFilter === 'all' || 
      (selectedFilter === 'ask' && post.category === 'ask') ||
      (selectedFilter === 'borrow' && post.category === 'borrow') ||
      (selectedFilter === 'sell' && post.category === 'sell') ||
      (selectedFilter === 'recommend' && (post.category === 'recommend' || post.category === 'announcement'));

    const matchesSearch = 
      !searchQuery.trim() ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6 max-w-[1200px] w-full mx-auto">
      {/* Quick Actions Bento Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
        {/* Ask */}
        <button 
          onClick={() => onOpenNewPost('ask')}
          className="flex flex-col items-center justify-center p-5 bg-[#1a1c1a] rounded-2xl border border-[#404943]/50 shadow-[0_10px_24px_rgba(0,0,0,0.2)] hover:bg-[#282b28] hover:border-[#95d4b3] transition-all active:scale-95 duration-200 gap-2.5 group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-[#0c5136] flex items-center justify-center group-hover:bg-[#2d6a4f] transition-colors shadow-inner">
            <span className="material-symbols-outlined text-[#95d4b3] text-2xl fill">question_mark</span>
          </div>
          <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">Ask</span>
        </button>

        {/* Borrow */}
        <button 
          onClick={() => onOpenNewPost('borrow')}
          className="flex flex-col items-center justify-center p-5 bg-[#1a1c1a] rounded-2xl border border-[#404943]/50 shadow-[0_10px_24px_rgba(0,0,0,0.2)] hover:bg-[#282b28] hover:border-[#ffb95a] transition-all active:scale-95 duration-200 gap-2.5 group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-[#855500] flex items-center justify-center group-hover:bg-[#a36900] transition-colors shadow-inner">
            <span className="material-symbols-outlined text-[#ffb95a] text-2xl fill">handshake</span>
          </div>
          <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">Borrow</span>
        </button>

        {/* Sell */}
        <button 
          onClick={() => onOpenNewPost('sell')}
          className="flex flex-col items-center justify-center p-5 bg-[#1a1c1a] rounded-2xl border border-[#404943]/50 shadow-[0_10px_24px_rgba(0,0,0,0.2)] hover:bg-[#282b28] hover:border-[#a8e7c5] transition-all active:scale-95 duration-200 gap-2.5 group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-[#2d6a4f] flex items-center justify-center group-hover:bg-[#3d8b68] transition-colors shadow-inner">
            <span className="material-symbols-outlined text-[#a8e7c5] text-2xl fill">sell</span>
          </div>
          <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">Sell</span>
        </button>

        {/* Recommend */}
        <button 
          onClick={() => onOpenNewPost('recommend')}
          className="flex flex-col items-center justify-center p-5 bg-[#1a1c1a] rounded-2xl border border-[#404943]/50 shadow-[0_10px_24px_rgba(0,0,0,0.2)] hover:bg-[#282b28] hover:border-[#94d4b1] transition-all active:scale-95 duration-200 gap-2.5 group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-[#0c5136] flex items-center justify-center group-hover:bg-[#2d6a4f] transition-colors shadow-inner">
            <span className="material-symbols-outlined text-[#94d4b1] text-2xl fill">thumb_up</span>
          </div>
          <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">Recommend</span>
        </button>
      </section>

      {/* Neighborhood Feed Header & Search Filter */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <h2 className="font-headline text-xl sm:text-2xl font-bold text-[#e2e3df]">
              Neighborhood Feed
            </h2>
            <span className="text-xs font-semibold text-[#8a938c] bg-[#1a1c1a] px-2.5 py-1 rounded-full border border-[#404943]">
              {filteredPosts.length} posts
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar w-full sm:w-auto pb-1">
            {[
              { id: 'all', label: 'All' },
              { id: 'ask', label: 'Ask' },
              { id: 'borrow', label: 'Borrow' },
              { id: 'sell', label: 'Sell' },
              { id: 'recommend', label: 'Recommendations' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  selectedFilter === f.id
                    ? 'bg-[#0c5136] text-[#95d4b3] border border-[#95d4b3]/50'
                    : 'bg-[#1a1c1a] text-[#bfc9c1] hover:bg-[#282b28] border border-[#404943]/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Feed Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8a938c]">
            <span className="material-symbols-outlined text-[18px]">search</span>
          </div>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ladder, tennis partner, electrician..."
            className="w-full bg-[#1a1c1a] border border-[#404943]/60 rounded-xl py-2.5 pl-10 pr-4 text-xs sm:text-sm text-[#e2e3df] placeholder-[#8a938c] focus:outline-none focus:border-[#95d4b3]"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8a938c] hover:text-white"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>

        {/* Feed Cards List */}
        <div className="flex flex-col gap-4">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 bg-[#1a1c1a]/50 rounded-2xl border border-dashed border-[#404943] text-[#8a938c]">
              <span className="material-symbols-outlined text-4xl mb-2 text-[#404943]">forum</span>
              <p className="text-sm">No posts matching your criteria.</p>
              <button 
                onClick={() => { setSelectedFilter('all'); setSearchQuery(''); }}
                className="mt-3 text-xs text-[#95d4b3] font-semibold underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <article 
                key={post.id}
                className="bg-[#1a1c1a] rounded-2xl border border-[#404943]/60 p-5 shadow-[0_8px_20px_rgba(0,0,0,0.2)] flex flex-col gap-3 transition-all hover:border-[#404943]"
              >
                {/* Post Top Row */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#282b28] flex items-center justify-center font-bold text-sm text-[#95d4b3] border border-[#404943]/40">
                      {post.authorInitial}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">
                        {post.author}
                      </span>
                      <span className="text-xs text-[#8a938c]">
                        {post.timestamp} • {post.location}
                      </span>
                    </div>
                  </div>

                  {/* Category Chip */}
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border ${
                    post.category === 'borrow' 
                      ? 'bg-[#0c5136] text-[#95d4b3] border-[#0c5136]' 
                      : post.category === 'sell'
                      ? 'bg-[#2d6a4f] text-[#a8e7c5] border-[#2d6a4f]'
                      : 'bg-[#111412] text-[#bfc9c1] border-[#404943]'
                  }`}>
                    {post.category === 'recommend' ? 'Recommendation' : post.category}
                  </span>
                </div>

                {/* Content */}
                <p className="text-sm sm:text-base text-[#e2e3df] leading-relaxed">
                  {post.content}
                </p>

                {/* Attached Image if any */}
                {post.image && (
                  <div className="rounded-xl overflow-hidden border border-[#404943] max-h-72">
                    <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Action Row */}
                <div className="flex items-center justify-between gap-3 mt-1 pt-3 border-t border-[#404943]/40">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => onOpenReplyModal(post)}
                      className="font-semibold text-xs sm:text-sm text-[#95d4b3] flex items-center gap-1.5 hover:bg-[#282b28] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">reply</span>
                      <span>Reply</span>
                    </button>

                    <button 
                      onClick={() => onLikePost(post.id)}
                      className={`flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        post.isLiked ? 'text-[#ffb95a] bg-[#855500]/20' : 'text-[#8a938c] hover:text-[#e2e3df] hover:bg-[#282b28]'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-[16px] ${post.isLiked ? 'fill' : ''}`}>
                        favorite
                      </span>
                      <span>{post.likes || 0}</span>
                    </button>
                  </div>

                  {post.replies.length > 0 && (
                    <button 
                      onClick={() => onOpenReplyModal(post)}
                      className="text-xs text-[#8a938c] hover:text-[#95d4b3] transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>{post.replies.length} {post.replies.length === 1 ? 'reply' : 'replies'}</span>
                      <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                    </button>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

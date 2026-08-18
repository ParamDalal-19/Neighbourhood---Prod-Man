import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PostItem, ReplyItem } from '../types';

interface ReplyModalProps {
  post: PostItem | null;
  currentUser: { name: string; avatarUrl: string; neighborhood: string };
  onClose: () => void;
  onAddReply: (postId: string, replyContent: string) => void;
}

export const ReplyModal: React.FC<ReplyModalProps> = ({
  post,
  currentUser,
  onClose,
  onAddReply
}) => {
  const [comment, setComment] = useState('');

  if (!post) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onAddReply(post.id, comment.trim());
    setComment('');
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'borrow':
        return 'bg-[#0c5136] text-[#95d4b3] border-[#0c5136]';
      case 'recommend':
        return 'bg-[#1a1c1a] text-[#bfc9c1] border-[#404943]';
      case 'sell':
        return 'bg-[#2d6a4f] text-[#a8e7c5] border-[#2d6a4f]';
      default:
        return 'bg-[#1a1c1a] text-[#bfc9c1] border-[#404943]';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#111412] text-[#e2e3df] w-full max-w-xl max-h-screen sm:max-h-[90vh] rounded-none sm:rounded-3xl border border-[#404943]/40 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <header className="flex justify-between items-center px-5 py-4 border-b border-[#404943]/40 bg-[#1a1c1a]/80 sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <button 
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-[#282b28] text-[#bfc9c1] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[22px]">arrow_back</span>
              </button>
              <h2 className="font-headline font-bold text-lg text-[#e2e3df]">Neighbor Discussion</h2>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase border ${getCategoryBadgeClass(post.category)}`}>
              {post.category}
            </span>
          </header>

          {/* Scrollable Content */}
          <div className="flex-grow overflow-y-auto p-5 flex flex-col gap-5">
            {/* Original Post */}
            <div className="bg-[#1a1c1a] rounded-2xl border border-[#404943]/60 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#282b28] text-[#95d4b3] flex items-center justify-center font-bold font-headline text-base">
                  {post.authorInitial}
                </div>
                <div>
                  <h3 className="font-semibold text-base text-[#e2e3df]">{post.author}</h3>
                  <p className="text-xs text-[#8a938c]">{post.timestamp} • {post.location}</p>
                </div>
              </div>

              <p className="text-base text-[#e2e3df] leading-relaxed mb-3">
                {post.content}
              </p>

              {post.image && (
                <div className="rounded-xl overflow-hidden mb-3 border border-[#404943]">
                  <img src={post.image} alt="Attachment" className="w-full max-h-64 object-cover" />
                </div>
              )}
            </div>

            {/* Replies List */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-semibold text-[#8a938c] uppercase tracking-wider">
                Replies ({post.replies.length})
              </h4>

              {post.replies.length === 0 ? (
                <div className="text-center py-8 text-[#8a938c] text-sm bg-[#1a1c1a]/30 rounded-xl border border-dashed border-[#404943]/40">
                  No replies yet. Be the first neighbor to respond!
                </div>
              ) : (
                post.replies.map((reply: ReplyItem) => (
                  <div key={reply.id} className="bg-[#1a1c1a]/60 rounded-xl border border-[#404943]/40 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#0c5136] text-[#95d4b3] flex items-center justify-center font-semibold text-xs">
                          {reply.authorInitial}
                        </div>
                        <div>
                          <span className="font-semibold text-sm text-[#e2e3df]">{reply.author}</span>
                          <span className="text-[11px] text-[#8a938c] ml-2">{reply.location}</span>
                        </div>
                      </div>
                      <span className="text-[11px] text-[#8a938c]">{reply.timestamp}</span>
                    </div>
                    <p className="text-sm text-[#bfc9c1] pl-10 leading-relaxed">
                      {reply.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Reply Input Box */}
          <form onSubmit={handleSubmit} className="p-4 bg-[#1a1c1a] border-t border-[#404943]/40 flex gap-2">
            <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-[#95d4b3]">
              <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-full h-full object-cover" />
            </div>
            <input 
              type="text" 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={`Reply to ${post.author}...`}
              className="flex-grow bg-[#0c0f0d] border border-[#404943] rounded-full px-4 py-2 text-sm text-[#e2e3df] placeholder-[#8a938c] focus:outline-none focus:border-[#95d4b3]"
            />
            <button 
              type="submit" 
              disabled={!comment.trim()}
              className={`px-5 py-2 rounded-full font-semibold text-xs sm:text-sm transition-all cursor-pointer ${
                comment.trim() 
                  ? 'bg-[#95d4b3] text-[#003824] hover:bg-[#b1f0ce]' 
                  : 'bg-[#282b28] text-[#8a938c] cursor-not-allowed'
              }`}
            >
              Send
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

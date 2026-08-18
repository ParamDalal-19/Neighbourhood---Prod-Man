import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSET_IMAGES } from '../data/initialData';
import { PostCategory } from '../types';

interface CategoryPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (category: PostCategory) => void;
}

export const CategoryPickerModal: React.FC<CategoryPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectCategory
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#111412] text-[#e2e3df] w-full max-w-2xl min-h-screen md:min-h-0 rounded-none md:rounded-3xl border border-[#404943]/40 shadow-2xl flex flex-col overflow-hidden relative"
        >
          {/* Header */}
          <header className="flex justify-between items-center px-6 py-4 border-b border-[#404943]/30 sticky top-0 bg-[#111412]/95 backdrop-blur-md z-10">
            <button 
              onClick={onClose}
              aria-label="Close"
              className="p-2 -ml-2 rounded-full hover:bg-[#1a1c1a] text-[#bfc9c1] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
            <div className="font-headline font-bold text-lg text-[#95d4b3]">Create Post</div>
            <div className="w-8" />
          </header>

          {/* Body */}
          <div className="p-6 md:p-8 flex flex-col items-center flex-grow">
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-[#95d4b3] text-center mb-3 tracking-tight">
              What do you need?
            </h1>
            <p className="text-base text-[#bfc9c1] text-center max-w-md mb-8 leading-relaxed">
              Select a category below to get started with your neighborhood post.
            </p>

            {/* 4 Category Cards */}
            <div className="grid grid-cols-2 gap-4 w-full mb-8">
              {/* Ask for Help */}
              <button 
                onClick={() => onSelectCategory('ask')}
                className="bg-[#1a1c1a] border border-[#404943]/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-[#95d4b3] hover:bg-[#282b28] transition-all shadow-[0_8px_20px_rgba(0,0,0,0.2)] active:scale-95 cursor-pointer group"
              >
                <div className="w-14 h-14 bg-[#0c5136] text-[#95d4b3] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl fill">volunteer_activism</span>
                </div>
                <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">Ask for Help</span>
              </button>

              {/* Borrow Something */}
              <button 
                onClick={() => onSelectCategory('borrow')}
                className="bg-[#1a1c1a] border border-[#404943]/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-[#ffb95a] hover:bg-[#282b28] transition-all shadow-[0_8px_20px_rgba(0,0,0,0.2)] active:scale-95 cursor-pointer group"
              >
                <div className="w-14 h-14 bg-[#855500] text-[#ffb95a] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl fill">handshake</span>
                </div>
                <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">Borrow Something</span>
              </button>

              {/* Buy / Sell */}
              <button 
                onClick={() => onSelectCategory('sell')}
                className="bg-[#1a1c1a] border border-[#404943]/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-[#95d4b3] hover:bg-[#282b28] transition-all shadow-[0_8px_20px_rgba(0,0,0,0.2)] active:scale-95 cursor-pointer group"
              >
                <div className="w-14 h-14 bg-[#2d6a4f] text-[#a8e7c5] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl fill">storefront</span>
                </div>
                <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">Buy / Sell</span>
              </button>

              {/* Recommendation */}
              <button 
                onClick={() => onSelectCategory('recommend')}
                className="bg-[#1a1c1a] border border-[#404943]/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-[#94d4b1] hover:bg-[#282b28] transition-all shadow-[0_8px_20px_rgba(0,0,0,0.2)] active:scale-95 cursor-pointer group"
              >
                <div className="w-14 h-14 bg-[#0c5136] text-[#94d4b1] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl fill">thumb_up</span>
                </div>
                <span className="font-semibold text-sm sm:text-base text-[#e2e3df]">Recommendation</span>
              </button>
            </div>

            {/* Bottom Artwork Card */}
            <div className="relative w-full h-44 rounded-2xl overflow-hidden shadow-lg border border-[#404943]/40 mt-auto">
              <img 
                src={ASSET_IMAGES.createPostBanner} 
                alt="Connecting your neighborhood illustration" 
                className="w-full h-full object-cover filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111412]/90 via-[#111412]/30 to-transparent flex items-end p-5">
                <p className="font-headline font-bold text-lg text-[#e2e3df]">
                  Connecting your neighborhood.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

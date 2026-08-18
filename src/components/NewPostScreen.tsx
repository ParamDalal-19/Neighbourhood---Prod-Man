import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { PostCategory } from '../types';

interface NewPostScreenProps {
  initialCategory?: PostCategory;
  userNeighborhood: string;
  onBack: () => void;
  onSubmit: (postData: { category: PostCategory; content: string; image?: string; location: string }) => void;
  onChangeNeighborhood?: () => void;
}

export const NewPostScreen: React.FC<NewPostScreenProps> = ({
  initialCategory = 'borrow',
  userNeighborhood,
  onBack,
  onSubmit,
  onChangeNeighborhood
}) => {
  const [selectedCategory, setSelectedCategory] = useState<PostCategory>(initialCategory);
  const [content, setContent] = useState('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isTaggingNeighbor, setIsTaggingNeighbor] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories: { key: PostCategory; label: string; icon: string }[] = [
    { key: 'borrow', label: 'Borrow something', icon: 'handshake' },
    { key: 'announcement', label: 'Announcement', icon: 'campaign' },
    { key: 'event', label: 'Event', icon: 'event' },
    { key: 'sell', label: 'For Sale', icon: 'sell' },
    { key: 'ask', label: 'Ask for help', icon: 'volunteer_activism' },
    { key: 'recommend', label: 'Recommendation', icon: 'thumb_up' }
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAttachedImage(url);
    }
  };

  const handleInsertTag = (neighbor: string) => {
    setContent(prev => `${prev} @${neighbor} `);
    setIsTaggingNeighbor(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit({
      category: selectedCategory,
      content: content.trim(),
      image: attachedImage || undefined,
      location: `${userNeighborhood} Neighborhood`
    });
  };

  return (
    <div className="min-h-screen bg-[#111412] text-[#e2e3df] font-sans antialiased flex flex-col pb-24 md:pb-12">
      {/* Top App Bar */}
      <header className="bg-[#111412] border-b border-[#404943]/30 sticky top-0 z-50">
        <div className="flex justify-between items-center px-5 py-4 w-full max-w-[720px] mx-auto">
          <button 
            onClick={onBack}
            aria-label="Go back"
            className="text-[#bfc9c1] hover:bg-[#1a1c1a] p-2 rounded-full transition-colors active:scale-95 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h1 className="font-headline text-xl font-bold text-[#95d4b3]">New Post</h1>
          <div className="w-10" />
        </div>
      </header>

      {/* Main Canvas */}
      <main className="w-full max-w-[720px] mx-auto px-5 pt-6 flex-grow flex flex-col">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-grow">
          {/* Category Selection */}
          <section>
            <h2 className="text-xs font-semibold text-[#8a938c] mb-3 uppercase tracking-wider">
              Select Category
            </h2>
            <div className="flex gap-2.5 overflow-x-auto hide-scrollbar pb-2 -mx-5 px-5">
              {categories.map(cat => {
                const isSelected = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`flex-shrink-0 flex items-center gap-2 rounded-full px-4 py-2.5 transition-all active:scale-95 cursor-pointer text-sm font-semibold border ${
                      isSelected
                        ? 'bg-[#2d6a4f] text-[#a8e7c5] border-[#2d6a4f] shadow-[0_4px_12px_rgba(45,106,79,0.3)]'
                        : 'bg-[#1a1c1a] text-[#bfc9c1] border-[#404943] hover:bg-[#282b28]'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-[18px] ${isSelected ? 'fill' : ''}`}>
                      {cat.icon}
                    </span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Input Box */}
          <section>
            <div className="bg-[#1a1c1a] rounded-2xl border border-[#404943] shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden transition-all focus-within:border-[#95d4b3] focus-within:ring-2 focus-within:ring-[#95d4b3]/20">
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={500}
                required
                rows={5}
                placeholder={
                  selectedCategory === 'borrow' 
                    ? "Does anyone have a ladder I can borrow this weekend?" 
                    : selectedCategory === 'ask' 
                    ? "Looking for a tennis or badminton partner this weekend..."
                    : selectedCategory === 'recommend'
                    ? "Looking for recommendations for a reliable plumber or electrician..."
                    : "Share an update with your neighborhood..."
                }
                className="w-full bg-transparent border-none p-4 md:p-5 text-base sm:text-lg text-[#e2e3df] placeholder-[#8a938c] resize-none focus:ring-0 focus:outline-none"
              />

              {/* Media Preview Area */}
              <div className="px-4 md:px-5 pb-3 flex flex-wrap gap-3">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />

                {attachedImage ? (
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-[#95d4b3] group">
                    <img src={attachedImage} alt="Attachment" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => setAttachedImage(null)}
                      className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">close</span>
                    </button>
                  </div>
                ) : (
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-20 h-20 rounded-xl border-2 border-dashed border-[#404943] flex flex-col items-center justify-center text-[#bfc9c1] hover:bg-[#282b28] hover:border-[#95d4b3] transition-all active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-2xl">add_photo_alternate</span>
                    <span className="text-xs font-semibold mt-1">Add</span>
                  </button>
                )}
              </div>

              {/* Tagging Helper Popup */}
              {isTaggingNeighbor && (
                <div className="mx-4 mb-3 p-3 bg-[#0c0f0d] rounded-xl border border-[#404943] flex flex-col gap-2">
                  <span className="text-xs font-semibold text-[#8a938c]">Quick tag active neighbors:</span>
                  <div className="flex flex-wrap gap-2">
                    {['Sarah J.', 'Mike T.', 'Elena R.', 'Marcus Vance', 'Chloe Simmons'].map(n => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => handleInsertTag(n)}
                        className="text-xs bg-[#1a1c1a] text-[#95d4b3] px-2.5 py-1 rounded-full border border-[#404943] hover:bg-[#282b28]"
                      >
                        @{n}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Toolbar */}
              <div className="bg-[#0c0f0d]/80 px-4 md:px-5 py-3 border-t border-[#404943]/40 flex items-center justify-between">
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Add photo"
                    className="p-2 text-[#bfc9c1] hover:text-[#95d4b3] hover:bg-[#1a1c1a] rounded-full transition-colors active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">image</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsTaggingNeighbor(!isTaggingNeighbor)}
                    aria-label="Tag neighbor"
                    className={`p-2 rounded-full transition-colors active:scale-95 cursor-pointer ${
                      isTaggingNeighbor ? 'text-[#95d4b3] bg-[#0c5136]' : 'text-[#bfc9c1] hover:text-[#95d4b3] hover:bg-[#1a1c1a]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">alternate_email</span>
                  </button>
                </div>
                <span className="text-xs font-semibold text-[#8a938c]">
                  {content.length} / 500
                </span>
              </div>
            </div>
          </section>

          {/* Location Selector */}
          <section>
            <div 
              onClick={onChangeNeighborhood}
              className="w-full flex items-center justify-between bg-[#1a1c1a] rounded-2xl border border-[#404943] p-4 hover:border-[#95d4b3] transition-all active:scale-[0.99] cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#0c5136] text-[#95d4b3] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px] fill">location_on</span>
                </div>
                <div className="text-left">
                  <h3 className="text-sm sm:text-base font-semibold text-[#e2e3df]">
                    {userNeighborhood} Neighborhood
                  </h3>
                  <p className="text-xs text-[#bfc9c1]">Visible to verified neighbors</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[#8a938c]">chevron_right</span>
            </div>
          </section>

          {/* Primary Action */}
          <div className="mt-auto pt-4">
            <button 
              type="submit"
              disabled={!content.trim()}
              className={`w-full font-semibold text-base py-4 rounded-full shadow-[0_8px_20px_rgba(45,106,79,0.3)] transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer ${
                content.trim() 
                  ? 'bg-[#95d4b3] text-[#003824] hover:bg-[#b1f0ce]' 
                  : 'bg-[#282b28] text-[#8a938c] cursor-not-allowed'
              }`}
            >
              <span>Post to Neighborhood</span>
              <span className="material-symbols-outlined text-[20px] fill">send</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

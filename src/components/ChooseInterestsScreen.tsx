import React, { useState } from 'react';
import { motion } from 'motion/react';
import { INTEREST_OPTIONS } from '../data/initialData';

interface ChooseInterestsScreenProps {
  initialSelected?: string[];
  onBack: () => void;
  onContinue: (interests: string[]) => void;
}

export const ChooseInterestsScreen: React.FC<ChooseInterestsScreenProps> = ({
  initialSelected = ['Borrow & lend', 'Recommendations', 'Community updates'],
  onBack,
  onContinue
}) => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>(initialSelected);

  const toggleInterest = (label: string) => {
    if (selectedInterests.includes(label)) {
      setSelectedInterests(selectedInterests.filter(item => item !== label));
    } else {
      setSelectedInterests([...selectedInterests, label]);
    }
  };

  const handleContinue = () => {
    onContinue(selectedInterests.length > 0 ? selectedInterests : ['Borrow & lend', 'Recommendations']);
  };

  return (
    <div className="min-h-screen bg-[#111412] text-[#e2e3df] flex flex-col font-sans antialiased">
      {/* Header (Transactional - Minimal) */}
      <header className="w-full flex justify-between items-center px-5 md:px-8 py-4 z-50 bg-[#111412] max-w-[1200px] mx-auto border-b border-[#404943]/20">
        <div className="font-headline font-bold text-xl text-[#95d4b3] tracking-tight">
          GoodMorning,Neighbor
        </div>
        <button 
          onClick={onBack}
          aria-label="Go back" 
          className="text-[#bfc9c1] p-2 rounded-full hover:bg-[#1a1c1a] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col px-5 md:px-8 max-w-[1200px] mx-auto w-full pt-8 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto w-full flex-grow flex flex-col"
        >
          {/* Header Section */}
          <div className="mb-8 text-center md:text-left">
            <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-[#e2e3df] mb-3 tracking-tight">
              What would you like to use Neighbourhood for?
            </h1>
            <p className="text-base text-[#bfc9c1] leading-relaxed">
              Select the topics you're most interested in to personalize your feed. You can always change these later.
            </p>
          </div>

          {/* Bento Grid of Interests */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 flex-grow content-start">
            {INTEREST_OPTIONS.map((opt) => {
              const isSelected = selectedInterests.includes(opt.label);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleInterest(opt.label)}
                  className={`group flex flex-col items-start p-5 rounded-2xl text-left transition-all duration-200 cursor-pointer border ${
                    isSelected 
                      ? 'bg-[#1a1c1a] border-[#95d4b3] shadow-[0_4px_20px_rgba(45,106,79,0.2)]' 
                      : 'bg-[#1a1c1a]/50 border-[#404943]/40 hover:bg-[#1a1c1a] hover:border-[#404943]'
                  } active:scale-95`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors ${
                    isSelected 
                      ? 'bg-[#0c5136] text-[#95d4b3]' 
                      : 'bg-[#282b28] text-[#bfc9c1] group-hover:bg-[#333533]'
                  }`}>
                    <span 
                      className={`material-symbols-outlined text-2xl ${isSelected ? 'fill' : ''}`}
                    >
                      {opt.icon}
                    </span>
                  </div>
                  <span className={`font-semibold text-sm sm:text-base ${isSelected ? 'text-[#95d4b3]' : 'text-[#e2e3df]'}`}>
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Footer Action */}
          <div className="mt-10 pt-6 border-t border-[#404943]/30 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs sm:text-sm text-[#8a938c]">
              {selectedInterests.length} selected
            </span>
            <button 
              onClick={handleContinue}
              className="w-full sm:w-auto bg-[#95d4b3] text-[#003824] font-semibold text-base px-10 py-4 rounded-full hover:bg-[#b1f0ce] active:scale-95 transition-all shadow-[0_8px_20px_rgba(45,106,79,0.2)] cursor-pointer text-center"
            >
              Continue
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

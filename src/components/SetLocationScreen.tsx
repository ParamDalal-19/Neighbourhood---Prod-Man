import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ASSET_IMAGES, AVAILABLE_NEIGHBORHOODS } from '../data/initialData';
import { NeighborhoodLocation } from '../types';

interface SetLocationScreenProps {
  onBack: () => void;
  onSelectLocation: (location: string) => void;
}

export const SetLocationScreen: React.FC<SetLocationScreenProps> = ({ onBack, onSelectLocation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('Maplewood');

  const filteredNeighborhoods = AVAILABLE_NEIGHBORHOODS.filter(n => 
    n.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      setIsLocating(false);
      onSelectLocation('Maplewood');
    }, 800);
  };

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden bg-[#111412] text-[#e2e3df] font-sans antialiased relative">
      {/* Map Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-center filter brightness-90 transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url('${ASSET_IMAGES.mapBackground}')` }}
        />
        
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111412] via-[#111412]/30 to-transparent pointer-events-none" />

        {/* Pulse Overlay */}
        <div className="absolute top-[35%] md:top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
          <div className="absolute w-24 h-24 bg-[#95d4b3] rounded-full map-pulse opacity-30" />
          <div className="absolute w-12 h-12 bg-[#95d4b3] rounded-full map-pulse opacity-50" style={{ animationDelay: '0.5s' }} />
          <div className="relative w-5 h-5 bg-[#95d4b3] rounded-full border-2 border-white shadow-[0_4px_16px_rgba(45,106,79,0.6)] flex items-center justify-center">
            <div className="w-2 h-2 bg-[#003824] rounded-full" />
          </div>
          {/* Tooltip on map */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-10 bg-[#0c0f0d]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#404943] text-xs font-semibold text-[#95d4b3] whitespace-nowrap shadow-lg flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[14px]">location_on</span>
            <span>Maplewood (248 neighbors)</span>
          </motion.div>
        </div>
      </div>

      {/* Content Overlay Sheet */}
      <div className="absolute inset-x-0 bottom-0 z-10 w-full md:max-w-[560px] md:mx-auto md:relative md:h-full md:flex md:items-end pb-0 md:pb-8 px-0 md:px-4 pointer-events-none">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="bg-[#111412] md:bg-[#111412]/95 backdrop-blur-xl rounded-t-[32px] md:rounded-3xl shadow-[0_-8px_36px_rgba(0,0,0,0.7)] p-6 md:p-8 w-full border border-[#404943]/50 pointer-events-auto max-h-[85vh] overflow-y-auto hide-scrollbar"
        >
          {/* Drag Handle for Mobile */}
          <div className="w-12 h-1.5 bg-[#404943] rounded-full mx-auto mb-5 md:hidden" />

          {/* Header with back & progress */}
          <div className="flex items-center gap-3 mb-5">
            <button 
              onClick={onBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1a1c1a] hover:bg-[#282b28] transition-colors text-[#e2e3df] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </button>
            <div className="flex-1">
              <div className="h-1.5 bg-[#282b28] rounded-full overflow-hidden">
                <div className="h-full bg-[#95d4b3] w-1/3 rounded-full transition-all duration-300" />
              </div>
            </div>
          </div>

          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-[#e2e3df] mb-2 tracking-tight">
            Where do you live?
          </h1>
          <p className="text-sm sm:text-base text-[#bfc9c1] mb-6 leading-relaxed">
            We'll use this to connect you with neighbors, local events, and community updates nearby.
          </p>

          {/* Use My Location Button */}
          <button 
            onClick={handleUseCurrentLocation}
            disabled={isLocating}
            className="w-full flex items-center justify-center gap-2.5 bg-[#95d4b3] text-[#003824] py-4 px-6 rounded-full shadow-[0_8px_20px_rgba(45,106,79,0.25)] hover:bg-[#b1f0ce] active:scale-[0.98] transition-all mb-5 cursor-pointer font-semibold text-sm sm:text-base uppercase tracking-wider"
          >
            {isLocating ? (
              <span className="inline-block animate-spin material-symbols-outlined text-[20px]">progress_activity</span>
            ) : (
              <span className="material-symbols-outlined text-[20px] fill">my_location</span>
            )}
            <span>{isLocating ? 'Detecting locality...' : 'Use my current location'}</span>
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-[1px] bg-[#404943]/60" />
            <span className="text-xs font-semibold text-[#8a938c] uppercase tracking-wider">or search manually</span>
            <div className="flex-1 h-[1px] bg-[#404943]/60" />
          </div>

          {/* Search Input */}
          <div className="relative group mb-3">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#8a938c] group-focus-within:text-[#95d4b3]">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search society, building, or locality..."
              className="w-full bg-[#1a1c1a] border border-[#404943] rounded-2xl py-3.5 pl-12 pr-4 text-sm sm:text-base text-[#e2e3df] placeholder-[#8a938c] focus:outline-none focus:border-[#95d4b3] focus:ring-2 focus:ring-[#95d4b3]/20 transition-all"
            />
          </div>

          {/* Suggested / Matched Neighborhoods List */}
          <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
            {filteredNeighborhoods.map((n: NeighborhoodLocation) => (
              <button
                key={n.id}
                onClick={() => {
                  setSelectedNeighborhood(n.name);
                  onSelectLocation(n.name);
                }}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all text-left cursor-pointer ${
                  selectedNeighborhood === n.name 
                    ? 'bg-[#1a1c1a] border-[#95d4b3] text-[#e2e3df]' 
                    : 'bg-[#1a1c1a]/50 border-[#404943]/40 hover:bg-[#1a1c1a] text-[#bfc9c1]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0c5136] text-[#95d4b3] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]">location_city</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#e2e3df]">{n.name}</p>
                    <p className="text-xs text-[#8a938c]">{n.city}, {n.state}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#95d4b3] font-medium bg-[#0c5136]/50 px-2 py-0.5 rounded-full">
                    {n.verifiedNeighborsCount} neighbors
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

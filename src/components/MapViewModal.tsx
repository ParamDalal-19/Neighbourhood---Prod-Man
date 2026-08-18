import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSET_IMAGES, AVAILABLE_NEIGHBORHOODS } from '../data/initialData';

interface MapViewModalProps {
  isOpen: boolean;
  currentNeighborhood: string;
  onClose: () => void;
  onSelectNeighborhood: (name: string) => void;
}

export const MapViewModal: React.FC<MapViewModalProps> = ({
  isOpen,
  currentNeighborhood,
  onClose,
  onSelectNeighborhood
}) => {
  const [selectedPin, setSelectedPin] = useState<{
    id: string;
    title: string;
    type: string;
    location: string;
    distance: string;
    author: string;
  } | null>({
    id: 'pin-1',
    title: 'Cordless Power Drill & Ladder',
    type: 'Tool Available',
    location: 'Oak St. #12',
    distance: '0.2 miles away',
    author: 'Dave M.'
  });

  if (!isOpen) return null;

  const mapPins = [
    { id: 'pin-1', top: '42%', left: '48%', title: 'Cordless Power Drill', type: 'Tool Available', location: 'Oak St. #12', distance: '0.2 miles away', author: 'Dave M.', icon: 'handyman', color: '#95d4b3' },
    { id: 'pin-2', top: '35%', left: '30%', title: 'Sunday Badminton Match', type: 'Community Event', location: 'Community Center Court 2', distance: '0.4 miles away', author: 'Sarah J.', icon: 'sports_tennis', color: '#ffb95a' },
    { id: 'pin-3', top: '60%', left: '65%', title: 'Electrician Recommended: Roger', type: 'Service Recommendation', location: 'Maple Ave #88', distance: '0.3 miles away', author: 'Tom H.', icon: 'thumb_up', color: '#94d4b1' },
    { id: 'pin-4', top: '55%', left: '35%', title: 'Solid Wood Coffee Table', type: 'For Sale ($40)', location: 'Maplewood Blvd', distance: '0.5 miles away', author: 'David C.', icon: 'storefront', color: '#a8e7c5' }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-black/80 backdrop-blur-md">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#111412] text-[#e2e3df] w-full max-w-4xl h-full md:h-[85vh] rounded-none md:rounded-3xl border border-[#404943]/40 shadow-2xl flex flex-col overflow-hidden relative"
        >
          {/* Header */}
          <header className="flex justify-between items-center px-5 py-4 border-b border-[#404943]/40 bg-[#111412]/90 backdrop-blur-md z-20">
            <div className="flex items-center gap-3">
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-[#1a1c1a] text-[#bfc9c1] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
              <div>
                <h2 className="font-headline font-bold text-lg text-[#95d4b3]">
                  {currentNeighborhood} Map
                </h2>
                <p className="text-xs text-[#8a938c]">Live neighborhood activity & available items</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <select 
                value={currentNeighborhood}
                onChange={(e) => onSelectNeighborhood(e.target.value)}
                className="bg-[#1a1c1a] border border-[#404943] text-xs font-semibold text-[#e2e3df] rounded-full px-3 py-1.5 focus:outline-none focus:border-[#95d4b3]"
              >
                {AVAILABLE_NEIGHBORHOODS.map(n => (
                  <option key={n.id} value={n.name}>{n.name}</option>
                ))}
              </select>
            </div>
          </header>

          {/* Interactive Map Canvas */}
          <div className="relative flex-grow overflow-hidden bg-[#1a1c1a]">
            <img 
              src={ASSET_IMAGES.mapBackground} 
              alt="Neighborhood Map" 
              className="w-full h-full object-cover filter brightness-90"
            />

            {/* Pins */}
            {mapPins.map(pin => (
              <button
                key={pin.id}
                onClick={() => setSelectedPin(pin)}
                style={{ top: pin.top, left: pin.left }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10 transition-all ${
                  selectedPin?.id === pin.id ? 'scale-125 z-20' : 'hover:scale-110'
                }`}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.6)] border-2 border-white ring-2 ring-black/40"
                  style={{ backgroundColor: pin.color }}
                >
                  <span className="material-symbols-outlined text-[#003824] text-[20px] fill">
                    {pin.icon}
                  </span>
                </div>
              </button>
            ))}

            {/* Selected Pin Info Card (floating bottom) */}
            {selectedPin && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-5 inset-x-5 md:inset-x-auto md:left-6 md:w-96 bg-[#0c0f0d]/95 backdrop-blur-md rounded-2xl border border-[#404943] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.6)] z-30"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[11px] font-bold text-[#95d4b3] bg-[#0c5136] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {selectedPin.type}
                  </span>
                  <button 
                    onClick={() => setSelectedPin(null)}
                    className="text-[#8a938c] hover:text-white"
                  >
                    <span className="material-symbols-outlined text-[16px]">close</span>
                  </button>
                </div>

                <h3 className="font-headline font-bold text-base text-[#e2e3df] mb-1">
                  {selectedPin.title}
                </h3>
                <p className="text-xs text-[#bfc9c1] mb-3">
                  Posted by <span className="text-white font-medium">{selectedPin.author}</span> • {selectedPin.location} ({selectedPin.distance})
                </p>

                <div className="flex gap-2">
                  <button 
                    onClick={onClose}
                    className="flex-1 bg-[#95d4b3] text-[#003824] font-semibold text-xs py-2 rounded-full hover:bg-[#b1f0ce] text-center"
                  >
                    View in Feed
                  </button>
                  <button 
                    onClick={() => alert(`Connecting with ${selectedPin.author}...`)}
                    className="px-4 bg-[#1a1c1a] border border-[#404943] text-[#e2e3df] font-semibold text-xs py-2 rounded-full hover:bg-[#282b28]"
                  >
                    Contact
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

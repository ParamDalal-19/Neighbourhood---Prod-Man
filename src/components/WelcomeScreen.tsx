import React from 'react';
import { motion } from 'motion/react';
import { ASSET_IMAGES } from '../data/initialData';

interface WelcomeScreenProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted, onLogin }) => {
  return (
    <div className="min-h-screen bg-[#111412] text-[#e2e3df] flex flex-col font-sans overflow-x-hidden selection:bg-[#0c5136] selection:text-[#83c2a0] relative">
      {/* Top Navigation */}
      <header className="w-full flex justify-between items-center px-5 md:px-8 max-w-[1200px] mx-auto py-6 z-50">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#95d4b3] text-[32px] fill">eco</span>
          <span className="font-headline font-bold text-2xl text-[#95d4b3] tracking-tight">Neighbourhood</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={onLogin}
            className="px-5 py-2 rounded-full text-[#95d4b3] font-semibold text-sm hover:bg-[#1a1c1a] border border-[#404943]/40 transition-colors"
          >
            Log In
          </button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center pt-8 md:pt-16 pb-16 px-5 relative">
        {/* Background Ambient Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#0c5136] blur-[100px] mix-blend-screen"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#282b28] blur-[120px]"></div>
        </div>

        <div className="max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center mx-auto">
          {/* Hero Text & CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5 items-start text-left z-10"
          >
            <div className="inline-flex items-center gap-2 bg-[#1a1c1a] px-3.5 py-1.5 rounded-full border border-[#404943]/40 shadow-sm">
              <span className="material-symbols-outlined text-[16px] text-[#ffb95a]">waving_hand</span>
              <span className="text-xs font-semibold text-[#bfc9c1] uppercase tracking-wider">Welcome Home</span>
            </div>

            <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-[#e2e3df] tracking-tight leading-[1.15] max-w-[16ch]">
              Everything you need, from people around you.
            </h1>

            <p className="text-base sm:text-lg text-[#bfc9c1] leading-relaxed max-w-[440px]">
              Connect with neighbors, borrow tools, share skills, and build a stronger, warmer community right where you live.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mt-2">
              <button 
                onClick={onGetStarted}
                className="bg-[#95d4b3] text-[#003824] font-semibold text-sm sm:text-base px-8 py-4 rounded-full hover:bg-[#b1f0ce] active:scale-95 transition-all duration-200 shadow-[0_8px_20px_rgba(45,106,79,0.25)] flex justify-center items-center gap-2 group cursor-pointer"
              >
                <span>Get Started</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>

              <button 
                onClick={onLogin}
                className="bg-[#0c0f0d] border border-[#404943] text-[#95d4b3] font-semibold text-sm sm:text-base px-8 py-4 rounded-full hover:bg-[#1a1c1a] active:scale-95 transition-all duration-200 text-center cursor-pointer"
              >
                Log In
              </button>
            </div>

            <div className="flex items-center gap-3.5 mt-4 pt-2">
              <div className="flex -space-x-2.5">
                <img 
                  className="w-8 h-8 rounded-full border-2 border-[#111412] object-cover ring-1 ring-[#404943]/30" 
                  alt="Neighbor avatar 1" 
                  src={ASSET_IMAGES.avatar1}
                />
                <img 
                  className="w-8 h-8 rounded-full border-2 border-[#111412] object-cover ring-1 ring-[#404943]/30" 
                  alt="Neighbor avatar 2" 
                  src={ASSET_IMAGES.avatar2}
                />
                <img 
                  className="w-8 h-8 rounded-full border-2 border-[#111412] object-cover ring-1 ring-[#404943]/30" 
                  alt="Neighbor avatar 3" 
                  src={ASSET_IMAGES.avatar3}
                />
              </div>
              <span className="text-xs sm:text-sm text-[#bfc9c1] font-medium">Join 2,500+ neighbors already connected</span>
            </div>
          </motion.div>

          {/* Hero Illustration / Image Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative w-full h-[380px] sm:h-[480px] md:h-[540px] rounded-2xl md:rounded-[32px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.4)] bg-[#1a1c1a] z-10 border border-[#404943]/40 group"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Illustrated neighborhood scene of friendly neighbors borrowing tools and interacting" 
              src={ASSET_IMAGES.heroIllustration}
            />
            
            {/* Floating Elements for Tactile feel */}
            <div 
              className="absolute bottom-5 left-5 bg-[#0c0f0d]/90 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-[#404943]/60 shadow-[0_8px_24px_rgba(0,0,0,0.5)] flex items-center gap-3 animate-bounce" 
              style={{ animationDuration: '4s' }}
            >
              <div className="bg-[#0c5136] text-[#95d4b3] p-2 rounded-full flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined text-[18px] fill">handyman</span>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#e2e3df]">Power drill borrowed</p>
                <p className="text-[11px] text-[#bfc9c1]">Just now • 0.2 miles away</p>
              </div>
            </div>

            <div 
              className="absolute top-5 right-5 bg-[#0c0f0d]/90 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-[#404943]/60 shadow-[0_8px_24px_rgba(0,0,0,0.5)] flex items-center gap-3 animate-bounce" 
              style={{ animationDuration: '4.5s', animationDelay: '1.5s' }}
            >
              <div className="bg-[#855500] text-[#ffb95a] p-2 rounded-full flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined text-[18px] fill">local_cafe</span>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#e2e3df]">Block Party planning</p>
                <p className="text-[11px] text-[#bfc9c1]">3 active neighbors</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

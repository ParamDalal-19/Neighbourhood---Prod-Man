import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface PostedSuccessScreenProps {
  onBackToHome: () => void;
}

interface ConfettiItem {
  id: number;
  left: number;
  color: string;
  duration: number;
  delay: number;
}

export const PostedSuccessScreen: React.FC<PostedSuccessScreenProps> = ({ onBackToHome }) => {
  const [confetti, setConfetti] = useState<ConfettiItem[]>([]);

  useEffect(() => {
    const colors = ['#2d6a4f', '#95d4b3', '#ffb95a', '#b0f1cc', '#ffd29d'];
    const pieces: ConfettiItem[] = Array.from({ length: 45 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 2.5 + 2.5,
      delay: Math.random() * 1.5
    }));
    setConfetti(pieces);
  }, []);

  return (
    <div className="bg-[#111412] text-[#e2e3df] h-screen flex flex-col items-center justify-center overflow-hidden relative font-sans antialiased p-5">
      {/* Confetti Container */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {confetti.map((c) => (
          <div
            key={c.id}
            className="confetti-piece rounded-sm"
            style={{
              left: `${c.left}vw`,
              backgroundColor: c.color,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`
            }}
          />
        ))}
      </div>

      {/* Pop-in Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 260 }}
        className="bg-[#1a1c1a] shadow-[0_20px_50px_rgba(0,0,0,0.6)] rounded-3xl border border-[#404943]/60 p-8 sm:p-10 flex flex-col items-center text-center max-w-md w-full relative z-10"
      >
        {/* Celebration Icon */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 15 }}
          className="w-24 h-24 bg-[#0c5136] rounded-full flex items-center justify-center mb-6 shadow-[0_8px_24px_rgba(45,106,79,0.3)] ring-4 ring-[#95d4b3]/20"
        >
          <span className="material-symbols-outlined text-[48px] text-[#95d4b3] fill">celebration</span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-[#95d4b3] mb-3 tracking-tight">
          Posted!
        </h1>

        {/* Message */}
        <p className="text-base text-[#bfc9c1] mb-8 leading-relaxed">
          Your neighbours can now see your request. You'll be notified when someone responds.
        </p>

        {/* Action Button */}
        <button 
          onClick={onBackToHome}
          className="w-full bg-[#95d4b3] hover:bg-[#b1f0ce] text-[#003824] font-semibold text-base py-4 px-8 rounded-full shadow-[0_8px_20px_rgba(45,106,79,0.25)] active:scale-95 transition-all cursor-pointer text-center"
        >
          Back to Home
        </button>
      </motion.div>
    </div>
  );
};

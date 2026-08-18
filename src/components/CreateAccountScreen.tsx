import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ASSET_IMAGES } from '../data/initialData';

interface CreateAccountScreenProps {
  initialName?: string;
  initialPhone?: string;
  initialAvatar?: string;
  onBack: () => void;
  onContinue: (userData: { name: string; phone: string; avatarUrl: string }) => void;
}

export const CreateAccountScreen: React.FC<CreateAccountScreenProps> = ({
  initialName = 'Param Dalal',
  initialPhone = '(555) 382-9912',
  initialAvatar = ASSET_IMAGES.userParam,
  onBack,
  onContinue
}) => {
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState(initialPhone);
  const [avatarUrl, setAvatarUrl] = useState(initialAvatar);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onContinue({
      name: name.trim(),
      phone: phone.trim() || '(555) 000-0000',
      avatarUrl
    });
  };

  return (
    <div className="min-h-screen bg-[#111412] text-[#e2e3df] flex flex-col font-sans antialiased">
      {/* Header */}
      <header className="flex justify-between items-center px-5 md:px-8 max-w-[1200px] mx-auto py-4 w-full z-50">
        <button 
          onClick={onBack}
          aria-label="Go back"
          className="p-2 -ml-2 rounded-full hover:bg-[#1a1c1a] transition-colors text-[#bfc9c1] flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <div className="font-headline font-bold text-xl text-[#95d4b3]">Neighbor</div>
        <div className="w-10"></div> {/* Spacer for symmetry */}
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-5 py-8 max-w-[480px] mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full"
        >
          <div className="text-center mb-8">
            <h1 className="font-headline text-3xl font-bold text-[#e2e3df] mb-2 tracking-tight">Create Account</h1>
            <p className="text-[#bfc9c1] text-base">Join your local community.</p>
          </div>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
            {/* Profile Photo Section */}
            <div className="flex flex-col items-center gap-2.5">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handlePhotoUpload} 
                accept="image/*" 
                className="hidden" 
              />
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative group cursor-pointer"
              >
                <div className="w-24 h-24 rounded-full bg-[#1a1c1a] border-2 border-[#404943] flex items-center justify-center overflow-hidden group-hover:border-[#95d4b3] transition-all shadow-[0_8px_20px_rgba(0,0,0,0.3)]">
                  {avatarUrl ? (
                    <img 
                      src={avatarUrl} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="material-symbols-outlined text-4xl text-[#8a938c] group-hover:text-[#95d4b3] transition-colors">
                      add_a_photo
                    </span>
                  )}
                </div>
                <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white">
                  <span className="material-symbols-outlined text-2xl">edit</span>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-sm font-semibold text-[#95d4b3] cursor-pointer hover:underline"
              >
                {avatarUrl ? 'Change profile photo' : 'Add profile photo'}
              </button>
            </div>

            {/* Input Fields */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#e2e3df]" htmlFor="name">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#bfc9c1]">
                    <span className="material-symbols-outlined text-[20px]">person</span>
                  </div>
                  <input 
                    id="name" 
                    name="name" 
                    type="text" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full bg-[#1a1c1a] border border-[#404943] text-[#e2e3df] placeholder-[#8a938c] rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:border-[#95d4b3] focus:ring-2 focus:ring-[#95d4b3]/20 transition-all text-base"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#e2e3df]" htmlFor="mobile">
                  Mobile Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#bfc9c1]">
                    <span className="material-symbols-outlined text-[20px]">call</span>
                  </div>
                  <input 
                    id="mobile" 
                    name="mobile" 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 000-0000"
                    className="w-full bg-[#1a1c1a] border border-[#404943] text-[#e2e3df] placeholder-[#8a938c] rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:border-[#95d4b3] focus:ring-2 focus:ring-[#95d4b3]/20 transition-all text-base"
                  />
                </div>
              </div>
            </div>

            {/* Action Area */}
            <div className="mt-2">
              <button 
                type="submit"
                className="w-full bg-[#95d4b3] text-[#003824] font-semibold text-base py-4 px-6 rounded-full hover:bg-[#b1f0ce] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_8px_16px_rgba(45,106,79,0.2)] cursor-pointer"
              >
                <span>Continue</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>

            <p className="text-center text-xs text-[#bfc9c1] mt-1 leading-relaxed">
              By continuing, you agree to our <a href="#terms" onClick={(e) => e.preventDefault()} className="text-[#95d4b3] hover:underline">Terms</a> and <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-[#95d4b3] hover:underline">Privacy Policy</a>.
            </p>
          </form>
        </motion.div>
      </main>
    </div>
  );
};

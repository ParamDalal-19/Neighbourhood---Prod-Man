import React, { useState } from 'react';
import { UserProfile, NeighborhoodLocation } from '../types';
import { AVAILABLE_NEIGHBORHOODS } from '../data/initialData';

interface ProfileScreenProps {
  user: UserProfile;
  onUpdateUser: (user: Partial<UserProfile>) => void;
  onRestartDemo: () => void;
  onOpenMap: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  onUpdateUser,
  onRestartDemo,
  onOpenMap
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [neighborhood, setNeighborhood] = useState(user.neighborhood);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      name,
      phone,
      neighborhood
    });
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col gap-6 max-w-[800px] mx-auto w-full pt-2">
      {/* Header Profile Card */}
      <div className="bg-[#1a1c1a] rounded-3xl border border-[#404943]/60 p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-xl relative overflow-hidden">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0 border-3 border-[#95d4b3] shadow-lg ring-4 ring-[#95d4b3]/20">
          <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-grow">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-headline text-2xl sm:text-3xl font-bold text-[#e2e3df]">{user.name}</h1>
            <span className="material-symbols-outlined text-[#95d4b3] text-xl fill" title="Verified Neighbor">
              verified
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#bfc9c1] mb-4">
            <span className="material-symbols-outlined text-[16px] text-[#95d4b3]">location_on</span>
            <span>{user.neighborhood} Verified Resident</span>
            <span>•</span>
            <span>{user.phone}</span>
          </div>

          {/* Stats Badges */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-md pt-2 border-t border-[#404943]/40">
            <div className="bg-[#0c0f0d] p-3 rounded-xl border border-[#404943]/40 text-center">
              <span className="font-headline font-bold text-lg text-[#95d4b3]">{user.toolsSharedCount}</span>
              <p className="text-[11px] text-[#8a938c]">Tools Lent</p>
            </div>
            <div className="bg-[#0c0f0d] p-3 rounded-xl border border-[#404943]/40 text-center">
              <span className="font-headline font-bold text-lg text-[#ffb95a]">{user.helpfulVotes}</span>
              <p className="text-[11px] text-[#8a938c]">Helpful Votes</p>
            </div>
            <div className="bg-[#0c0f0d] p-3 rounded-xl border border-[#404943]/40 text-center">
              <span className="font-headline font-bold text-lg text-[#b1f0ce]">100%</span>
              <p className="text-[11px] text-[#8a938c]">Trust Score</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="sm:absolute top-6 right-6 px-4 py-1.5 bg-[#282b28] hover:bg-[#333533] text-xs font-semibold text-[#95d4b3] rounded-full border border-[#404943] transition-colors cursor-pointer"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Edit Form if open */}
      {isEditing && (
        <form onSubmit={handleSave} className="bg-[#1a1c1a] rounded-2xl border border-[#95d4b3]/60 p-6 flex flex-col gap-4">
          <h3 className="font-headline font-bold text-base text-[#95d4b3]">Update Profile Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#8a938c]">Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="w-full bg-[#0c0f0d] border border-[#404943] rounded-xl p-2.5 text-sm mt-1 text-[#e2e3df]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#8a938c]">Phone Number</label>
              <input 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                className="w-full bg-[#0c0f0d] border border-[#404943] rounded-xl p-2.5 text-sm mt-1 text-[#e2e3df]"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#8a938c]">Neighborhood Locality</label>
            <select 
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="w-full bg-[#0c0f0d] border border-[#404943] rounded-xl p-2.5 text-sm mt-1 text-[#e2e3df]"
            >
              {AVAILABLE_NEIGHBORHOODS.map(n => (
                <option key={n.id} value={n.name}>{n.name} ({n.city})</option>
              ))}
            </select>
          </div>
          <button 
            type="submit" 
            className="self-end px-6 py-2 bg-[#95d4b3] text-[#003824] font-semibold text-sm rounded-full hover:bg-[#b1f0ce]"
          >
            Save Changes
          </button>
        </form>
      )}

      {/* Interests Card */}
      <div className="bg-[#1a1c1a] rounded-2xl border border-[#404943]/60 p-6 flex flex-col gap-3">
        <h2 className="font-headline font-bold text-base text-[#e2e3df]">Your Neighborhood Interests</h2>
        <div className="flex flex-wrap gap-2">
          {user.interests.map(item => (
            <span 
              key={item}
              className="bg-[#0c5136] text-[#95d4b3] border border-[#95d4b3]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Quick Settings & Navigation */}
      <div className="bg-[#1a1c1a] rounded-2xl border border-[#404943]/60 overflow-hidden">
        <button 
          onClick={onOpenMap}
          className="w-full p-4 flex items-center justify-between hover:bg-[#282b28] border-b border-[#404943]/40 text-left transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#95d4b3]">map</span>
            <div>
              <p className="text-sm font-semibold text-[#e2e3df]">Explore Neighborhood Map</p>
              <p className="text-xs text-[#8a938c]">Find active tool shares and community hubs nearby</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#8a938c]">chevron_right</span>
        </button>

        <button 
          onClick={onRestartDemo}
          className="w-full p-4 flex items-center justify-between hover:bg-[#282b28] text-left transition-colors cursor-pointer text-[#ffb95a]"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined">restart_alt</span>
            <div>
              <p className="text-sm font-semibold">Restart Onboarding Flow</p>
              <p className="text-xs text-[#8a938c]">Experience the full welcome and signup sequence again</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#8a938c]">chevron_right</span>
        </button>
      </div>
    </div>
  );
};

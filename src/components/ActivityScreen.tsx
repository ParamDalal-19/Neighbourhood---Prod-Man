import React, { useState } from 'react';
import { ActivityNotification } from '../types';

interface ActivityScreenProps {
  notifications: ActivityNotification[];
  onMarkRead: (id: string) => void;
  onOpenNotification: (notif: ActivityNotification) => void;
}

export const ActivityScreen: React.FC<ActivityScreenProps> = ({
  notifications,
  onMarkRead,
  onOpenNotification
}) => {
  const [filter, setFilter] = useState<'all' | 'requests' | 'replies' | 'events'>('all');

  const filtered = notifications.filter(n => {
    if (filter === 'requests') return n.type === 'borrow_request';
    if (filter === 'replies') return n.type === 'reply';
    if (filter === 'events') return n.type === 'event';
    return true;
  });

  return (
    <div className="flex flex-col gap-6 max-w-[800px] mx-auto w-full pt-2">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-2xl font-bold text-[#e2e3df]">Activity</h1>
          <p className="text-xs sm:text-sm text-[#bfc9c1]">Updates, loan requests, and responses from neighbors</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-[#404943]/30 pb-3">
        {(['all', 'requests', 'replies', 'events'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              filter === tab
                ? 'bg-[#0c5136] text-[#95d4b3] border border-[#95d4b3]/40'
                : 'bg-[#1a1c1a] text-[#8a938c] hover:text-[#e2e3df]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-[#1a1c1a]/50 rounded-2xl border border-dashed border-[#404943] text-[#8a938c]">
            <span className="material-symbols-outlined text-4xl mb-2 text-[#404943]">notifications_off</span>
            <p className="text-sm">No activity in this tab right now.</p>
          </div>
        ) : (
          filtered.map(notif => (
            <div
              key={notif.id}
              onClick={() => {
                onMarkRead(notif.id);
                onOpenNotification(notif);
              }}
              className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                !notif.read
                  ? 'bg-[#1a1c1a] border-[#95d4b3]/50 shadow-[0_4px_16px_rgba(45,106,79,0.15)]'
                  : 'bg-[#1a1c1a]/40 border-[#404943]/40 opacity-80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#0c5136] text-[#95d4b3] flex items-center justify-center shrink-0 font-bold">
                  {notif.type === 'borrow_request' ? (
                    <span className="material-symbols-outlined text-[20px] fill">handshake</span>
                  ) : notif.type === 'reply' ? (
                    <span className="material-symbols-outlined text-[20px] fill">reply</span>
                  ) : (
                    <span className="material-symbols-outlined text-[20px] fill">event</span>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm sm:text-base text-[#e2e3df]">{notif.title}</h3>
                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-[#95d4b3] ring-2 ring-[#95d4b3]/30"></span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#bfc9c1] mt-0.5">{notif.description}</p>
                  <span className="text-[11px] text-[#8a938c] mt-1 inline-block">{notif.timestamp}</span>
                </div>
              </div>

              {notif.actionText && (
                <button 
                  className="self-end sm:self-center px-4 py-1.5 bg-[#282b28] hover:bg-[#95d4b3] hover:text-[#003824] text-xs font-semibold rounded-full border border-[#404943] transition-colors"
                >
                  {notif.actionText}
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

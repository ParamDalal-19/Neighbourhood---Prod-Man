/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ScreenType, 
  TabType, 
  UserProfile, 
  PostItem, 
  PostCategory, 
  ActivityNotification 
} from './types';
import { 
  INITIAL_USER, 
  INITIAL_POSTS, 
  INITIAL_NOTIFICATIONS 
} from './data/initialData';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CreateAccountScreen } from './components/CreateAccountScreen';
import { SetLocationScreen } from './components/SetLocationScreen';
import { ChooseInterestsScreen } from './components/ChooseInterestsScreen';
import { HomeScreen } from './components/HomeScreen';
import { CategoryPickerModal } from './components/CategoryPickerModal';
import { NewPostScreen } from './components/NewPostScreen';
import { PostedSuccessScreen } from './components/PostedSuccessScreen';
import { ActivityScreen } from './components/ActivityScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { ReplyModal } from './components/ReplyModal';
import { MapViewModal } from './components/MapViewModal';

export default function App() {
  // Navigation & View State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('welcome');
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isCategoryPickerOpen, setIsCategoryPickerOpen] = useState(false);
  const [isMapViewOpen, setIsMapViewOpen] = useState(false);
  const [activeReplyPost, setActiveReplyPost] = useState<PostItem | null>(null);
  const [newPostCategory, setNewPostCategory] = useState<PostCategory>('borrow');

  // App Data State (persisted in state & local storage)
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('neighbourhood_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [posts, setPosts] = useState<PostItem[]>(() => {
    const saved = localStorage.getItem('neighbourhood_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [notifications, setNotifications] = useState<ActivityNotification[]>(() => {
    const saved = localStorage.getItem('neighbourhood_notifs');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  useEffect(() => {
    localStorage.setItem('neighbourhood_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('neighbourhood_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('neighbourhood_notifs', JSON.stringify(notifications));
  }, [notifications]);

  // Handlers
  const handleGetStarted = () => {
    setCurrentScreen('create-account');
  };

  const handleLogin = () => {
    setCurrentScreen('home');
  };

  const handleAccountCreated = (userData: { name: string; phone: string; avatarUrl: string }) => {
    setUser(prev => ({
      ...prev,
      name: userData.name,
      phone: userData.phone,
      avatarUrl: userData.avatarUrl
    }));
    setCurrentScreen('set-location');
  };

  const handleLocationSelected = (location: string) => {
    setUser(prev => ({
      ...prev,
      neighborhood: location
    }));
    setCurrentScreen('choose-interests');
  };

  const handleInterestsSelected = (interests: string[]) => {
    setUser(prev => ({
      ...prev,
      interests
    }));
    setCurrentScreen('home');
    setActiveTab('home');
  };

  const handleOpenNewPost = (category?: PostCategory) => {
    if (category) {
      setNewPostCategory(category);
      setCurrentScreen('new-post');
    } else {
      setIsCategoryPickerOpen(true);
    }
  };

  const handleCategoryPicked = (cat: PostCategory) => {
    setIsCategoryPickerOpen(false);
    setNewPostCategory(cat);
    setCurrentScreen('new-post');
  };

  const handleCreatePost = (postData: { category: PostCategory; content: string; image?: string; location: string }) => {
    const newPost: PostItem = {
      id: `post-${Date.now()}`,
      category: postData.category,
      author: user.name,
      authorInitial: user.name.charAt(0).toUpperCase() || 'U',
      authorAvatar: user.avatarUrl,
      location: postData.location || `${user.neighborhood} Neighborhood`,
      timestamp: 'Just now',
      content: postData.content,
      image: postData.image,
      likes: 0,
      isLiked: false,
      replies: []
    };

    setPosts(prev => [newPost, ...prev]);
    setCurrentScreen('posted-success');
  };

  const handleLikePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          isLiked: !p.isLiked,
          likes: p.isLiked ? (p.likes || 1) - 1 : (p.likes || 0) + 1
        };
      }
      return p;
    }));
  };

  const handleAddReply = (postId: string, replyContent: string) => {
    const newReply = {
      id: `rep-${Date.now()}`,
      author: user.name,
      authorInitial: user.name.charAt(0).toUpperCase() || 'U',
      authorAvatar: user.avatarUrl,
      location: user.neighborhood,
      timestamp: 'Just now',
      content: replyContent
    };

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          replies: [...p.replies, newReply]
        };
      }
      return p;
    }));

    if (activeReplyPost && activeReplyPost.id === postId) {
      setActiveReplyPost(prev => prev ? ({
        ...prev,
        replies: [...prev.replies, newReply]
      }) : null);
    }
  };

  const handleMarkNotificationRead = (notifId: string) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-[#111412] text-[#e2e3df] font-sans antialiased selection:bg-[#0c5136] selection:text-[#83c2a0]">
      {/* Screens Router */}
      <AnimatePresence mode="wait">
        {currentScreen === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <WelcomeScreen 
              onGetStarted={handleGetStarted}
              onLogin={handleLogin}
            />
          </motion.div>
        )}

        {currentScreen === 'create-account' && (
          <motion.div
            key="create-account"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <CreateAccountScreen 
              initialName={user.name}
              initialPhone={user.phone}
              initialAvatar={user.avatarUrl}
              onBack={() => setCurrentScreen('welcome')}
              onContinue={handleAccountCreated}
            />
          </motion.div>
        )}

        {currentScreen === 'set-location' && (
          <motion.div
            key="set-location"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <SetLocationScreen 
              onBack={() => setCurrentScreen('create-account')}
              onSelectLocation={handleLocationSelected}
            />
          </motion.div>
        )}

        {currentScreen === 'choose-interests' && (
          <motion.div
            key="choose-interests"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <ChooseInterestsScreen 
              initialSelected={user.interests}
              onBack={() => setCurrentScreen('set-location')}
              onContinue={handleInterestsSelected}
            />
          </motion.div>
        )}

        {currentScreen === 'new-post' && (
          <motion.div
            key="new-post"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <NewPostScreen 
              initialCategory={newPostCategory}
              userNeighborhood={user.neighborhood}
              onBack={() => setCurrentScreen('home')}
              onSubmit={handleCreatePost}
              onChangeNeighborhood={() => setIsMapViewOpen(true)}
            />
          </motion.div>
        )}

        {currentScreen === 'posted-success' && (
          <motion.div
            key="posted-success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <PostedSuccessScreen 
              onBackToHome={() => {
                setCurrentScreen('home');
                setActiveTab('home');
              }}
            />
          </motion.div>
        )}

        {currentScreen === 'home' && (
          <motion.div
            key="home-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col min-h-screen"
          >
            {/* Top Bar for Logged-in State */}
            <header className="flex justify-between items-center px-5 md:px-8 py-3.5 w-full z-40 bg-[#111412] shadow-[0_4px_20px_rgba(0,0,0,0.5)] border-b border-[#404943]/30 sticky top-0">
              <div className="flex items-center gap-3 max-w-[1200px] w-full mx-auto justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveTab('profile')}
                    className="w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 border-[#95d4b3] ring-2 ring-[#0c5136] cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <img 
                      alt={user.name} 
                      className="w-full h-full object-cover" 
                      src={user.avatarUrl}
                    />
                  </button>
                  <div className="flex flex-col">
                    <span className="font-headline font-bold text-base sm:text-lg text-[#95d4b3] tracking-tight">
                      {getGreeting()}, {user.name.split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* Location Badge (Clickable to open map) */}
                <button 
                  onClick={() => setIsMapViewOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a1c1a] border border-[#404943] hover:border-[#95d4b3] text-[#bfc9c1] hover:text-[#e2e3df] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[#95d4b3] text-[18px]">location_on</span>
                  <span className="text-xs sm:text-sm font-semibold">{user.neighborhood}</span>
                  <span className="material-symbols-outlined text-[#8a938c] text-[14px]">map</span>
                </button>
              </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-grow flex flex-col px-5 md:px-8 max-w-[1200px] w-full mx-auto pb-28 pt-6">
              {activeTab === 'home' && (
                <HomeScreen 
                  user={user}
                  posts={posts}
                  unreadCount={unreadNotifsCount}
                  onOpenNewPost={handleOpenNewPost}
                  onOpenReplyModal={(p) => setActiveReplyPost(p)}
                  onLikePost={handleLikePost}
                  onOpenMap={() => setIsMapViewOpen(true)}
                />
              )}

              {activeTab === 'activity' && (
                <ActivityScreen 
                  notifications={notifications}
                  onMarkRead={handleMarkNotificationRead}
                  onOpenNotification={(notif) => {
                    if (notif.type === 'reply' && posts[0]) {
                      setActiveReplyPost(posts[0]);
                    }
                  }}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileScreen 
                  user={user}
                  onUpdateUser={(updated) => setUser(prev => ({ ...prev, ...updated }))}
                  onRestartDemo={() => setCurrentScreen('welcome')}
                  onOpenMap={() => setIsMapViewOpen(true)}
                />
              )}
            </main>

            {/* Bottom Nav Bar (Mobile) */}
            <nav className="fixed bottom-0 w-full z-40 flex justify-around items-center bg-[#111412]/95 backdrop-blur-md px-5 py-2 border-t border-[#404943]/40 shadow-[0_-4px_24px_rgba(0,0,0,0.6)] md:hidden">
              {/* Home Tab */}
              <button 
                onClick={() => setActiveTab('home')}
                className={`flex flex-col items-center justify-center px-5 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeTab === 'home' 
                    ? 'bg-[#0c5136] text-[#95d4b3]' 
                    : 'text-[#8a938c] hover:text-[#e2e3df]'
                }`}
              >
                <span className={`material-symbols-outlined text-[22px] ${activeTab === 'home' ? 'fill' : ''}`}>home</span>
                <span className="text-[11px] font-semibold">Home</span>
              </button>

              {/* Create Post FAB Button */}
              <button 
                onClick={() => setIsCategoryPickerOpen(true)}
                aria-label="Create Post"
                className="w-12 h-12 -mt-5 bg-[#95d4b3] text-[#003824] rounded-full flex items-center justify-center shadow-[0_4px_16px_rgba(45,106,79,0.5)] active:scale-95 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl font-bold">add</span>
              </button>

              {/* Activity Tab */}
              <button 
                onClick={() => setActiveTab('activity')}
                className={`flex flex-col items-center justify-center px-5 py-1.5 rounded-full transition-all cursor-pointer relative ${
                  activeTab === 'activity' 
                    ? 'bg-[#0c5136] text-[#95d4b3]' 
                    : 'text-[#8a938c] hover:text-[#e2e3df]'
                }`}
              >
                <span className={`material-symbols-outlined text-[22px] ${activeTab === 'activity' ? 'fill' : ''}`}>notifications</span>
                <span className="text-[11px] font-semibold">Activity</span>
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1 right-5 w-2 h-2 bg-[#ffb95a] rounded-full ring-2 ring-[#111412]"></span>
                )}
              </button>

              {/* Profile Tab */}
              <button 
                onClick={() => setActiveTab('profile')}
                className={`flex flex-col items-center justify-center px-5 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeTab === 'profile' 
                    ? 'bg-[#0c5136] text-[#95d4b3]' 
                    : 'text-[#8a938c] hover:text-[#e2e3df]'
                }`}
              >
                <span className={`material-symbols-outlined text-[22px] ${activeTab === 'profile' ? 'fill' : ''}`}>person</span>
                <span className="text-[11px] font-semibold">Profile</span>
              </button>
            </nav>

            {/* Desktop Floating Action for Post Creation */}
            <div className="hidden md:block fixed bottom-8 right-8 z-30">
              <button 
                onClick={() => setIsCategoryPickerOpen(true)}
                className="bg-[#95d4b3] text-[#003824] font-semibold px-6 py-3.5 rounded-full shadow-[0_8px_24px_rgba(45,106,79,0.4)] hover:bg-[#b1f0ce] active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">add</span>
                <span>Create Post</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category Picker Modal (Screen 6) */}
      <CategoryPickerModal 
        isOpen={isCategoryPickerOpen}
        onClose={() => setIsCategoryPickerOpen(false)}
        onSelectCategory={handleCategoryPicked}
      />

      {/* Reply Thread Modal */}
      <ReplyModal 
        post={activeReplyPost}
        currentUser={{ name: user.name, avatarUrl: user.avatarUrl, neighborhood: user.neighborhood }}
        onClose={() => setActiveReplyPost(null)}
        onAddReply={handleAddReply}
      />

      {/* Map View Modal */}
      <MapViewModal 
        isOpen={isMapViewOpen}
        currentNeighborhood={user.neighborhood}
        onClose={() => setIsMapViewOpen(false)}
        onSelectNeighborhood={(n) => setUser(prev => ({ ...prev, neighborhood: n }))}
      />
    </div>
  );
}

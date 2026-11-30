import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { TierCardsSection } from './components/TierCardsSection';
import { CategoryGrid } from './components/CategoryGrid';
import { ServicesList } from './components/ServicesList';
import { WalletHubView } from './components/WalletHubView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { SettingsProfileView } from './components/SettingsProfileView';
import { ServiceOrderModal } from './components/ServiceOrderModal';
import { TierDetailView } from './components/TierDetailView';
import { RechargePage } from './components/RechargePage';
import { AuthModal } from './components/AuthModal';
import { AuthLandingPage } from './components/AuthLandingPage';
import { Footer } from './components/Footer';
import { Service, AccountTier } from './types';
import { CheckCircle2, AlertCircle, Wallet, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MainApp: React.FC = () => {
  const { 
    user,
    isGuestMode,
    setIsGuestMode,
    authLandingMode,
    goToAuthPage,
    activeTab, 
    setActiveTab, 
    selectedCategory, 
    setSelectedCategory,
    selectedServiceForOrder,
    setSelectedServiceForOrder,
    toastMessage,
    authModalState,
    closeAuthModal,
    switchTier
  } = useApp();

 

  const [selectedTierView, setSelectedTierView] = useState<AccountTier | null>(null);
  const [isRechargeEntry, setIsRechargeEntry] = useState(false);

  const handleOpenTierModal = (tier: AccountTier = 'business') => {
    setIsRechargeEntry(false);
    setSelectedTierView(tier);
  };

  // When visitor lands on the site, show the Registration and Login Page first (Images 1 & 2)
  // After registration or login, they enter page 3 (Dashboard)
  if (!user && !isGuestMode) {
    return (
      <div className="h-screen max-h-screen overflow-hidden w-full font-sans selection:bg-emerald-300 selection:text-emerald-950">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-semibold shadow-2xl border border-emerald-500/30">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{toastMessage}</span>
            </div>
          </div>
        )}

        <AuthLandingPage 
          defaultMode={authLandingMode} 
          onEnterGuest={() => setIsGuestMode(true)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0fdf4] text-slate-800 flex flex-col font-sans selection:bg-emerald-200 selection:text-emerald-900 overflow-x-hidden max-w-full">
      
      {/* Sticky Header matching Image 1 and Image 2 */}
      <Header 
        onOpenTierModal={handleOpenTierModal} 
        onGoToAuth={(mode) => goToAuthPage(mode)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-semibold shadow-2xl border border-emerald-500/30">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 space-y-6 overflow-x-hidden">
        
        {/* View 1: Main Dashboard (Matching Image 1) */}
        {activeTab === 'dashboard' && (
          selectedTierView ? (
            /* Dedicated Tier View (Personal, Business, Sub Admin) */
            <div className="space-y-6">
              <TierDetailView
                tier={selectedTierView}
                hideProfileBanner={isRechargeEntry}
                openRechargeOnMount={isRechargeEntry}
                onBack={() => {
                  setSelectedTierView(null);
                  setIsRechargeEntry(false);
                }}
                onSelectService={(svc) => setSelectedServiceForOrder(svc)}
                onOpenRecharge={() => {
                  if (selectedTierView) {
                    switchTier(selectedTierView);
                  }
                  setSelectedTierView(null);
                  setActiveTab('wallet_hub');
                }}
                onSwitchTierView={(t) => setSelectedTierView(t)}
              />
              <Footer />
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              {/* Hero Welcome Banner */}
              <HeroBanner variant="home" />

              {/* 🎯 বড় ও আকর্ষণীয় রিচার্জ করুন বাটন (Welcome Card-এর ঠিক নিচে) */}
              <div className="relative flex items-center justify-center gap-2 sm:gap-3 py-0.5 px-1 sm:px-2">
                {/* বামপাশের হলুদ গ্লোয়িং স্পিড রে (Rays) */}
                <div className="flex flex-col gap-1.5 items-end shrink-0">
                  <span className="w-3 sm:w-4 h-1 bg-[#fbbf24] rounded-full rotate-[22deg] shadow-[0_0_6px_rgba(251,191,36,0.8)]" />
                  <span className="w-4 sm:w-5 h-1 bg-[#f59e0b] rounded-full shadow-[0_0_6px_rgba(245,158,11,0.8)]" />
                  <span className="w-3 sm:w-4 h-1 bg-[#fbbf24] rounded-full -rotate-[22deg] shadow-[0_0_6px_rgba(251,191,36,0.8)]" />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('recharge');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group relative flex-1 rounded-full bg-gradient-to-r from-[#ff2a85] via-[#c81478] to-[#ff7b00] p-2 sm:p-2.5 px-3.5 sm:px-6 border-[3px] border-[#ffd60a] shadow-[0_10px_28px_-4px_rgba(236,72,153,0.55),0_4px_0_0_#d97706,inset_0_2px_6px_rgba(255,255,255,0.45)] hover:shadow-[0_14px_34px_-4px_rgba(236,72,153,0.7),0_4px_0_0_#d97706,inset_0_2px_8px_rgba(255,255,255,0.6)] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_4px_12px_rgba(236,72,153,0.5)] transition-all duration-200 flex items-center justify-between gap-2.5 sm:gap-4 cursor-pointer overflow-hidden"
                >
                  {/* উপরের গ্লসি হাইলাইট */}
                  <div className="absolute top-0 left-6 right-6 h-1/2 bg-gradient-to-b from-white/25 to-transparent rounded-full pointer-events-none" />
                  {/* শাইন এফেক্ট */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />

                  {/* বাম: ৩ডি টিল্টেড নীল ওয়ালেট ও গোল্ডেন ৳ কয়েন */}
                  <div className="relative shrink-0 flex items-center justify-center -rotate-6 group-hover:rotate-0 group-hover:scale-105 transition-transform duration-300">
                    <svg className="w-13 h-12 sm:w-16 sm:h-14 drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]" viewBox="0 0 72 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Back Wallet Fold */}
                      <rect x="8" y="10" width="44" height="36" rx="9" fill="#1E3A8A" />
                      {/* Main Wallet Body */}
                      <rect x="6" y="14" width="46" height="38" rx="9" fill="url(#dashWallet3D)" stroke="#93C5FD" strokeWidth="1.5" />
                      {/* Glossy Top Edge */}
                      <path d="M8 20C8 16.6863 10.6863 14 14 14H44C47.3137 14 50 16.6863 50 20V23H8V20Z" fill="white" fillOpacity="0.18" />
                      {/* Stitching */}
                      <rect x="10" y="18" width="38" height="30" rx="6" stroke="#BFDBFE" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.6" />
                      {/* Clasp Strap */}
                      <rect x="34" y="27" width="21" height="14" rx="7" fill="url(#dashClasp3D)" stroke="#E0F2FE" strokeWidth="1.5" />
                      <circle cx="41" cy="34" r="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="0.8" />
                      {/* 3D Embossed Gold Taka Coin */}
                      <circle cx="53" cy="22" r="13.5" fill="url(#dashCoinRim)" />
                      <circle cx="53" cy="22" r="11.5" fill="url(#dashCoin3D)" stroke="#FEF9C3" strokeWidth="1.5" />
                      <text x="53" y="27" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="900" fontFamily="sans-serif">৳</text>
                      <defs>
                        <linearGradient id="dashWallet3D" x1="6" y1="14" x2="52" y2="52" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#60A5FA" />
                          <stop offset="0.5" stopColor="#2563EB" />
                          <stop offset="1" stopColor="#1E3A8A" />
                        </linearGradient>
                        <linearGradient id="dashClasp3D" x1="34" y1="27" x2="55" y2="41" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#38BDF8" />
                          <stop offset="1" stopColor="#1D4ED8" />
                        </linearGradient>
                        <linearGradient id="dashCoinRim" x1="40" y1="9" x2="66" y2="35" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FEF08A" />
                          <stop offset="1" stopColor="#B45309" />
                        </linearGradient>
                        <radialGradient id="dashCoin3D" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(49 18) rotate(45) scale(18)">
                          <stop stopColor="#FEF9C3" />
                          <stop offset="0.45" stopColor="#FACC15" />
                          <stop offset="1" stopColor="#D97706" />
                        </radialGradient>
                      </defs>
                    </svg>
                  </div>

                  {/* মাঝ: মূল টেক্সট */}
                  <div className="flex-1 text-center min-w-0 relative z-10">
                    <div className="text-2xl sm:text-[32px] font-black text-white tracking-wide drop-shadow-[0_3px_4px_rgba(0,0,0,0.45)] leading-tight">
                      রিচার্জ করুন
                    </div>
                    <div className="text-[11px] sm:text-sm font-bold text-[#fff3b0] mt-0.5 truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
                      এখনই আপনার অ্যাকাউন্টে টাকা যোগ করুন
                    </div>
                  </div>

                  {/* ডান: গ্লসি হলুদ বৃত্তে কালো অ্যারো */}
                  <div className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-b from-[#fde047] via-[#facc15] to-[#eab308] text-slate-900 flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(0,0,0,0.3),inset_0_2px_3px_rgba(255,255,255,0.7)] border-2 border-[#fef08a] group-hover:translate-x-0.5 transition-all">
                    <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[3.2]" />
                  </div>
                </button>

                {/* ডানপাশের হলুদ গ্লোয়িং স্পিড রে (Rays) */}
                <div className="flex flex-col gap-1.5 items-start shrink-0">
                  <span className="w-3 sm:w-4 h-1 bg-[#fbbf24] rounded-full -rotate-[22deg] shadow-[0_0_6px_rgba(251,191,36,0.8)]" />
                  <span className="w-4 sm:w-5 h-1 bg-[#f59e0b] rounded-full shadow-[0_0_6px_rgba(245,158,11,0.8)]" />
                  <span className="w-3 sm:w-4 h-1 bg-[#fbbf24] rounded-full rotate-[22deg] shadow-[0_0_6px_rgba(251,191,36,0.8)]" />
                </div>
              </div>

              {/* Account Tier Choice ("কোন অ্যাকাউন্টটি আপনার জন্য? 🤔") with integrated balances */}
              <TierCardsSection onOpenDetails={handleOpenTierModal} />

              {/* Service Categories Grid ("সেবার বিভাগসমূহ") */}
              <CategoryGrid onSelectCategory={(catId) => setSelectedCategory(catId)} />

              {/* Featured & Filtered Services Catalog */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-1 border-b border-emerald-200/60">
                  <h3 className="font-black text-base sm:text-lg text-slate-800 flex items-center gap-2">
                    <span>জনপ্রিয় ও জরুরি ডিজিটাল সেবাসমূহ</span>
                  </h3>
                  <span className="text-xs text-emerald-600 font-bold">
                    {selectedCategory === 'all' ? 'সকল সেবা' : selectedCategory}
                  </span>
                </div>
                <ServicesList onSelectService={(svc) => setSelectedServiceForOrder(svc)} />
              </div>

              {/* Trust Footer Strip */}
              <Footer />
            </div>
          )
        )}

        {/* View 1.5: Dedicated Recharge Page */}
        {activeTab === 'recharge' && (
          <div className="space-y-6">
            <RechargePage
              onBack={() => setActiveTab('dashboard')}
              onSelectTier={(tier) => {
                setSelectedTierView(tier);
                setIsRechargeEntry(true);
                setActiveTab('dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <Footer />
          </div>
        )}

        {/* View 2: Wallet & Finance Hub (Matching Image 2 in exact detail) */}
        {activeTab === 'wallet_hub' && (
          <div className="space-y-6">
            <WalletHubView />
            <Footer />
          </div>
        )}

        {/* View 3: Order Tracking & Digital Slips */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <OrderTrackingView />
            <Footer />
          </div>
        )}

        {/* View 4: Full Services Catalog */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <ServicesList onSelectService={(svc) => setSelectedServiceForOrder(svc)} />
            <Footer />
          </div>
        )}

        {/* View 5: Settings & Profile */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <SettingsProfileView onOpenTierModal={handleOpenTierModal} />
            <Footer />
          </div>
        )}

      </main>

      {/* Service Application Order Modal */}
      {selectedServiceForOrder && (
        <ServiceOrderModal
          service={selectedServiceForOrder}
          onClose={() => setSelectedServiceForOrder(null)}
          onOrderSuccess={() => {}}
        />
      )}


      {/* Login & Registration Modal (Neon DB Synced) */}
      <AuthModal
        isOpen={authModalState.isOpen}
        onClose={closeAuthModal}
        initialMode={authModalState.mode}
      />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

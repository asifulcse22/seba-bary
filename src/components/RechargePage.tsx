import React from 'react';
import { AccountTier } from '../types';
import {
  ArrowLeft,
  Home,
  User,
  Briefcase,
  Award,
  ArrowRight,
  ShieldCheck,
  Headphones,
  Flame,
} from 'lucide-react';
import { motion } from 'motion/react';

interface RechargePageProps {
  onBack: () => void;
  onSelectTier: (tier: AccountTier) => void;
}

interface RechargeOption {
  tier: AccountTier;
  title: string;
  price: string;
  description: string;
  popular?: boolean;
  icon: React.ReactNode;
  cardClass: string;
  iconBgClass: string;
  priceClass: string;
  buttonClass: string;
}

const RECHARGE_OPTIONS: RechargeOption[] = [
  {
    tier: 'personal',
    title: 'পার্সোনাল অ্যাকাউন্ট',
    price: '৳ 500',
    description: 'ক্লিক করলে Personal Account-এর সম্পূর্ণ প্যানেল খুলবে।',
    icon: <User className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-white" />,
    cardClass:
      'border-2 border-[#60a5fa] bg-gradient-to-br from-[#eef6ff] via-white to-[#e4f0ff] shadow-[0_6px_18px_-4px_rgba(37,99,235,0.16)] hover:border-[#2563eb] hover:shadow-[0_10px_25px_-4px_rgba(37,99,235,0.25)]',
    iconBgClass:
      'bg-gradient-to-br from-[#38bdf8] via-[#1d7dfa] to-[#1d4ed8] shadow-[0_6px_14px_rgba(29,125,250,0.38),inset_0_2px_4px_rgba(255,255,255,0.45)]',
    priceClass: 'bg-[#dbeafe] text-[#1e40af] border-[#93c5fd]/70',
    buttonClass:
      'bg-gradient-to-b from-[#2584ff] to-[#0b5ed7] hover:from-[#1d7dfa] hover:to-[#094db3] shadow-[0_4px_12px_rgba(16,112,235,0.35),inset_0_1px_2px_rgba(255,255,255,0.35)]',
  },
  {
    tier: 'business',
    title: 'বিজনেস অ্যাকাউন্ট',
    price: '৳ 1,450',
    description: 'ক্লিক করলে Business Account-এর সম্পূর্ণ প্যানেল খুলবে।',
    popular: true,
    icon: <Briefcase className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-white/25 stroke-[2.2]" />,
    cardClass:
      'border-2 border-[#34d399] bg-gradient-to-br from-[#ecfdf5] via-white to-[#dcfce7] shadow-[0_6px_18px_-4px_rgba(16,185,129,0.18)] hover:border-[#059669] hover:shadow-[0_10px_25px_-4px_rgba(16,185,129,0.28)]',
    iconBgClass:
      'bg-gradient-to-br from-[#34d399] via-[#10a352] to-[#047857] shadow-[0_6px_14px_rgba(16,163,82,0.38),inset_0_2px_4px_rgba(255,255,255,0.45)]',
    priceClass: 'bg-[#bbf7d0] text-[#14532d] border-[#6ee7b7]/80',
    buttonClass:
      'bg-gradient-to-b from-[#16b35b] to-[#0a7a3b] hover:from-[#10a352] hover:to-[#07632f] shadow-[0_4px_12px_rgba(13,148,72,0.35),inset_0_1px_2px_rgba(255,255,255,0.35)]',
  },
  {
    tier: 'sub_admin',
    title: 'Sub Admin Panel',
    price: '৳ 2,950',
    description: 'ক্লিক করলে Sub Admin Panel-এর সম্পূর্ণ প্যানেল খুলবে।',
    icon: <Award className="w-7 h-7 sm:w-8 sm:h-8 text-[#fde047] stroke-[2.4] drop-shadow-xs" />,
    cardClass:
      'border-2 border-[#c084fc] bg-gradient-to-br from-[#f5f3ff] via-white to-[#ede9fe] shadow-[0_6px_18px_-4px_rgba(139,44,245,0.16)] hover:border-[#9333ea] hover:shadow-[0_10px_25px_-4px_rgba(139,44,245,0.26)]',
    iconBgClass:
      'bg-gradient-to-br from-[#a855f7] via-[#8b2cf5] to-[#6b21a8] shadow-[0_6px_14px_rgba(139,44,245,0.38),inset_0_2px_4px_rgba(255,255,255,0.45)]',
    priceClass: 'bg-[#e9d5ff] text-[#581c87] border-[#c084fc]/70',
    buttonClass:
      'bg-gradient-to-b from-[#9333ea] to-[#6814c7] hover:from-[#7c1ce6] hover:to-[#5810aa] shadow-[0_4px_12px_rgba(124,28,230,0.35),inset_0_1px_2px_rgba(255,255,255,0.35)]',
  },
];

export const RechargePage: React.FC<RechargePageProps> = ({ onBack, onSelectTier }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-4 sm:space-y-5 pb-4">
      {/* ১. ক্লিন টপ হেডার বার (ব্যাক বাটন + টাইটেল + হোম বাটন) */}
      <div className="flex items-center justify-between px-1 py-1.5 border-b border-slate-200/80">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-[#dcfce7] hover:bg-[#bbf7d0] active:scale-95 text-[#15803d] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
            title="ড্যাশবোর্ডে ফিরে যান"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          <h2 className="text-xl sm:text-2xl font-black text-[#0f172a] tracking-tight">
            রিচার্জ করুন
          </h2>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#0f172a] flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-2xs"
          title="হোমে যান"
        >
          <Home className="w-5 h-5 stroke-[2.2]" />
        </button>
      </div>

      {/* ২. পার্পল হিরো ব্যানার কার্ড (৩ডি ওয়ালেট + গোল্ড কয়েন + কার্ভ গোল্ড সুইশ) */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#230e66] via-[#4c1d95] to-[#701a9c] text-white px-4 py-5 sm:px-7 sm:py-6 shadow-[0_14px_30px_-8px_rgba(76,29,149,0.5)]"
      >
        {/* রেডিয়াল স্পটলাইট */}
        <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-48 h-48 bg-violet-400/25 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -right-8 -top-8 w-44 h-44 bg-fuchsia-500/25 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3.5 sm:gap-6">
          {/* বাম: ৩ডি গ্লসি নীল ওয়ালেট + ৪টি গোল্ডেন ৳ কয়েন */}
          <div className="shrink-0">
            <svg className="w-28 h-24 sm:w-32 sm:h-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)]" viewBox="0 0 132 114" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Golden Sparkles */}
              <path d="M18 20L20 13L22 20L29 22L22 24L20 31L18 24L11 22L18 20Z" fill="#FDE047" />
              <path d="M107 16L108.5 11L110 16L115 17.5L110 19L108.5 24L107 19L102 17.5L107 16Z" fill="#FDE047" />
              <circle cx="15" cy="70" r="2.5" fill="#FDE047" opacity="0.9" />
              <circle cx="96" cy="28" r="2" fill="#FEF08A" opacity="0.8" />

              {/* Top Peeking 3D Coins */}
              <g transform="rotate(-10 46 34)">
                <circle cx="46" cy="34" r="14" fill="url(#heroCoinRim)" />
                <circle cx="46" cy="34" r="11.5" fill="url(#heroCoinGrad)" stroke="#FEF9C3" strokeWidth="1.2" />
                <text x="46" y="39" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="900">৳</text>
              </g>

              <g transform="rotate(4 66 26)">
                <circle cx="66" cy="26" r="15" fill="url(#heroCoinRim)" />
                <circle cx="66" cy="26" r="12.5" fill="url(#heroCoinGrad)" stroke="#FEF9C3" strokeWidth="1.2" />
                <text x="66" y="31" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="900">৳</text>
              </g>

              <g transform="rotate(14 84 35)">
                <circle cx="84" cy="35" r="13" fill="url(#heroCoinRim)" />
                <circle cx="84" cy="35" r="10.5" fill="url(#heroCoinGrad)" stroke="#FEF9C3" strokeWidth="1.2" />
                <text x="84" y="40" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="900">৳</text>
              </g>

              {/* Wallet Back Shadow & Interior */}
              <rect x="24" y="35" width="68" height="52" rx="12" fill="#1E3A8A" />
              {/* Wallet Body */}
              <rect x="20" y="39" width="70" height="52" rx="12" fill="url(#heroWalletGrad)" stroke="#93C5FD" strokeWidth="1.8" />
              {/* Glossy Sheen */}
              <path d="M22 49C22 43.4772 26.4772 39 32 39H78C83.5228 39 88 43.4772 88 49V53H22V49Z" fill="white" fillOpacity="0.16" />
              {/* Leather Stitching */}
              <rect x="25" y="44" width="60" height="42" rx="8.5" stroke="#BFDBFE" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.55" />
              {/* Clasp Flap */}
              <rect x="66" y="56" width="28" height="17" rx="8.5" fill="url(#heroClaspGrad)" stroke="#E0F2FE" strokeWidth="1.5" />
              <circle cx="75" cy="64.5" r="3.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="0.8" />

              {/* Big Front 3D Golden Taka Coin */}
              <circle cx="95" cy="81" r="22" fill="url(#heroCoinRim)" />
              <circle cx="95" cy="81" r="19" fill="url(#heroCoinGrad)" stroke="#FEF9C3" strokeWidth="2" />
              <circle cx="95" cy="81" r="15" stroke="#B45309" strokeWidth="1" strokeOpacity="0.35" />
              <text x="95" y="88.5" textAnchor="middle" fill="#92400E" fontSize="23" fontWeight="900">৳</text>

              <defs>
                <linearGradient id="heroWalletGrad" x1="20" y1="39" x2="90" y2="91" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#60A5FA" />
                  <stop offset="0.45" stopColor="#2563EB" />
                  <stop offset="1" stopColor="#1E3A8A" />
                </linearGradient>
                <linearGradient id="heroClaspGrad" x1="66" y1="56" x2="94" y2="73" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38BDF8" />
                  <stop offset="1" stopColor="#1D4ED8" />
                </linearGradient>
                <linearGradient id="heroCoinRim" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#FEF08A" />
                  <stop offset="1" stopColor="#B45309" />
                </linearGradient>
                <radialGradient id="heroCoinGrad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(88 73) rotate(45) scale(30)">
                  <stop stopColor="#FEF9C3" />
                  <stop offset="0.45" stopColor="#FACC15" />
                  <stop offset="1" stopColor="#D97706" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          {/* ডান: হেডিং, সাবটাইটেল ও কার্ভড গোল্ডেন সুইশ */}
          <div className="flex-1 min-w-0 text-center sm:text-left">
            <h1 className="text-lg sm:text-2xl font-black leading-snug tracking-tight text-white drop-shadow-sm">
              আপনার পছন্দের
              <span className="block text-[#ffd60a] text-xl sm:text-[26px] mt-0.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
                অ্যাকাউন্টে রিচার্জ করুন
              </span>
            </h1>
            <p className="text-[11px] sm:text-sm font-semibold text-purple-100 mt-1.5">
              সহজ, দ্রুত এবং নিরাপদ পেমেন্ট পদ্ধতি!
            </p>
            {/* Curved Golden Swoosh SVG */}
            <svg className="w-4/5 sm:w-3/4 h-3 mt-1.5 mx-auto sm:mx-0" viewBox="0 0 220 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 10C65 2 145 2 218 8" stroke="url(#swooshGrad)" strokeWidth="2.5" strokeLinecap="round" />
              <defs>
                <linearGradient id="swooshGrad" x1="2" y1="10" x2="218" y2="8" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FDE047" stopOpacity="0.1" />
                  <stop offset="0.45" stopColor="#FACC15" />
                  <stop offset="1" stopColor="#F59E0B" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </motion.div>

      {/* ৩. ৩টি অ্যাকাউন্ট রিচার্জ কার্ড */}
      <div className="space-y-4 pt-1.5">
        {RECHARGE_OPTIONS.map((item, idx) => (
          <motion.div
            key={item.tier}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onSelectTier(item.tier)}
            className={`relative rounded-2xl px-3.5 py-4 sm:px-5 sm:py-4.5 transition-all duration-200 cursor-pointer group ${item.cardClass}`}
          >
            {/* জনপ্রিয় ব্যাজ (Business-এর বর্ডার এর উপর বামপাশে) */}
            {item.popular && (
              <div className="absolute -top-3.5 left-3.5 sm:left-5 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white text-[11px] font-black shadow-md flex items-center gap-1 border border-white">
                <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                <span>সবচেয়ে জনপ্রিয়</span>
              </div>
            )}

            <div className="flex items-center justify-between gap-2.5 sm:gap-4">
              {/* বাম: ৩ডি গ্লসি সার্কুলার আইকন + অ্যাকাউন্ট তথ্য */}
              <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform ${item.iconBgClass}`}
                >
                  {item.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] sm:text-lg font-black text-[#0f172a] leading-tight">
                    {item.title}
                  </h3>
                  <div className="mt-1">
                    <span
                      className={`inline-block px-3.5 py-0.5 rounded-full border font-black text-sm sm:text-base ${item.priceClass}`}
                    >
                      {item.price}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-[13px] font-medium text-slate-600 mt-1.5 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* ডান: ৩ডি গ্লসি রিচার্জ করুন বাটন */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTier(item.tier);
                }}
                className={`shrink-0 px-3.5 sm:px-5 py-2.5 rounded-full text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 group-hover:scale-105 active:scale-95 transition-all cursor-pointer ${item.buttonClass}`}
              >
                <span>রিচার্জ করুন</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ৪. নিচের ট্রাস্ট ও সাপোর্ট বার */}
      <div className="rounded-2xl bg-gradient-to-r from-[#ecfdf5] via-[#f0fdf4] to-[#ecfdf5] border border-[#a7f3d0] py-3.5 px-4 flex items-center justify-center gap-4 sm:gap-8 shadow-xs">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0f172a]">
          <ShieldCheck className="w-5 h-5 text-[#16a34a] fill-[#16a34a]/20 shrink-0" />
          <span>নিরাপদ ও নির্ভরযোগ্য সেবা</span>
        </div>
        <div className="h-5 w-[1.5px] bg-[#86efac]" />
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0f172a]">
          <Headphones className="w-5 h-5 text-[#16a34a] shrink-0" />
          <span>২৪/৭ সাপোর্ট</span>
        </div>
      </div>
    </div>
  );
};

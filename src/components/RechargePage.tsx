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
  Sparkles,
  Wallet,
} from 'lucide-react';

interface RechargePageProps {
  onBack: () => void;
  onSelectTier: (tier: AccountTier) => void;
}

const RECHARGE_OPTIONS = [
  {
    tier: 'personal' as AccountTier,
    title: 'পার্সোনাল অ্যাকাউন্ট',
    price: '৳ ৫০০',
    description: 'ব্যক্তিগত প্রয়োজনের ডিজিটাল সেবা ব্যবহার করুন।',
    icon: <User className="h-6 w-6 sm:h-7 sm:w-7 text-white stroke-[2.4]" />,
    cardClass: 'border border-blue-200 bg-gradient-to-r from-white via-white to-blue-50/90 hover:border-blue-300',
    iconBgClass: 'bg-gradient-to-br from-sky-500 to-blue-700 ring-4 ring-blue-100',
    priceClass: 'bg-blue-50 text-blue-800 border-blue-200',
    buttonClass: 'bg-gradient-to-r from-blue-700 to-indigo-600 hover:from-blue-800 hover:to-indigo-700',
  },
  {
    tier: 'business' as AccountTier,
    title: 'বিজনেস অ্যাকাউন্ট',
    price: '৳ ১,৪৫০',
    description: 'নিজের পাশাপাশি গ্রাহকদের সেবা দিয়ে আয়ের সুযোগ।',
    popular: true,
    icon: <Briefcase className="h-6 w-6 sm:h-7 sm:w-7 text-white stroke-[2.2]" />,
    cardClass: 'border border-emerald-200 bg-gradient-to-r from-white via-white to-emerald-50/90 hover:border-emerald-300',
    iconBgClass: 'bg-gradient-to-br from-emerald-500 to-green-700 ring-4 ring-emerald-100',
    priceClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    buttonClass: 'bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700',
  },
  {
    tier: 'sub_admin' as AccountTier,
    title: 'Sub Admin Panel',
    price: '৳ ২,৯৫০',
    description: 'রিসেলার ও সেবা-উদ্যোক্তাদের জন্য বিশেষ সুবিধা।',
    recommended: true,
    icon: <Award className="h-6 w-6 sm:h-7 sm:w-7 text-amber-200 stroke-[2.2]" />,
    cardClass: 'border border-violet-200 bg-gradient-to-r from-white via-white to-violet-50/90 hover:border-violet-300',
    iconBgClass: 'bg-gradient-to-br from-violet-600 to-purple-800 ring-4 ring-violet-100',
    priceClass: 'bg-violet-50 text-violet-900 border-violet-200',
    buttonClass: 'bg-gradient-to-r from-violet-700 to-purple-700 hover:from-violet-800 hover:to-purple-800',
  },
];

export const RechargePage: React.FC<RechargePageProps> = ({ onBack, onSelectTier }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-5 sm:space-y-6 pb-5">
      {/* টপ হেডার বার */}
      <div className="flex items-center justify-between px-1 py-1.5 border-b border-emerald-200/80">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="পেছনে যান"
            className="w-10 h-10 rounded-full bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center cursor-pointer shadow-sm transition-colors"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">রিচার্জ করুন</h2>
        </div>
        <button
          type="button"
          onClick={onBack}
          aria-label="হোমে ফিরুন"
          className="w-10 h-10 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
        >
          <Home className="w-5 h-5" />
        </button>
      </div>

      {/* হিরো ব্যানার */}
      <div className="relative isolate overflow-hidden rounded-2xl border border-violet-300/30 bg-gradient-to-br from-[#160b46] via-[#3b167f] to-[#701ac2] px-4 py-4 text-white shadow-lg sm:rounded-3xl sm:px-6 sm:py-5">
        <div className="pointer-events-none absolute -right-8 -top-10 -z-10 h-36 w-36 rounded-full bg-fuchsia-400/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 -z-10 h-28 w-28 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="relative z-10 flex items-center gap-3 sm:gap-4">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-200/50 bg-gradient-to-br from-amber-300/30 to-orange-500/20 shadow-[inset_0_1px_8px_rgba(255,255,255,0.2)] sm:h-[68px] sm:w-[68px]">
            <Wallet className="h-7 w-7 text-amber-300 drop-shadow-md sm:h-8 sm:w-8" aria-hidden="true" />
            <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#40147e] bg-gradient-to-b from-amber-200 to-amber-500 text-xs font-black text-amber-950 shadow-md">৳</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 inline-flex items-center gap-1.5 text-[10px] font-bold text-violet-100 sm:text-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> নিরাপদ ও দ্রুত পেমেন্ট
            </div>
            <h1 className="text-[17px] font-black leading-snug sm:text-2xl">
              আপনার পছন্দের অ্যাকাউন্টে
              <span className="block text-amber-300">রিচার্জ করুন</span>
            </h1>
            <p className="mt-1 text-[11px] font-medium leading-snug text-violet-100 sm:text-sm">
              নিচের তালিকা থেকে অ্যাকাউন্ট বেছে নিন।
            </p>
          </div>
        </div>
      </div>

      {/* ৩টি অ্যাকাউন্ট রিচার্জ কার্ড */}
      <div className="space-y-3.5 pt-1.5 sm:space-y-4">
        {RECHARGE_OPTIONS.map((item) => (
          <div
            key={item.tier}
            onClick={() => onSelectTier(item.tier)}
            className={`group relative rounded-[20px] border-l-4 p-3 pt-5 shadow-[0_6px_18px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.11)] sm:rounded-[22px] sm:p-4 sm:pt-5 ${item.tier === 'personal' ? 'border-l-blue-500' : item.tier === 'business' ? 'border-l-emerald-500' : 'border-l-violet-500'} ${item.cardClass}`}
          >
            {item.popular && (
              <div className="absolute -top-2.5 left-3 flex items-center gap-1 rounded-full border border-white bg-gradient-to-r from-emerald-700 to-green-600 px-2.5 py-0.5 text-[10px] font-black text-white shadow-[0_4px_10px_rgba(5,150,105,0.25)] sm:-top-3 sm:left-4 sm:gap-1.5 sm:px-3.5 sm:py-1 sm:text-xs">
                <Flame className="h-3 w-3 fill-amber-300 text-amber-300 sm:h-3.5 sm:w-3.5" />
                <span>সবচেয়ে জনপ্রিয়</span>
              </div>
            )}
            {item.recommended && (
              <div className="absolute -top-2.5 left-3 flex items-center gap-1 rounded-full border border-white bg-gradient-to-r from-violet-800 to-purple-600 px-2.5 py-0.5 text-[10px] font-black text-white shadow-[0_4px_10px_rgba(109,40,217,0.25)] sm:-top-3 sm:left-4 sm:gap-1.5 sm:px-3.5 sm:py-1 sm:text-xs">
                <Sparkles className="h-3 w-3 fill-yellow-300 text-yellow-300 sm:h-3.5 sm:w-3.5" />
                <span>Recommended</span>
              </div>
            )}

            <div className="mt-1 flex items-center gap-2 sm:gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] shadow-md sm:h-14 sm:w-14 sm:rounded-2xl ${item.iconBgClass}`}>
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-extrabold leading-snug text-slate-900 sm:text-base">{item.title}</h3>
                  <div className="mt-1">
                    <span className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-black text-[15px] shadow-sm sm:rounded-xl sm:px-3 sm:py-1 sm:text-base ${item.priceClass}`}>
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-medium leading-snug text-slate-600 sm:text-xs sm:leading-relaxed">{item.description}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTier(item.tier);
                }}
                className={`flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-extrabold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs ${item.buttonClass} ${item.tier === 'personal' ? 'focus-visible:ring-blue-500' : item.tier === 'business' ? 'focus-visible:ring-emerald-500' : 'focus-visible:ring-violet-500'}`}
              >
                <span className="whitespace-nowrap">রিচার্জ করুন</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ট্রাস্ট বার */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-emerald-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          <span>নিরাপদ পেমেন্ট</span>
        </div>
        <div className="hidden h-5 w-px bg-emerald-200 sm:block" />
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <Headphones className="h-5 w-5 text-emerald-600" />
          <span>২৪/৭ সাপোর্ট</span>
        </div>
      </div>
    </div>
  );
};
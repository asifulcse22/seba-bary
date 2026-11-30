import React, { useState, useEffect } from 'react';
import { AccountTier } from '../types';
import { useApp } from '../context/AppContext';
import {
  X,
  Wallet,
  Copy,
  Check,
  CheckCircle2,
  Info,
  Smartphone,
  Hash,
  ShieldCheck,
  ChevronsRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TierRechargeModalProps {
  isOpen: boolean;
  tier: AccountTier;
  onClose: () => void;
}

export const TierRechargeModal: React.FC<TierRechargeModalProps> = ({
  isOpen,
  tier,
  onClose,
}) => {
  const { addBalance, showToast } = useApp();

  const defaultAmount = tier === 'personal' ? '500' : tier === 'business' ? '1450' : '2950';

  const [method, setMethod] = useState<'bKash' | 'Nagad'>('bKash');
  const [senderPhone, setSenderPhone] = useState('');
  const [trxId, setTrxId] = useState('');
  const [amount, setAmount] = useState(defaultAmount);
  const [copiedMethod, setCopiedMethod] = useState<'bKash' | 'Nagad' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setAmount(tier === 'personal' ? '500' : tier === 'business' ? '1450' : '2950');
      setErrorMsg(null);
    }
  }, [isOpen, tier]);

  const bkashNumber = '01603054567';
  const nagadNumber = '01350084236';

  const tierLabel =
    tier === 'personal'
      ? 'পার্সোনাল ওয়ালেটে জমা দিন'
      : tier === 'business'
      ? 'বিজনেস ওয়ালেটে জমা দিন'
      : 'সাব-অ্যাডমিন ওয়ালেটে জমা দিন';

  const handleCopy = async (e: React.MouseEvent, targetMethod: 'bKash' | 'Nagad', num: string) => {
    e.stopPropagation();
    const rawDigits = num.replace(/[^0-9]/g, '');
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(rawDigits);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = rawDigits;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        // ignore
      }
    }
    setCopiedMethod(targetMethod);
    showToast(`${targetMethod === 'bKash' ? 'বিকাশ' : 'নগদ'} নাম্বার কপি হয়েছে: ${rawDigits}`);
    setTimeout(() => setCopiedMethod(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const numAmount = parseFloat(amount);
    if (!senderPhone.trim() || senderPhone.trim().length < 11) {
      setErrorMsg('সঠিক ১১ সংখ্যার প্রেরকের মোবাইল নম্বর দিন।');
      return;
    }
    if (!trxId.trim() || trxId.trim().length < 4) {
      setErrorMsg('সঠিক ট্রানজেকশন আইডি (TrxID) লিখুন।');
      return;
    }
    if (!numAmount || numAmount < 50) {
      setErrorMsg('সর্বনিম্ন রিচার্জ পরিমাণ ৳৫০।');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await addBalance(numAmount, method, trxId.trim(), senderPhone.trim(), tier);
      if (res.success) {
        showToast('পেমেন্ট ভেরিফিকেশনের জন্য সফলভাবে জমা হয়েছে!');
        setSenderPhone('');
        setTrxId('');
        onClose();
      } else {
        setErrorMsg(res.message || 'পেমেন্ট জমা দিতে সমস্যা হয়েছে।');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'সার্ভারে যোগাযোগ করতে সমস্যা হয়েছে।');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[420px] bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-200 my-auto flex flex-col"
        >
          {/* ১. সবুজ হেডার বার (কমপ্যাক্ট ও সলিড সাদা × বাটন) */}
          <div className="bg-gradient-to-r from-[#048a54] via-[#059669] to-[#10b981] px-4 py-2.5 sm:py-3 text-white flex items-center justify-between gap-2.5 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-white text-[#059669] flex items-center justify-center shrink-0 shadow-sm">
                <Wallet className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-black leading-tight tracking-tight">
                  রিচার্জ করুন
                </h3>
                <p className="text-[10.5px] sm:text-[11px] font-medium text-emerald-50 truncate">
                  আপনার পছন্দের পেমেন্ট মাধ্যম নির্বাচন করুন
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-white hover:bg-emerald-50 text-[#059669] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 shrink-0 cursor-pointer shadow-sm"
              title="বন্ধ করুন"
            >
              <X className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

          {/* ২. কমপ্যাক্ট মডাল বডি (স্ক্রল ছাড়াই পুরোটা দেখাবে) */}
          <div className="p-3 sm:p-4 space-y-2.5">
            {/* পেমেন্ট মেথড কার্ড (bKash ও Nagad) */}
            <div className="grid grid-cols-2 gap-2.5">
              {/* bKash Card */}
              <div
                onClick={() => setMethod('bKash')}
                className={`relative rounded-2xl p-2 sm:p-2.5 transition-all cursor-pointer flex flex-col items-center text-center ${
                  method === 'bKash'
                    ? 'border-2 border-[#e2136e] bg-[#fdf2f8] shadow-xs'
                    : 'border border-slate-200 bg-white hover:border-pink-300'
                }`}
              >
                {method === 'bKash' && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#e2136e] text-white flex items-center justify-center shadow-2xs">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}

                <div className="flex items-center gap-1.5">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 36 36" fill="none">
                    <path d="M18 4L28 14L19 20L18 4Z" fill="#E2136E" />
                    <path d="M18 4L19 20L9 15L18 4Z" fill="#C1125F" />
                    <path d="M19 20L28 14L23 30L19 20Z" fill="#9E0C4D" />
                    <path d="M9 15L19 20L13 31L9 15Z" fill="#E2136E" />
                  </svg>
                  <span className="font-black text-sm text-slate-900">bKash</span>
                </div>
                <span className="text-[10.5px] font-bold text-slate-700 leading-tight">বিকাশ</span>

                <div className="mt-1.5 w-full flex items-center justify-between gap-1 px-2 py-1 rounded-full bg-pink-100/80 border border-pink-200/80">
                  <span className="font-mono font-black text-[11px] text-slate-900 tracking-tight truncate pl-0.5">
                    {bkashNumber}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, 'bKash', bkashNumber)}
                    className="p-0.5 rounded-full hover:bg-pink-200/70 text-slate-700 shrink-0 cursor-pointer"
                    title="নাম্বার কপি করুন"
                  >
                    {copiedMethod === 'bKash' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Nagad Card */}
              <div
                onClick={() => setMethod('Nagad')}
                className={`relative rounded-2xl p-2 sm:p-2.5 transition-all cursor-pointer flex flex-col items-center text-center ${
                  method === 'Nagad'
                    ? 'border-2 border-[#f26522] bg-[#fff7ed] shadow-xs'
                    : 'border border-amber-200/80 bg-[#fffaf3] hover:border-orange-300'
                }`}
              >
                {method === 'Nagad' && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#f26522] text-white flex items-center justify-center shadow-2xs">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}

                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-tr from-[#ed1c24] to-[#f7941d] flex items-center justify-center text-white font-black text-[11px] shadow-2xs">
                    ন
                  </div>
                  <span className="font-black text-sm text-[#d84315]">নগদ</span>
                </div>
                <span className="text-[10.5px] font-bold text-slate-700 leading-tight">নগদ</span>

                <div className="mt-1.5 w-full flex items-center justify-between gap-1 px-2 py-1 rounded-full bg-amber-100/70 border border-amber-200/80">
                  <span className="font-mono font-black text-[11px] text-slate-900 tracking-tight truncate pl-0.5">
                    {nagadNumber}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, 'Nagad', nagadNumber)}
                    className="p-0.5 rounded-full hover:bg-amber-200/70 text-slate-700 shrink-0 cursor-pointer"
                    title="নাম্বার কপি করুন"
                  >
                    {copiedMethod === 'Nagad' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* পেমেন্ট করার নিয়ম (৩ ধাপ কমপ্যাক্ট) */}
            <div className="rounded-2xl bg-[#ecfdf5] border border-[#a7f3d0] px-2.5 py-2 text-center space-y-1.5">
              <div className="inline-flex items-center gap-1 text-[11px] font-black text-[#065f46]">
                <Info className="w-3.5 h-3.5 text-[#059669]" />
                <span>পেমেন্ট করার নিয়ম</span>
              </div>

              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-0.5 text-[9.5px] sm:text-[10px] font-bold text-slate-800">
                <div className="flex flex-col items-center gap-0.5">
                  <span className="w-4 h-4 rounded-full bg-[#059669] text-white text-[9px] font-black flex items-center justify-center">
                    ১
                  </span>
                  <span className="leading-tight">নম্বরে Send Money করুন</span>
                </div>

                <ChevronsRight className="w-3.5 h-3.5 text-[#10b981] shrink-0" />

                <div className="flex flex-col items-center gap-0.5">
                  <span className="w-4 h-4 rounded-full bg-[#059669] text-white text-[9px] font-black flex items-center justify-center">
                    ২
                  </span>
                  <span className="leading-tight">Transaction ID দিয়ে দিন</span>
                </div>

                <ChevronsRight className="w-3.5 h-3.5 text-[#10b981] shrink-0" />

                <div className="flex flex-col items-center gap-0.5">
                  <span className="w-4 h-4 rounded-full bg-[#059669] text-white text-[9px] font-black flex items-center justify-center">
                    ৩
                  </span>
                  <span className="leading-tight">কত টাকা পাঠিয়েছেন লিখুন</span>
                </div>
              </div>
            </div>

            {/* এরর মেসেজ */}
            {errorMsg && (
              <div className="p-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[11px] font-bold text-center">
                {errorMsg}
              </div>
            )}

            {/* ফর্ম ইনপুট (স্লিক রাউন্ডেড পিল স্টাইল) */}
            <form onSubmit={handleSubmit} className="space-y-2">
              {/* প্রেরকের মোবাইল নম্বর */}
              <div className="space-y-0.5">
                <label className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800 px-1">
                  <Smartphone className="w-3.5 h-3.5 text-slate-600" />
                  <span>প্রেরকের মোবাইল নম্বর</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="01XXXXXXXXX"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  className="w-full px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50/80 focus:bg-white focus:border-[#059669] focus:ring-2 focus:ring-emerald-100 outline-none text-xs sm:text-sm font-semibold text-slate-900"
                />
              </div>

              {/* ট্রানজেকশন আইডি */}
              <div className="space-y-0.5">
                <label className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800 px-1">
                  <Hash className="w-3.5 h-3.5 text-[#059669]" />
                  <span>ট্রানজেকশন আইডি (TrxID)</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: BK9A72LK19"
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                  className="w-full px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50/80 focus:bg-white focus:border-[#059669] focus:ring-2 focus:ring-emerald-100 outline-none text-xs sm:text-sm font-mono font-bold uppercase text-slate-900"
                />
              </div>

              {/* কত টাকা পাঠিয়েছেন */}
              <div className="space-y-0.5">
                <label className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800 px-1">
                  <span className="text-xs">💰</span>
                  <span>কত টাকা পাঠিয়েছেন?</span>
                </label>
                <input
                  type="number"
                  min={50}
                  required
                  placeholder={`যেমন: ${defaultAmount}`}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50/80 focus:bg-white focus:border-[#059669] focus:ring-2 focus:ring-emerald-100 outline-none text-xs sm:text-sm font-black text-slate-900"
                />
              </div>

              {/* সাবমিট বাটন */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1 py-2.5 rounded-full bg-gradient-to-r from-[#048a54] via-[#059669] to-[#10b981] hover:from-[#037547] hover:to-[#059669] text-white font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/25 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-70"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isSubmitting ? 'পেমেন্ট যাচাই হচ্ছে...' : tierLabel}</span>
              </button>
            </form>

            {/* নিচের সুরক্ষা নোট */}
            <div className="rounded-full bg-[#ecfdf5] border border-[#a7f3d0] py-1.5 px-3 flex items-center justify-center gap-1.5 text-[10.5px] font-bold text-[#065f46]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#059669] shrink-0" />
              <span>পেমেন্ট যাচাইয়ের পর আপনার ওয়ালেটে টাকা যোগ হবে</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

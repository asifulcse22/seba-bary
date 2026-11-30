
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
  Send,
  Banknote,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TierRechargeModalProps {
  isOpen: boolean;
  tier: AccountTier;
  onClose: () => void;
  presentation?: 'modal' | 'inline' | 'popover';
}

export const TierRechargeModal: React.FC<TierRechargeModalProps> = ({
  isOpen,
  tier,
  onClose,
  presentation = 'modal',
}) => {
  const { addBalance, showToast } = useApp();

  const getDefaultAmount = () =>
    tier === 'personal' ? '500' : tier === 'business' ? '1450' : '2950';

  const [method, setMethod] = useState<'bKash' | 'Nagad'>('bKash');
  const [senderPhone, setSenderPhone] = useState('');
  const [trxId, setTrxId] = useState('');
  const [amount, setAmount] = useState(getDefaultAmount());
  const [copiedMethod, setCopiedMethod] = useState<'bKash' | 'Nagad' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [popoverTop, setPopoverTop] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setAmount(getDefaultAmount());
      setErrorMsg(null);
    }
  }, [isOpen, tier]);

  useEffect(() => {
    if (!isOpen || presentation === 'inline' || presentation === 'popover') return;

    const scrollY = window.scrollY;
    const body = document.body;
    const root = document.documentElement;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    const previousRootOverflow = root.style.overflow;

    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    root.style.overflow = 'hidden';

    return () => {
      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.left = previousBodyStyles.left;
      body.style.right = previousBodyStyles.right;
      body.style.width = previousBodyStyles.width;
      body.style.overflow = previousBodyStyles.overflow;
      root.style.overflow = previousRootOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [isOpen, presentation]);

  useEffect(() => {
    if (!isOpen || presentation !== 'popover') return;

    const updatePopoverPosition = () => {
      const viewport = window.visualViewport;
      setPopoverTop(viewport ? viewport.offsetTop + viewport.height / 2 : window.innerHeight / 2);
    };

    updatePopoverPosition();
    window.addEventListener('scroll', updatePopoverPosition, { passive: true });
    window.addEventListener('resize', updatePopoverPosition, { passive: true });
    window.visualViewport?.addEventListener('scroll', updatePopoverPosition, { passive: true });
    window.visualViewport?.addEventListener('resize', updatePopoverPosition, { passive: true });

    return () => {
      window.removeEventListener('scroll', updatePopoverPosition);
      window.removeEventListener('resize', updatePopoverPosition);
      window.visualViewport?.removeEventListener('scroll', updatePopoverPosition);
      window.visualViewport?.removeEventListener('resize', updatePopoverPosition);
    };
  }, [isOpen, presentation]);

  const bkashNumber = '01603054567';
  const nagadNumber = '01923056778';

  const tierLabel =
    tier === 'personal'
      ? 'পার্সোনাল ওয়ালেটে জমা দিন'
      : tier === 'business'
      ? 'বিজনেস ওয়ালেটে জমা দিন'
      : 'সাব-অ্যাডমিন ওয়ালেটে জমা দিন';

  const handleCopy = async (
    e: React.MouseEvent,
    targetMethod: 'bKash' | 'Nagad',
    num: string
  ) => {
    e.stopPropagation();

    try {
      await navigator.clipboard.writeText(num);
      setCopiedMethod(targetMethod);
      showToast(
        `${targetMethod === 'bKash' ? 'বিকাশ' : 'নগদ'} নাম্বার কপি হয়েছে: ${num}`
      );
      setTimeout(() => setCopiedMethod(null), 2000);
    } catch {
      showToast('নাম্বার কপি করা যায়নি।');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const numAmount = Number(amount);

    if (!senderPhone.trim() || !/^01[0-9]{9}$/.test(senderPhone.trim())) {
      setErrorMsg('সঠিক ১১ সংখ্যার প্রেরকের মোবাইল নম্বর দিন।');
      return;
    }

    if (!trxId.trim() || trxId.trim().length < 4) {
      setErrorMsg('সঠিক ট্রানজেকশন আইডি (TrxID) লিখুন।');
      return;
    }

    if (!Number.isFinite(numAmount) || numAmount <= 0) {
      setErrorMsg('সঠিক টাকার পরিমাণ লিখুন।');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await addBalance(
        numAmount,
        method,
        trxId.trim(),
        senderPhone.trim(),
        tier
      );

      if (res.success) {
        showToast('পেমেন্ট ভেরিফিকেশনের জন্য সফলভাবে জমা হয়েছে!');
        setSenderPhone('');
        setTrxId('');
        onClose();
      } else {
        setErrorMsg(res.message || 'পেমেন্ট জমা দিতে সমস্যা হয়েছে।');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'সার্ভারে সমস্যা হয়েছে।');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const modalContent = (
    <AnimatePresence>
      <div
        className={presentation === 'inline'
          ? 'relative z-20 my-3 flex w-full justify-end px-1 sm:my-5 sm:px-4'
          : presentation === 'popover'
          ? 'pointer-events-none fixed left-0 right-0 z-[100] flex -translate-y-1/2 items-center justify-center bg-transparent p-2 sm:inset-0 sm:top-0 sm:translate-y-0 sm:p-4'
          : 'fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-2 backdrop-blur-sm sm:p-4'}
        style={presentation === 'popover' && popoverTop !== null ? { top: `${popoverTop}px` } : undefined}
        onClick={presentation === 'modal' ? onClose : undefined}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className={presentation === 'inline'
            ? 'relative ml-auto flex w-full max-w-[680px] flex-col overflow-hidden rounded-[24px] border-2 border-emerald-300 bg-white shadow-[0_20px_55px_-18px_rgba(5,150,105,0.38)] ring-4 ring-emerald-100/70 sm:rounded-[30px]'
            : presentation === 'popover'
            ? 'pointer-events-auto relative flex max-h-[88svh] w-full max-w-[680px] flex-col overflow-hidden rounded-[20px] border-2 border-emerald-300 bg-white shadow-[0_18px_48px_-14px_rgba(15,23,42,0.3)] sm:my-auto sm:max-h-[calc(100dvh-32px)] sm:rounded-[28px]'
            : 'relative my-auto flex max-h-[calc(100dvh-16px)] w-full max-w-[760px] flex-col overflow-hidden rounded-[24px] border-2 border-emerald-300 bg-white shadow-2xl sm:max-h-[calc(100dvh-32px)] sm:rounded-[30px]'}
        >
          {/* Green Header */}
          <div className="z-20 flex shrink-0 items-center justify-between gap-2 bg-gradient-to-r from-[#008c55] via-[#00a66a] to-[#00bd78] px-3 py-2 text-white sm:gap-3 sm:px-6 sm:py-3.5">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white/80 bg-white/15 sm:h-11 sm:w-11">
                <Wallet className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </div>
              <div>
                <h2 className="text-base font-black sm:text-xl">
                  রিচার্জ করুন
                </h2>
                <p className="mt-0.5 text-[9px] font-semibold leading-tight text-emerald-50 sm:text-xs">
                  আপনার পছন্দের পেমেন্ট মাধ্যম নির্বাচন করুন
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="পেমেন্ট পপ-আপ বন্ধ করুন"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#009b63] shadow-sm transition hover:bg-emerald-100 sm:h-10 sm:w-10"
            >
              <X className="h-5 w-5 stroke-[3]" />
            </button>
          </div>

          {/* Modal Body */}
          <div className={`min-h-0 space-y-2 bg-gradient-to-b from-emerald-50/60 via-white to-white p-2 sm:space-y-3.5 sm:p-4 ${presentation === 'popover' ? 'overflow-visible' : 'overflow-y-auto'}`}>

            {/* Payment Methods */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-3">

              {/* bKash */}
              <button
                type="button"
                onClick={() => setMethod('bKash')}
                className={`relative min-w-0 rounded-xl border-2 p-1.5 sm:rounded-2xl sm:p-3 flex flex-col items-center justify-center gap-0.5 transition-all ${
                  method === 'bKash'
                    ? 'border-[#e2136e] bg-[#fff0f7] shadow-sm'
                    : 'border-[#f5c6dc] bg-[#fff9fc] hover:border-pink-300'
                }`}
              >
                {method === 'bKash' && (
                  <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#e2136e] text-white">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </span>
                )}

                <div className="mt-0.5 flex items-center justify-center gap-1.5">
                  <img
                    src="/images/bkash-mark.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 object-contain sm:h-9 sm:w-9"
                  />
                  <span className="text-sm font-black text-[#e2136e] sm:text-xl">
                    bKash
                  </span>
                </div>

                <span className="text-xs font-bold text-slate-800 sm:text-base">
                  বিকাশ
                </span>

                <div className="mt-1 flex w-full items-center justify-between gap-1 rounded-full bg-[#fce1ee] px-2 py-1 sm:mt-1.5 sm:px-3 sm:py-1.5">
                  <span className="truncate font-mono text-[10px] font-bold text-slate-900 sm:text-sm">
                    {bkashNumber}
                  </span>
                  <span
                    role="button"
                    onClick={(e) => handleCopy(e, 'bKash', bkashNumber)}
                    aria-label="বিকাশ নম্বর কপি করুন"
                    className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm sm:h-7 sm:w-7"
                  >
                    {copiedMethod === 'bKash' ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-slate-700" />
                    )}
                  </span>
                </div>
              </button>

              {/* Nagad */}
              <button
                type="button"
                onClick={() => setMethod('Nagad')}
                className={`relative min-w-0 rounded-xl border-2 p-1.5 sm:rounded-2xl sm:p-3 flex flex-col items-center justify-center gap-0.5 transition-all ${
                  method === 'Nagad'
                    ? 'border-[#f26522] bg-[#fff4e7] shadow-sm'
                    : 'border-[#f5d9a0] bg-[#fffbf3] hover:border-orange-300'
                }`}
              >
                {method === 'Nagad' && (
                  <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#f26522] text-white">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </span>
                )}

                <div className="mt-0.5 flex items-center justify-center gap-1.5">
                  <img
                    src="/images/nagad-mark.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 object-contain sm:h-9 sm:w-9"
                  />
                  <span className="text-sm font-black text-[#e34b26] sm:text-xl">নগদ</span>
                </div>

                <span className="text-xs font-bold text-slate-800 sm:text-base">
                  নগদ
                </span>

                <div className="mt-1 flex w-full items-center justify-between gap-1 rounded-full bg-[#fff0d1] px-2 py-1 sm:mt-1.5 sm:px-3 sm:py-1.5">
                  <span className="truncate font-mono text-[10px] font-bold text-slate-900 sm:text-sm">
                    {nagadNumber}
                  </span>
                  <span
                    role="button"
                    onClick={(e) => handleCopy(e, 'Nagad', nagadNumber)}
                    aria-label="নগদ নম্বর কপি করুন"
                    className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm sm:h-7 sm:w-7"
                  >
                    {copiedMethod === 'Nagad' ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-slate-700" />
                    )}
                  </span>
                </div>
              </button>
            </div>

            {/* Payment Instructions */}
            <div className="rounded-xl border border-[#a7edca] bg-[#e5faef] p-1.5 sm:rounded-2xl sm:p-3">
              <div className="mb-1 flex items-center justify-center gap-1 sm:mb-2 sm:gap-1.5">
                <Info className="h-3 w-3 text-[#009b62] fill-[#009b62] stroke-white sm:h-4 sm:w-4" />
                <h3 className="text-xs font-black text-[#07844f] sm:text-base">
                  পেমেন্ট করার নিয়ম
                </h3>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#8bd9b2]">
                <div className="flex flex-col items-center gap-0.5 px-1 text-center">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#079b63] text-[10px] font-black text-white sm:h-5 sm:w-5 sm:text-xs">
                    1
                  </span>
                  <Send className="h-2.5 w-2.5 text-[#079b63] sm:h-3 sm:w-3" />
                  <p className="text-[9px] font-bold leading-tight text-slate-800 sm:text-xs">
                    নম্বরে টাকা পাঠান
                  </p>
                </div>

                <div className="flex flex-col items-center gap-0.5 px-1 text-center">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#079b63] text-[10px] font-black text-white sm:h-5 sm:w-5 sm:text-xs">
                    2
                  </span>
                  <Hash className="h-2.5 w-2.5 text-[#079b63] sm:h-3 sm:w-3" />
                  <p className="text-[9px] font-bold leading-tight text-slate-800 sm:text-xs">
                    TrxID লিখুন
                  </p>
                </div>

                <div className="flex flex-col items-center gap-0.5 px-1 text-center">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#079b63] text-[10px] font-black text-white sm:h-5 sm:w-5 sm:text-xs">
                    3
                  </span>
                  <Banknote className="h-2.5 w-2.5 text-[#079b63] sm:h-3 sm:w-3" />
                  <p className="text-[9px] font-bold leading-tight text-slate-800 sm:text-xs">
                    টাকার পরিমাণ লিখুন
                  </p>
                </div>
              </div>
            </div>

            {/* Error */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-bold text-center">
                {errorMsg}
              </div>
            )}

            {/* Payment Form */}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-x-2 gap-y-1.5 sm:gap-x-3 sm:gap-y-3">

              {/* Sender Phone */}
              <div>
                <label className="mb-0.5 flex items-center gap-1 text-[10px] font-extrabold leading-tight text-slate-800 sm:mb-1 sm:gap-1.5 sm:text-sm">
                  <Smartphone className="h-3 w-3 shrink-0 text-slate-700 sm:h-4 sm:w-4" />
                  প্রেরকের মোবাইল নম্বর
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={11}
                  required
                  placeholder="01XXXXXXXXX"
                  value={senderPhone}
                  onChange={(e) =>
                    setSenderPhone(e.target.value.replace(/\D/g, '').slice(0, 11))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-sm"
                />
              </div>

              {/* Transaction ID */}
              <div>
                <label className="mb-0.5 flex items-center gap-1 text-[10px] font-extrabold leading-tight text-slate-800 sm:mb-1 sm:gap-1.5 sm:text-sm">
                  <Hash className="h-3 w-3 shrink-0 text-emerald-600 sm:h-4 sm:w-4" />
                  ট্রানজেকশন আইডি (TrxID)
                </label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: BK9A72LK19"
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-mono font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-sm"
                />
              </div>

              {/* Amount */}
              <div>
                <label className="mb-0.5 flex items-center gap-1 text-[10px] font-extrabold leading-tight text-slate-800 sm:mb-1 sm:gap-1.5 sm:text-sm">
                  <Banknote className="h-3 w-3 shrink-0 text-amber-500 sm:h-4 sm:w-4" />
                  কত টাকা পাঠিয়েছেন?
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="যেমন: 1450"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-bold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-sm"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-0.5 flex w-full items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-[#009b62] via-[#00a96b] to-[#00b879] px-1.5 py-2 text-[10px] font-black leading-tight text-white shadow-md shadow-emerald-600/20 transition-all hover:from-[#008c55] hover:to-[#009b62] disabled:cursor-not-allowed disabled:opacity-60 sm:mt-0 sm:gap-2 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-sm sm:self-end"
              >
                {isSubmitting ? (
                  'প্রসেসিং হচ্ছে...'
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0 stroke-[2.5] sm:h-5 sm:w-5" />
                    {tierLabel}
                  </>
                )}
              </button>
            </form>

            {/* Verification Notice */}
            <div className="flex items-center justify-center gap-1 rounded-lg border border-[#c0f0d5] bg-[#e6fbef] px-2 py-1.5 sm:gap-1.5 sm:rounded-xl sm:px-3 sm:py-2">
              <ShieldCheck className="h-3 w-3 shrink-0 text-[#079b63] sm:h-4 sm:w-4" />
              <p className="text-[9px] font-bold text-slate-800 text-center sm:text-xs">
                পেমেন্ট যাচাইয়ের পর আপনার ওয়ালেটে টাকা যোগ হবে
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return presentation === 'inline'
    ? modalContent
    : createPortal(modalContent, document.body);
};

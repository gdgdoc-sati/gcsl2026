import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGift, FaShippingFast } from 'react-icons/fa';

const SHOW_DELAY_MS = 2000; // Appear 2 seconds after page visit
const VISIBLE_DURATION_MS = 7000; // Keep on screen for 7 seconds

export default function ProgramEndedPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const hideTimerRef = useRef(null);

  const handleClose = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setIsVisible(false);
  }, []);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsVisible(true);

      hideTimerRef.current = setTimeout(() => {
        setIsVisible(false);
        hideTimerRef.current = null;
      }, VISIBLE_DURATION_MS);
    }, SHOW_DELAY_MS);

    return () => {
      clearTimeout(showTimer);
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isVisible, handleClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-[350] flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-ended-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/90 dark:border-slate-700/80 shadow-2xl shadow-slate-900/20 dark:shadow-black/50 overflow-hidden relative"
          >
            {/* Google 4-color accent bar */}
            <div className="h-1.5 w-full flex">
              <span className="flex-1 bg-google-blue" />
              <span className="flex-1 bg-google-red" />
              <span className="flex-1 bg-google-yellow" />
              <span className="flex-1 bg-google-green" />
            </div>

            {/* Cross / Dismiss Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close announcement"
              title="Close"
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FaTimes size={15} />
            </button>

            <div className="px-6 pt-7 pb-6 sm:px-8 sm:pt-8 sm:pb-7 text-center">
              {/* Celebratory Icon */}
              <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-google-blue/15 via-google-yellow/15 to-google-green/15 border border-google-blue/20 flex items-center justify-center text-google-blue mb-4 shadow-sm">
                <FaGift size={24} />
              </div>

              {/* Status Eyebrow */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-google-green border border-emerald-200/70 dark:border-emerald-800/60 text-[11px] font-bold uppercase tracking-wider mb-3">
                <span>Program Concluded</span>
                <span aria-hidden="true">🎉</span>
              </div>

              {/* Title */}
              <h3
                id="program-ended-title"
                className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug"
              >
                The Google Learn with Communities Program Has Officially Ended
              </h3>

              {/* Body Copy */}
              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Congratulations to everyone! 🎉 Your swags will be delivered directly to your doorstep / delivery address.
              </p>

              {/* Swag Dispatch Footer */}
              <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-xs font-semibold text-google-blue">
                <FaShippingFast size={13} className="shrink-0" />
                <span>Stay tuned for more updates...</span>
              </div>
            </div>

            {/* 7-second countdown bar */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: VISIBLE_DURATION_MS / 1000, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-1 w-full bg-gradient-to-r from-google-blue via-google-green to-google-yellow"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

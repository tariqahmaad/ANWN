'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { TRANSLATIONS } from '@/lib/data';

type ToastLang = 'en' | 'fa' | 'ps';

interface ToastItem {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
  icon?: string;
}

interface ToastContextType {
  showToast: (message: string, type?: 'success' | 'info' | 'warning', icon?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({
  children,
  lang = 'en',
}: {
  children: React.ReactNode;
  /** Active site locale — localises the live region and dismiss labels. */
  lang?: ToastLang;
}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const reduceMotion = useReducedMotion();
  // One dismissal timer per toast id. Each id is removed when it fires (or when
  // the toast is dismissed by hand), so fired timers are not retained forever.
  const timers = useRef<Map<string, number>>(new Map());

  // The dictionary has a "Dismiss" key; it has no "notifications" key, so the
  // live-region label stays English rather than inventing a translation.
  const dismissLabel = TRANSLATIONS[lang].translationDismiss;

  // Every toast must be announced, not just painted (NFR-2). The live region
  // below is always mounted, so text added to it is read by screen readers.
  const showToast = useCallback(
    (message: string, type: 'success' | 'info' | 'warning' = 'success', icon?: string) => {
      const id =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, message, type, icon }]);
      const timer = window.setTimeout(() => {
        timers.current.delete(id);
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 5000);
      timers.current.set(id, timer);
    },
    []
  );

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((timer) => window.clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  const removeToast = (id: string) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timers.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="pointer-events-none fixed bottom-4 end-4 start-4 z-50 flex flex-col gap-2 sm:start-auto sm:end-6 sm:max-w-sm"
        aria-live="polite"
        aria-atomic="true"
        role="status"
        aria-label="Notifications"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-primary text-white shadow-2xl border border-secondary/40 backdrop-blur-md"
            >
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="material-symbols-outlined text-mint-soft text-xl shrink-0">
                  {toast.icon ||
                    (toast.type === 'success' ? 'check_circle' : toast.type === 'warning' ? 'warning' : 'info')}
                </span>
                <span className="text-xs font-semibold leading-snug">{toast.message}</span>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-primary-container transition-colors cursor-pointer"
                aria-label={dismissLabel}
                title={dismissLabel}
              >
                <span aria-hidden="true" className="material-symbols-outlined text-base">
                  close
                </span>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

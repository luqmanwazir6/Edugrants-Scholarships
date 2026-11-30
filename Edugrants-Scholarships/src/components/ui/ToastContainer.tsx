import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const iconMap = {
  success: <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />,
  info: <Info className="h-5 w-5 text-[#1D4ED8]" />,
  warning: <AlertCircle className="h-5 w-5 text-amber-500" />,
  error: <AlertCircle className="h-5 w-5 text-red-600" />,
};

export function ToastContainer() {
  const toasts = useAppStore((s) => s.toasts);
  const dismissToast = useAppStore((s) => s.dismissToast);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[60] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.12)]"
          >
            <div className="mt-0.5 shrink-0">
              {iconMap[toast.variant ?? 'info']}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#102A43]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 truncate text-xs text-[#334155]">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#102A43]"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

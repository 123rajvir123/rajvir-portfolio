import { AnimatePresence, motion } from 'framer-motion';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';
import { EASE_OUT } from '../utils/motion.js';

const ICONS = {
  success: CircleCheck,
  error: CircleAlert,
  info: Info,
};

/** Floating notification stack. Errors use role="alert", others role="status". */
export default function ToastViewport() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="toast-viewport">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type] || Info;
          return (
            <motion.div
              key={toast.id}
              layout
              className={`toast toast--${toast.type}`}
              role={toast.type === 'error' ? 'alert' : 'status'}
              initial={{ opacity: 0, y: 22, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <span className="toast__icon" aria-hidden="true">
                <Icon size={18} strokeWidth={2} />
              </span>
              <p className="toast__message">{toast.message}</p>
              <button
                type="button"
                className="toast__close"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

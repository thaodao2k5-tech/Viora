import React, { useEffect } from 'react';
import { Info, CheckCircle2, AlertCircle, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning';
  title?: string;
  message: string;
}

interface NoticeToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export const NoticeToast: React.FC<NoticeToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const icons = {
    info: <Info className="w-5 h-5 text-[#B62429] shrink-0" />,
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />,
  };

  const bgBorder = {
    info: 'bg-[#FFF8F3] border-[#EAE4DF] text-stone-800',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    warning: 'bg-amber-50 border-amber-200 text-amber-950',
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-md w-[90%] sm:w-auto shadow-xl rounded-xl transition-all animate-bounce-subtle"
    >
      <div
        className={`flex items-start gap-3 p-4 rounded-xl border ${bgBorder[toast.type]} shadow-lg backdrop-blur-md`}
      >
        {icons[toast.type]}
        <div className="flex-1 text-sm">
          {toast.title && <div className="font-semibold mb-0.5">{toast.title}</div>}
          <div className="text-stone-700 leading-relaxed">{toast.message}</div>
        </div>
        <button
          onClick={onClose}
          aria-label="Đóng thông báo"
          className="text-stone-400 hover:text-stone-700 transition-colors p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

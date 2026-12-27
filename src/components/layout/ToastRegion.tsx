'use client';

import { CheckCircle2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function ToastRegion() {
  const { toast, dismissToast, openCart } = useStore();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 w-[calc(100vw-2rem)] max-w-[360px] sm:right-6 sm:bottom-6"
    >
      <div className="kx-dialog-enter flex items-start gap-3 rounded-[4px] border border-[#272A30] bg-[#111214] p-3.5 text-[#F4F2EE] shadow-2xl">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-white">{toast.message}</p>
          {toast.detail ? (
            <p className="mt-0.5 text-[11px] text-[#A6A29B]">{toast.detail}</p>
          ) : null}
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openCart();
            }}
            className="mt-2 font-mono text-[11px] font-semibold text-[#F4F2EE] underline underline-offset-4 hover:text-[#FCA5A5]"
          >
            Ver bolsa
          </button>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Cerrar notificación"
          className="p-0.5 text-[#A6A29B] hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

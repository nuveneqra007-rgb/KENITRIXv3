'use client';

import { Check, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function ToastRegion() {
  const { toast, dismissToast, openCart } = useStore();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 z-50 w-[calc(100vw-2rem)] max-w-[340px] sm:right-6"
    >
      <div className="kx-dialog-enter flex items-start gap-3 rounded-[4px] border border-[#262624] bg-[#0E0E0E] p-3.5 text-white shadow-2xl">
        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[#0E0E0E]">
          <Check className="h-3 w-3" strokeWidth={2.5} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-white">{toast.message}</p>
          {toast.detail ? (
            <p className="mt-0.5 text-[11px] text-[#CECEC6]">{toast.detail}</p>
          ) : null}
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openCart();
            }}
            className="mt-2 text-[11px] font-semibold text-white underline underline-offset-4 hover:opacity-75"
          >
            Ver bolsa
          </button>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Cerrar notificación"
          className="p-0.5 text-[#8B8B85] hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

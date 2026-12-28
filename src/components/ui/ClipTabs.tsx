'use client';

import { useEffect, useRef, useState } from 'react';

export interface ClipTabItem<T extends string> {
  id: T;
  label: string;
  meta?: string;
}

interface ClipTabsProps<T extends string> {
  items: ClipTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  variant?: 'light' | 'dark';
  className?: string;
  ariaLabel?: string;
}

export function ClipTabs<T extends string>({
  items,
  activeId,
  onChange,
  variant = 'light',
  className = '',
  ariaLabel = 'Opciones',
}: ClipTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [clipInset, setClipInset] = useState<string>(
    'inset(0 100% 0 0 round 3px)'
  );

  useEffect(() => {
    const updateClip = () => {
      const container = containerRef.current;
      const activeIndex = items.findIndex((item) => item.id === activeId);
      const activeBtn = buttonRefs.current[activeIndex];
      if (!container || !activeBtn) return;

      const containerWidth = container.offsetWidth;
      if (containerWidth <= 0) return;

      const leftPct = (activeBtn.offsetLeft / containerWidth) * 100;
      const rightPct =
        ((containerWidth - (activeBtn.offsetLeft + activeBtn.offsetWidth)) /
          containerWidth) *
        100;

      setClipInset(
        `inset(0 ${Math.max(0, rightPct).toFixed(2)}% 0 ${Math.max(0, leftPct).toFixed(2)}% round 3px)`
      );
    };

    updateClip();
    window.addEventListener('resize', updateClip);
    return () => window.removeEventListener('resize', updateClip);
  }, [activeId, items]);

  const isDark = variant === 'dark';

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex max-w-full overflow-x-auto kx-no-scrollbar rounded-[4px] border p-1 ${
        isDark
          ? 'border-[#262624] bg-[#161614]'
          : 'border-[#E6E6E0] bg-[#F1F1EC]'
      } ${className}`}
    >
      {/* Base inactive layer */}
      <div className="flex w-full items-center gap-1">
        {items.map((item, idx) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(item.id)}
              className={`kx-press relative z-10 flex min-h-[38px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] px-3.5 py-2 text-xs font-semibold tracking-tight sm:px-4 sm:text-[13px] ${
                isDark
                  ? 'text-[#A0A09A] hover:text-white'
                  : 'text-[#5A5A56] hover:text-[#0E0E0E]'
              }`}
            >
              {item.meta ? (
                <span className="text-[11px] tabular-nums opacity-75">
                  {item.meta}
                </span>
              ) : null}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Clipped active overlay */}
      <div
        aria-hidden="true"
        style={{
          clipPath: clipInset,
          transition: 'clip-path 240ms var(--ease-out)',
        }}
        className={`pointer-events-none absolute inset-1 z-20 flex items-center gap-1 ${
          isDark ? 'bg-white text-[#0E0E0E]' : 'bg-[#0E0E0E] text-white'
        }`}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="flex min-h-[38px] flex-1 items-center justify-center gap-2 whitespace-nowrap px-3.5 py-2 text-xs font-semibold tracking-tight sm:px-4 sm:text-[13px]"
          >
            {item.meta ? (
              <span className="text-[11px] tabular-nums opacity-85">
                {item.meta}
              </span>
            ) : null}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

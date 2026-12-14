'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  maxWidth?: string;
  children: React.ReactNode;
};

/** Centered dialog with backdrop click, Escape to close, scroll lock and focus return. */
export default function Modal({ open, onClose, labelledBy, maxWidth = 'max-w-3xl', children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const { overflow } = document.body.style;

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
      previous?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="rw-backdrop fixed inset-0 z-50 flex items-center justify-center bg-cal-900/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`rw-panel cal-shadow max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-cal-200 bg-white outline-none ${maxWidth}`}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

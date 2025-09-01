/**
 * Minimal modal component rendered when open is true.
 * Closes on backdrop click or Escape key.
 */
import React, { useEffect, useCallback } from 'react';

// PUBLIC_INTERFACE
export default function Modal({ open, title, children, onClose }) {
  /** Modal container handling */
  const escHandler = useCallback((e) => {
    if (e.key === 'Escape') onClose?.();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    document.addEventListener('keydown', escHandler);
    return () => document.removeEventListener('keydown', escHandler);
  }, [open, escHandler]);

  if (!open) return null;

  const onBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose?.();
  };

  return (
    <div className="modal-backdrop" onMouseDown={onBackdrop} role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="btn btn-outline" onClick={onClose} aria-label="Close dialog">Close</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}

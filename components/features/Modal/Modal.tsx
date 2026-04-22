'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

/**
 * Modal component properties
 */
export interface ModalProps {
  /** Whether modal is open */
  isOpen: boolean;
  /** Modal title */
  title: string;
  /** Modal content */
  children: React.ReactNode;
  /** Close handler */
  onClose: () => void;
  /** Submit handler */
  onSubmit?: () => void;
  /** Submit button text */
  submitText?: string;
  /** Cancel button text */
  cancelText?: string;
  /** Show close button (X) */
  showCloseButton?: boolean;
}

/**
 * Modal Component
 *
 * A dialog overlay for forms and confirmations.
 * Demonstrates:
 * - Portal rendering (overlay)
 * - Event handling (close, submit)
 * - Conditional rendering
 * - Click outside to close
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  children,
  onClose,
  onSubmit,
  submitText = 'KÜLDÉS',
  cancelText = 'MÉGSE',
  showCloseButton = true,
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white shadow-2xl rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold uppercase text-foreground">{title}</h2>
          {showCloseButton && (
            <button
              onClick={onClose}
              className="text-2xl hover:bg-slate-100 rounded-full transition-colors w-8 h-8 flex items-center justify-center text-muted hover:text-foreground"
            >
              ×
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">{children}</div>

        {/* Footer */}
        <div className="flex gap-3 justify-end p-6 border-t border-slate-200 bg-slate-50">
          <Button variant="secondary" onClick={onClose}>
            {cancelText}
          </Button>
          {onSubmit && (
            <Button variant="primary" onClick={onSubmit}>
              {submitText}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

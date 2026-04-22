'use client';

import React from 'react';

/**
 * Input component properties interface
 */
export interface InputProps {
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'search' | 'textarea';
  /** Placeholder text */
  placeholder?: string;
  /** Input value */
  value?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Disabled state */
  disabled?: boolean;
  /** Full width input */
  fullWidth?: boolean;
  /** Input size */
  size?: 'small' | 'medium' | 'large';
  /** Additional CSS classes */
  className?: string;
  /** Number of rows for textarea */
  rows?: number;
}

/**
 * Input Component
 *
 * A flexible input component for forms and search.
 * Demonstrates:
 * - State management through controlled components
 * - Polymorphism: Can be text input or textarea
 * - Event handling
 */
export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  fullWidth = false,
  size = 'medium',
  className = '',
  rows = 4,
}) => {
  const sizeStyles = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-base',
    large: 'px-5 py-3 text-lg',
  };

  const baseClasses = `
    ${sizeStyles[size]}
    ${fullWidth ? 'w-full' : ''}
    ${disabled ? 'opacity-50 cursor-not-allowed bg-slate-100' : 'bg-white'}
    border border-slate-200
    rounded-lg
    focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20
    transition-all duration-200
    placeholder:text-slate-400
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  if (type === 'textarea') {
    return (
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        rows={rows}
        className={baseClasses}
      />
    );
  }

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      className={baseClasses}
    />
  );
};

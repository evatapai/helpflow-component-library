'use client';

import React from 'react';

/**
 * Button component properties interface
 * This demonstrates OOP concept: Interface/Contract definition
 */
export interface ButtonProps {
  /** The text content of the button */
  children: React.ReactNode;
  /** Button style variant */
  variant?: 'primary' | 'secondary' | 'accent';
  /** Button size */
  size?: 'small' | 'medium' | 'large';
  /** Click handler */
  onClick?: () => void;
  /** Disabled state */
  disabled?: boolean;
  /** Full width button */
  fullWidth?: boolean;
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  /** Additional CSS classes */
  className?: string;
}

/**
 * Button Component
 *
 * A reusable button component following the HelpFlow design system.
 * Demonstrates OOP concepts:
 * - Encapsulation: Internal styling logic is hidden
 * - Polymorphism: Different variants behave differently
 * - Composition: Can contain any React children
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
  fullWidth = false,
  type = 'button',
  className = '',
}) => {
  // Variant styles - demonstrates polymorphic behavior
  const variantStyles = {
    primary: 'bg-primary text-primary-foreground hover:bg-slate-600 shadow-sm',
    secondary: 'bg-secondary text-secondary-foreground border border-border hover:bg-slate-50 shadow-sm',
    accent: 'bg-accent text-accent-foreground hover:bg-indigo-600 shadow-sm',
  };

  // Size styles
  const sizeStyles = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-base',
    large: 'px-6 py-3 text-lg',
  };

  // Combine all styles
  const buttonClasses = `
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${fullWidth ? 'w-full' : ''}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    font-semibold rounded-lg transition-all duration-200
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
    >
      {children}
    </button>
  );
};

'use client';

import React from 'react';

/**
 * Tag component properties interface
 */
export interface TagProps {
  /** Tag label text */
  label: string;
  /** Tag variant/style */
  variant?: 'default' | 'outlined';
  /** Tag size */
  size?: 'small' | 'medium';
  /** Click handler for interactive tags */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Tag Component
 *
 * Used for displaying subjects, categories, and labels.
 * Demonstrates:
 * - Encapsulation of styling logic
 * - Optional interactivity
 * - Flexible sizing
 */
export const Tag: React.FC<TagProps> = ({
  label,
  variant = 'default',
  size = 'medium',
  onClick,
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-slate-100 text-slate-700',
    outlined: 'bg-transparent border border-slate-300 text-slate-600',
  };

  const sizeStyles = {
    small: 'px-2 py-0.5 text-xs',
    medium: 'px-3 py-1 text-sm',
  };

  const tagClasses = `
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${onClick ? 'cursor-pointer hover:bg-slate-200' : ''}
    inline-block font-medium rounded-md
    transition-all duration-200
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const Component = onClick ? 'button' : 'span';

  return (
    <Component onClick={onClick} className={tagClasses}>
      {label}
    </Component>
  );
};

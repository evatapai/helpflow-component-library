'use client';

import React from 'react';

/**
 * Card component properties interface
 * Demonstrates OOP: Interface definition with optional properties
 */
export interface CardProps {
  /** Card content */
  children: React.ReactNode;
  /** Card variant/style */
  variant?: 'default' | 'outlined' | 'elevated';
  /** Padding size */
  padding?: 'none' | 'small' | 'medium' | 'large';
  /** Click handler for interactive cards */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Card Component
 *
 * A flexible container component for grouping related content.
 * Demonstrates:
 * - Composition: Can contain any child components
 * - Encapsulation: Handles its own styling logic
 * - Polymorphism: Different variants for different use cases
 */
export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'medium',
  onClick,
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-white border border-border',
    outlined: 'bg-white border border-slate-200',
    elevated: 'bg-white shadow-md',
  };

  const paddingStyles = {
    none: 'p-0',
    small: 'p-3',
    medium: 'p-6',
    large: 'p-8',
  };

  const cardClasses = `
    ${variantStyles[variant]}
    ${paddingStyles[padding]}
    ${onClick ? 'cursor-pointer hover:shadow-lg transition-all duration-200' : ''}
    rounded-xl
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div onClick={onClick} className={cardClasses}>
      {children}
    </div>
  );
};

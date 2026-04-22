'use client';

import React from 'react';

/**
 * FilterList item interface
 */
export interface FilterItem {
  id: string;
  label: string;
  count?: number;
  active?: boolean;
}

/**
 * FilterList component properties
 */
export interface FilterListProps {
  /** Section title */
  title: string;
  /** List of filter items */
  items: FilterItem[];
  /** Click handler for filter items */
  onFilterClick: (id: string) => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * FilterList Component
 *
 * A list of clickable filters for subjects, classes, etc.
 * Demonstrates:
 * - List rendering with map
 * - State management (active filters)
 * - Event handling
 */
export const FilterList: React.FC<FilterListProps> = ({
  title,
  items,
  onFilterClick,
  className = '',
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <h3 className="font-bold text-sm uppercase mb-3">{title}</h3>
      <div className="space-y-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onFilterClick(item.id)}
            className={`
              w-full px-3 py-2 text-left text-sm font-medium rounded-lg
              transition-all duration-200
              ${
                item.active
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-white text-foreground hover:bg-slate-50 border border-slate-200'
              }
            `}
          >
            <div className="flex justify-between items-center">
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span className="text-xs opacity-70">({item.count})</span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

/**
 * Header component properties
 */
export interface HeaderProps {
  /** Search handler */
  onSearch?: (query: string) => void;
  /** Progress/Stats button click handler */
  onProgressClick?: () => void;
  /** New question button click handler */
  onNewQuestionClick?: () => void;
  /** User profile click handler */
  onProfileClick?: () => void;
}

/**
 * Header Component
 *
 * Main navigation header with logo, search, and actions.
 * Demonstrates:
 * - Layout composition
 * - State management for search
 * - Multiple action handlers
 */
export const Header: React.FC<HeaderProps> = ({
  onSearch,
  onProgressClick,
  onNewQuestionClick,
  onProfileClick,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary text-white flex items-center justify-center font-bold text-xl rounded-full">
              H
            </div>
            <span className="font-bold text-xl hidden sm:inline text-foreground">HELP-FLOW</span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <Input
              type="search"
              placeholder="Keresés az összes iskolában: tantárgy, tanár, kérdés..."
              value={searchQuery}
              onChange={handleSearchChange}
              fullWidth
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="small"
              onClick={onProgressClick}
              className="hidden sm:block"
            >
              HALADÁS
            </Button>
            <Button
              variant="accent"
              size="small"
              onClick={onNewQuestionClick}
            >
              <span className="hidden sm:inline">+ ÚJ</span>
              <span className="sm:hidden">+</span>
            </Button>
            <button
              onClick={onProfileClick}
              className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center font-bold hover:bg-slate-200 transition-colors"
            >
              👤
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

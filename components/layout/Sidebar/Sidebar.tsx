'use client';

import React from 'react';
import { FilterList, FilterItem } from '@/components/features/FilterList';
import { Card } from '@/components/ui/Card';

/**
 * Sidebar component properties
 */
export interface SidebarProps {
  /** Class filter items */
  classFilters: FilterItem[];
  /** Subject filter items */
  subjectFilters: FilterItem[];
  /** Class filter click handler */
  onClassFilterClick: (id: string) => void;
  /** Subject filter click handler */
  onSubjectFilterClick: (id: string) => void;
  /** Show hero of the week section */
  showHeroSection?: boolean;
}

/**
 * Sidebar Component
 *
 * Side navigation with filters and info widgets.
 * Demonstrates:
 * - Complex layout composition
 * - Multiple FilterList components
 * - Optional sections
 */
export const Sidebar: React.FC<SidebarProps> = ({
  classFilters,
  subjectFilters,
  onClassFilterClick,
  onSubjectFilterClick,
  showHeroSection = true,
}) => {
  return (
    <aside className="w-64 space-y-6">
      {/* Class Filters */}
      <FilterList
        title="OSZTÁLYOK"
        items={classFilters}
        onFilterClick={onClassFilterClick}
      />

      {/* Subject Filters */}
      <FilterList
        title="ISKOLAI TANTÁRGYAK"
        items={subjectFilters}
        onFilterClick={onSubjectFilterClick}
      />

      {/* Hero of the Week */}
      {showHeroSection && (
        <Card padding="medium">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <h3 className="font-bold text-sm uppercase">A HÉT MEGMENTŐJE</h3>
            </div>
            <p className="text-xs text-slate-600">
              Segíts a többieknek és gyűjts pontokat! A legtöbb választ adó diák
              kerül ide.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground">1. 🏆 Anna M.</span>
                <span className="text-xs text-muted">42 pont</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground">2. Péter K.</span>
                <span className="text-xs text-muted">38 pont</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground">3. Zsófi L.</span>
                <span className="text-xs text-muted">35 pont</span>
              </div>
            </div>
          </div>
        </Card>
      )}
    </aside>
  );
};

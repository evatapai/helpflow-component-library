'use client';

import React from 'react';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';

/**
 * QuestionCard component properties
 * Demonstrates OOP: Complex component composition
 */
export interface QuestionCardProps {
  /** Question tags (subjects, classes) */
  tags: Array<{ label: string; variant?: 'default' | 'outlined' }>;
  /** Time posted */
  timeAgo: string;
  /** Question title */
  title: string;
  /** Question details (optional) */
  details?: string;
  /** Number of upvotes */
  votes: number;
  /** Number of answers */
  answerCount: number;
  /** Whether user has voted */
  hasVoted?: boolean;
  /** Vote handler */
  onVote?: () => void;
  /** Answer handler */
  onAnswer?: () => void;
  /** Share handler */
  onShare?: () => void;
  /** Optional answer preview */
  answerPreview?: {
    title: string;
    content: string;
  };
}

/**
 * QuestionCard Component
 *
 * A complete question card following the HelpFlow design.
 * Demonstrates:
 * - Complex component composition
 * - Multiple child components working together
 * - State management (voting, interactions)
 * - Structured layout with CSS Grid
 */
export const QuestionCard: React.FC<QuestionCardProps> = ({
  tags,
  timeAgo,
  title,
  details,
  votes,
  answerCount,
  hasVoted = false,
  onVote,
  onAnswer,
  onShare,
  answerPreview,
}) => {
  return (
    <div className="border border-slate-200 bg-white flex rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Left voting column */}
      <div className="w-24 bg-slate-50 border-r border-slate-200 flex flex-col items-center justify-start pt-8 px-4">
        <button
          onClick={onVote}
          className={`text-3xl mb-2 transition-colors ${
            hasVoted ? 'text-accent' : 'text-slate-400 hover:text-accent'
          }`}
        >
          ↑
        </button>
        <div className="text-2xl font-bold text-foreground">{votes}</div>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6">
        {/* Header with tags and time */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2 flex-wrap items-center">
            {tags.map((tag, index) => (
              <Tag
                key={index}
                label={tag.label}
                variant={tag.variant}
                size="small"
              />
            ))}
            <span className="text-slate-400 text-sm">• {timeAgo}</span>
          </div>
          <div className="flex gap-3 text-slate-400">
            <button className="hover:text-slate-600">👁</button>
            <button className="hover:text-slate-600">📎</button>
            <button className="hover:text-slate-600">⋯</button>
          </div>
        </div>

        {/* Question title */}
        <h3 className="text-xl font-bold mb-4">{title}</h3>

        {/* Question details */}
        {details && (
          <p className="text-slate-600 mb-4">{details}</p>
        )}

        {/* Dotted separator */}
        <div className="border-t border-dashed border-slate-200 my-4"></div>

        {/* Answer preview (if exists) */}
        {answerPreview && (
          <>
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">⚡</span>
                <h4 className="font-bold uppercase text-sm">
                  {answerPreview.title}
                </h4>
              </div>
              <p className="text-slate-600 text-sm italic pl-7">
                {answerPreview.content}
              </p>
            </div>
            <div className="border-t border-dashed border-slate-200 my-4"></div>
          </>
        )}

        {/* Action bar */}
        <div className="flex items-center justify-between">
          <div className="flex gap-6">
            <button className="flex items-center gap-2 hover:opacity-70">
              <span className="text-xl">💬</span>
              <span className="font-bold text-sm">{answerCount} VÁLASZ</span>
            </button>
            <button
              onClick={onShare}
              className="flex items-center gap-2 hover:opacity-70"
            >
              <span className="text-xl">🔗</span>
              <span className="font-bold text-sm">MEGOSZTÁS</span>
            </button>
          </div>
          <Button variant="primary" size="small" onClick={onAnswer}>
            VÁLASZOLOK
          </Button>
        </div>
      </div>
    </div>
  );
};

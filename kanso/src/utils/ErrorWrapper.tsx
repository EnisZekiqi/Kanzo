import React, { useState } from 'react';
import { AlertTriangle, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  error?: unknown;
  onRetry?: () => void;
  isRetrying?: boolean;
  /** Use 'inline' for cards/widgets, 'page' for full-page views */
  variant?: 'inline' | 'page';
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Unable to load data',
  message = 'Something went wrong while fetching this information. Check your connection and try again.',
  error,
  onRetry,
  isRetrying = false,
  variant = 'inline',
}) => {

  return (
    <div
      role="alert"
      className={`flex w-full flex-col items-center justify-center rounded-2xl border border-border bg-foreground ${
        variant === 'page' ? 'min-h-[420px]' : 'min-h-[260px]'
      }`}
    >
      {/* Layered Soft Icon Badge */}
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 ring-8 ring-red-50/50 dark:bg-red-950/50 dark:ring-red-950/20">
        <AlertTriangle className="h-7 w-7 text-red-600 dark:text-red-400" />
      </div>

      {/* Main Heading */}
      <h3 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-gray-100">
        {title}
      </h3>

      {/* Helpful Description */}
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-gray-500 dark:text-gray-400">
        {message}
      </p>

      {/* Primary Action */}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="mt-6 inline-flex items-center cursor-pointer gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-gray-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
        >
          <RefreshCw className={`h-4 w-4  ${isRetrying ? 'animate-spin' : ''}`} />
          {isRetrying ? 'Retrying...' : 'Try again'}
        </button>
      )}

      
    </div>
  );
};

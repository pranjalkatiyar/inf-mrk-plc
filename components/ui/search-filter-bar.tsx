'use client';

import { motion } from 'motion/react';
import { ChevronDown, Search, X } from 'lucide-react';
import { SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

export interface SearchFilterOption<T extends string = string> {
  id: T;
  label: string;
  count?: number;
}

export interface SearchSortOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SearchViewOption<T extends string = string> {
  id: T;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface SearchFilterBarProps<
  TPrimary extends string = string,
  TSecondary extends string = string,
  TSort extends string = string,
  TView extends string = string,
> {
  /* Optional Hero Header (used in 'card' variant) */
  eyebrow?: React.ReactNode;
  eyebrowIcon?: React.ComponentType<{ className?: string }>;
  title?: React.ReactNode;
  description?: React.ReactNode;

  /* Search Input */
  query: string;
  onQueryChange: (query: string) => void;
  searchPlaceholder?: string;
  searchAriaLabel?: string;

  /* Optional Sort Select */
  sortOptions?: readonly SearchSortOption<TSort>[];
  sortValue?: TSort;
  onSortChange?: (value: TSort) => void;
  sortAriaLabel?: string;

  /* Optional View Switcher (e.g., Trust Cards / Pinterest Grid / LinkedIn List) */
  viewOptions?: readonly SearchViewOption<TView>[];
  viewMode?: TView;
  onViewModeChange?: (view: TView) => void;
  viewAriaLabel?: string;

  /* Optional Primary Filter Pills (e.g., All / Brands / Creators) */
  primaryFilters?: readonly SearchFilterOption<TPrimary>[];
  primaryValue?: TPrimary;
  onPrimaryChange?: (value: TPrimary) => void;
  primaryAriaLabel?: string;

  /* Optional Secondary Filter Pills (e.g., Niche: All / Skincare / Tech) */
  secondaryLabel?: string;
  secondaryFilters?: readonly SearchFilterOption<TSecondary>[];
  secondaryValue?: TSecondary;
  onSecondaryChange?: (value: TSecondary) => void;
  secondaryAriaLabel?: string;

  /* Optional Result Count Label */
  resultCountLabel?: string;

  /* Optional Reset Button */
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;
  resetLabel?: string;

  /* Visual Layout Variant */
  variant?: 'card' | 'compact';

  /* Unique prefix for Framer Motion shared layout animations */
  layoutIdPrefix?: string;

  className?: string;
}

export function SearchFilterBar<
  TPrimary extends string = string,
  TSecondary extends string = string,
  TSort extends string = string,
  TView extends string = string,
>({
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  title,
  description,
  query,
  onQueryChange,
  searchPlaceholder = 'Search...',
  searchAriaLabel = 'Search',
  sortOptions,
  sortValue,
  onSortChange,
  sortAriaLabel = 'Sort results',
  viewOptions,
  viewMode,
  onViewModeChange,
  viewAriaLabel = 'Choose view mode',
  primaryFilters,
  primaryValue,
  onPrimaryChange,
  primaryAriaLabel = 'Filter by category',
  secondaryLabel,
  secondaryFilters,
  secondaryValue,
  onSecondaryChange,
  secondaryAriaLabel = 'Filter by secondary category',
  resultCountLabel,
  hasActiveFilters = false,
  onResetFilters,
  resetLabel = 'Reset filters',
  variant = 'card',
  layoutIdPrefix = 'search-filter-bar',
  className,
}: SearchFilterBarProps<TPrimary, TSecondary, TSort, TView>) {
  const showHeader =
    variant === 'card' &&
    Boolean(eyebrow || title || description || (viewOptions && viewOptions.length > 0));
  const showFiltersRow = Boolean(
    (primaryFilters && primaryFilters.length > 0) ||
      (secondaryFilters && secondaryFilters.length > 0) ||
      resultCountLabel
  );

  const renderViewSwitcher = (compact = false) => {
    if (!viewOptions || viewOptions.length === 0 || !onViewModeChange) return null;

    return (
      <div
        role="group"
        aria-label={viewAriaLabel}
        className={cn(
          'inline-flex items-center p-1 rounded-full bg-panel border border-hairline shrink-0 self-start lg:self-auto',
          compact && 'p-0.5'
        )}
      >
        {viewOptions.map(({ id, label, icon: Icon }) => {
          const active = viewMode === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onViewModeChange(id)}
              className={cn(
                'relative rounded-full flex items-center gap-1.5 text-xs transition-colors whitespace-nowrap cursor-pointer',
                compact ? 'px-3 py-1' : 'px-3.5 py-1.5',
                active
                  ? 'text-white font-semibold'
                  : 'text-ink-muted hover:text-ink font-medium'
              )}
            >
              {active && (
                <motion.span
                  layoutId={`${layoutIdPrefix}-view-pill`}
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <section
      className={cn(
        variant === 'card'
          ? 'rounded-[24px] border border-border bg-surface p-5 sm:p-7 space-y-5'
          : 'rounded-[24px] border border-border bg-surface/95 backdrop-blur-md p-4 space-y-3',
        className
      )}
    >
      {/* Optional Hero Header + View Switcher */}
      {showHeader && (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-border text-[11px] font-mono uppercase tracking-wider text-text-secondary">
                {EyebrowIcon && <EyebrowIcon className="w-3.5 h-3.5 text-text-primary shrink-0" />}
                <span>{eyebrow}</span>
              </div>
            )}
            {title && (
              <h1 className="font-display text-headline-sm md:text-[36px] font-medium tracking-[-0.02em] leading-[1.1] text-text-primary">
                {title}
              </h1>
            )}
            {description && (
              <p className="text-body-sm md:text-body-md text-text-secondary max-w-2xl leading-relaxed">
                {description}
              </p>
            )}
          </div>

          {renderViewSwitcher(false)}
        </div>
      )}

      {/* Search Input + Sort Dropdown (+ inline view switcher for compact variant) */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-[18px] h-[18px] text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchAriaLabel}
            className={cn(
              'w-full pl-11 pr-10 bg-surface-dim border border-border text-body-sm text-text-primary placeholder:text-text-muted focus:bg-surface focus:border-[#e9b9b1] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#e9b9b1]/25 transition-colors min-h-[44px] md:min-h-0',
              variant === 'card' ? 'py-2.5 rounded-full' : 'py-2.5 rounded-full'
            )}
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 md:w-6 md:h-6 rounded-full hover:bg-border flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {sortOptions && sortOptions.length > 0 && onSortChange && (
          <div className="relative shrink-0">
            <select
              value={sortValue}
              onChange={(e) => onSortChange(e.target.value as TSort)}
              aria-label={sortAriaLabel}
              className={cn(
                'w-full md:w-auto appearance-none pl-4 pr-10 bg-surface-dim border border-border text-[13px] font-medium text-text-primary focus:bg-surface focus:border-[#e9b9b1] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#e9b9b1]/25 cursor-pointer transition-colors min-h-[44px] md:min-h-0',
                variant === 'card' ? 'py-2.5 rounded-full' : 'py-2.5 rounded-full'
              )}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-ink-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>
        )}

        {variant === 'compact' && renderViewSwitcher(true)}
      </div>

      {/* Primary Filter Pills + Result Count + Secondary Filter Pills */}
      {showFiltersRow && (
        <div
          className={cn(
            'flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-hairline',
            variant === 'card' ? 'pt-3.5' : 'pt-3'
          )}
        >
          {/* Left: Primary Filters + Result Count */}
          <div className="flex flex-wrap items-center gap-2">
            {primaryFilters && primaryFilters.length > 0 && onPrimaryChange && (
              <div
                role="tablist"
                aria-label={primaryAriaLabel}
                className="flex flex-wrap items-center gap-2"
              >
                {primaryFilters.map((filter) => {
                  const active = primaryValue === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onPrimaryChange(filter.id)}
                      className={cn(
                        'relative px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer',
                        active
                          ? 'text-white font-semibold'
                          : 'bg-panel border border-hairline text-ink-muted hover:text-ink font-medium'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={`${layoutIdPrefix}-primary-pill`}
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-ink"
                        />
                      )}
                      <span className="relative z-10">
                        {filter.label}
                        {typeof filter.count === 'number' ? ` (${filter.count})` : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {resultCountLabel && (
              <span className="text-xs font-tabular text-ink-muted ml-1">
                {resultCountLabel}
              </span>
            )}
          </div>

          {/* Right: Secondary Filters + Optional Reset */}
          <div className="flex flex-wrap items-center gap-2">
            {secondaryFilters && secondaryFilters.length > 0 && onSecondaryChange && (
              <div
                role="group"
                aria-label={secondaryAriaLabel}
                className="flex flex-wrap items-center gap-2"
              >
                {secondaryLabel && (
                  <span className="text-xs font-medium text-ink-muted mr-0.5">
                    {secondaryLabel}
                  </span>
                )}
                {secondaryFilters.map((filter) => {
                  const active = secondaryValue === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onSecondaryChange(filter.id)}
                      className={cn(
                        'relative px-3 py-1 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer',
                        active
                          ? 'text-white font-semibold'
                          : 'bg-panel border border-hairline text-ink-muted hover:text-ink font-medium'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={`${layoutIdPrefix}-secondary-pill`}
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-ink"
                        />
                      )}
                      <span className="relative z-10">
                        {filter.label}
                        {typeof filter.count === 'number' ? ` (${filter.count})` : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {hasActiveFilters && onResetFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="px-2.5 py-1 rounded-full text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-2 transition-colors cursor-pointer"
              >
                {resetLabel}
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

'use client';

import { ArrowLeft, Bell, Menu, MoreVertical, Search, SquarePen } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';
import { cn } from '@/lib/utils';

export type AdminDotTone = 'emerald' | 'amber' | 'ink' | 'muted' | 'rose';

const DOT_STYLES: Record<AdminDotTone, { text: string; dot: string }> = {
  emerald: { text: 'text-success', dot: 'bg-secondary' },
  amber: { text: 'text-amber-800', dot: 'bg-amber-500' },
  ink: { text: 'text-text-primary', dot: 'bg-neutral' },
  muted: { text: 'text-text-secondary', dot: 'bg-text-muted' },
  rose: { text: 'text-error', dot: 'bg-error' },
};

export function AdminStatusDot({
  label,
  tone = 'muted',
}: {
  label: string;
  tone?: AdminDotTone;
}) {
  const style = DOT_STYLES[tone];
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap', style.text)}>
      <span className={cn('w-2 h-2 rounded-full shrink-0', style.dot)} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export interface AdminKpiCardProps {
  icon: React.ComponentType<{ className?: string }>;
  iconTone?: 'emerald' | 'amber' | 'neutral';
  value: string | number;
  badge?: string;
  badgeTone?: 'emerald' | 'amber' | 'muted';
  label: string;
  onClick?: () => void;
}

export function AdminKpiCard({
  icon: Icon,
  iconTone = 'neutral',
  value,
  badge,
  badgeTone = 'muted',
  label,
  onClick,
}: AdminKpiCardProps) {
  const iconBg =
    iconTone === 'emerald'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
      : iconTone === 'amber'
        ? 'bg-amber-50 border-amber-200 text-amber-800'
        : 'bg-panel border-hairline text-ink';

  const content = (
    <>
      <div className="flex items-center justify-between">
        <span className={cn('w-9 h-9 rounded-full border flex items-center justify-center', iconBg)}>
          <Icon className="w-[18px] h-[18px]" />
        </span>
        <MoreVertical className="w-[18px] h-[18px] text-ink-muted" aria-hidden="true" />
      </div>
      <div>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-[26px] font-semibold tracking-tight text-ink font-tabular">
            {value}
          </span>
          {badge && (
            <span
              className={cn(
                badgeTone === 'emerald' &&
                  'px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold font-tabular',
                badgeTone === 'amber' &&
                  'px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-semibold font-tabular',
                badgeTone === 'muted' && 'text-xs text-ink-muted'
              )}
            >
              {badge}
            </span>
          )}
        </div>
        <p className="text-xs text-ink-muted mt-1">{label}</p>
      </div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left bg-surface border border-border hover:border-rose-accent rounded-[24px] p-5 md:p-6 space-y-4 transition-colors cursor-pointer card-hover-lift"
      >
        {content}
      </button>
    );
  }

  return (
    <div className="bg-surface border border-border rounded-[24px] p-5 md:p-6 space-y-4">
      {content}
    </div>
  );
}

export interface AdminSectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeTone?: 'ink' | 'amber' | 'emerald';
  onBack?: () => void;
  onOpenMobileMenu: () => void;
  onQuickSearch?: () => void;
  onExportAudit?: () => void;
  adminLabel?: string;
  showUtilityIcons?: boolean;
  bordered?: boolean;
}

export function AdminSectionHeader({
  title,
  subtitle,
  badge,
  badgeTone = 'ink',
  onBack,
  onOpenMobileMenu,
  onQuickSearch,
  onExportAudit,
  adminLabel = 'Admin #01',
  showUtilityIcons = false,
  bordered = false,
}: AdminSectionHeaderProps) {
  return (
    <header
      className={cn(
        'px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-4 flex flex-wrap items-center justify-between gap-4 bg-background',
        bordered && 'border-b border-border'
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open admin menu"
          className="lg:hidden w-11 h-11 rounded-full bg-surface border border-border hover:border-accent flex items-center justify-center text-text-primary shrink-0 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Admin Operations"
            className="w-8 h-8 rounded-full bg-card border border-hairline hover:border-ink flex items-center justify-center text-ink shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-xl sm:text-[24px] font-semibold tracking-tight text-ink truncate">
              {title}
            </h1>
            {badge && !subtitle && (
              <span
                className={cn(
                  'px-2.5 py-0.5 rounded-full text-xs font-medium font-tabular whitespace-nowrap',
                  badgeTone === 'ink' && 'bg-ink text-white',
                  badgeTone === 'amber' && 'bg-amber-50 border border-amber-200 text-amber-900',
                  badgeTone === 'emerald' && 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                )}
              >
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-ink-muted truncate mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {badge && subtitle && (
          <span
            className={cn(
              'hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-medium font-tabular whitespace-nowrap',
              badgeTone === 'ink' && 'bg-ink text-white',
              badgeTone === 'amber' && 'bg-amber-50 border border-amber-200 text-amber-900',
              badgeTone === 'emerald' && 'bg-emerald-50 border border-emerald-200 text-emerald-800'
            )}
          >
            {badge}
          </span>
        )}

        {showUtilityIcons && (
          <>
            {onQuickSearch && (
              <button
                type="button"
                onClick={onQuickSearch}
                aria-label="Focus search"
                className="w-9 h-9 rounded-full bg-card border border-hairline hover:border-ink flex items-center justify-center text-ink transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
            <a
              href="/profile?edit=1"
              aria-label="Edit user profiles"
              className="w-9 h-9 rounded-full bg-card border border-hairline hover:border-ink flex items-center justify-center text-ink transition-colors"
            >
              <SquarePen className="w-4 h-4" />
            </a>
            {onExportAudit && (
              <button
                type="button"
                onClick={onExportAudit}
                aria-label="Export audit log"
                className="relative w-9 h-9 rounded-full bg-card border border-hairline hover:border-ink flex items-center justify-center text-ink transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-amber-600" />
              </button>
            )}
          </>
        )}

        <div className="flex items-center gap-2 pl-1">
          <div className="relative w-9 h-9 rounded-full overflow-hidden border border-hairline bg-panel shrink-0">
            <SafeImage
              src="/images/creator-maya-lin.jpg"
              alt={adminLabel}
              fill
              sizes="36px"
              className="object-cover object-top"
              fallbackLabel="AD"
            />
          </div>
          <span className="hidden sm:inline text-xs font-medium text-ink-muted">
            {adminLabel}
          </span>
        </div>
      </div>
    </header>
  );
}

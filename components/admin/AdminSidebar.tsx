'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Gavel,
  Landmark,
  LayoutDashboard,
  LogOut,
  Search,
  ShieldCheck,
  UserCog,
  X,
} from 'lucide-react';
import type { AdminPlatformRules, AdminSectionId } from '@/lib/mock-data';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

interface AdminSidebarProps {
  activeSection: AdminSectionId;
  onSelectSection: (section: AdminSectionId) => void;
  pendingVerifications: number;
  openDisputes: number;
  rules: AdminPlatformRules;
  onOpenRulesModal: () => void;
  onSignOut: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({
  activeSection,
  onSelectSection,
  pendingVerifications,
  openDisputes,
  rules,
  onOpenRulesModal,
  onSignOut,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const navItems: Array<{
    id: AdminSectionId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    badgeTone?: 'ink' | 'amber';
  }> = [
    { id: 'overview', label: 'Operations Overview', icon: LayoutDashboard },
    {
      id: 'verifications',
      label: 'Verifications & Mod',
      icon: ShieldCheck,
      badge: pendingVerifications,
      badgeTone: 'ink',
    },
    {
      id: 'disputes',
      label: 'Disputes',
      icon: Gavel,
      badge: openDisputes,
      badgeTone: 'amber',
    },
    { id: 'ledger', label: 'Escrow Ledger & Rules', icon: Landmark },
  ];

  const handleSelect = (id: AdminSectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const sidebarBody = (
    <div className="h-full flex flex-col justify-between px-4 py-6 overflow-y-auto">
      <div className="space-y-7">
        {/* Brand Mark */}
        <div className="px-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleSelect('overview')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-xl bg-ink text-white flex items-center justify-center font-display font-medium text-[15px] tracking-tight">
              c
            </span>
            <span className="font-display text-[20px] font-medium tracking-[-0.02em] text-ink">
              collabs
            </span>
          </button>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Admin
            </span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close admin menu"
              className="lg:hidden w-11 h-11 rounded-full hover:bg-surface-container flex items-center justify-center text-text-secondary hover:text-text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Primary Sidebar Nav */}
        <nav className="space-y-1" aria-label="Admin sidebar">
          {navItems.map(({ id, label, icon: Icon, badge, badgeTone }) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2.5 min-h-[44px] lg:min-h-0 rounded-lg text-[13px] transition-colors cursor-pointer',
                  active
                    ? 'bg-surface-container text-text-primary font-semibold'
                    : 'text-text-secondary hover:bg-surface-dim hover:text-text-primary font-medium'
                )}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span className="truncate">{label}</span>
                </span>
                {typeof badge === 'number' && (
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded-full text-[11px] font-semibold font-tabular shrink-0',
                      badgeTone === 'amber'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-ink text-white'
                    )}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-hairline space-y-1">
            <Link
              href="/profile?edit=1"
              onClick={onCloseMobile}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-ink-muted hover:bg-panel/60 hover:text-ink font-medium text-[13px] transition-colors"
            >
              <UserCog className="w-[18px] h-[18px] shrink-0" />
              <span>Edit User Details</span>
            </Link>
            <Link
              href="/marketplace"
              onClick={onCloseMobile}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-ink-muted hover:bg-panel/60 hover:text-ink font-medium text-[13px] transition-colors"
            >
              <Search className="w-[18px] h-[18px] shrink-0" />
              <span>Directory</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onSignOut();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-ink-muted hover:bg-panel/60 hover:text-ink font-medium text-[13px] transition-colors cursor-pointer"
            >
              <LogOut className="w-[18px] h-[18px] shrink-0" />
              <span>Sign Out Admin</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Bottom Governance Status Card */}
      <div className="mt-6 rounded-[20px] bg-[#0a0a0a] text-white p-4 space-y-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium">Escrow Rules</span>
            <span className="font-mono text-[10px] text-sage">LIVE</span>
          </div>
          <p className="text-xs text-[#d2d2d7] leading-snug">
            {rules.creatorFee} creator fee · {rules.brandFee} brand escrow ·{' '}
            {rules.autoApprovalWindow} auto-approval window
          </p>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="font-mono text-[11px] text-[#86868b]">Stripe Connect</span>
          <button
            type="button"
            onClick={() => {
              onCloseMobile();
              onOpenRulesModal();
            }}
            aria-label="Edit platform rules"
            className="w-10 h-10 lg:w-8 lg:h-8 rounded-full bg-rose-accent text-white flex items-center justify-center hover:bg-rose-hover transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Full-Height Sidebar */}
      <aside className="hidden lg:block lg:w-[248px] shrink-0 bg-card border-r border-hairline min-h-screen self-stretch">
        <div className="sticky top-0 h-screen">{sidebarBody}</div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -268 }}
              animate={{ x: 0 }}
              exit={{ x: -268 }}
              transition={{ duration: 0.24, ease: PREMIUM_EASE }}
              className="relative z-10 w-[268px] max-w-[85vw] h-full bg-card border-r border-hairline shadow-xl"
            >
              {sidebarBody}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  INITIAL_ADMIN_RULES,
  MOCK_ADMIN_DISPUTES,
  MOCK_ADMIN_LEDGER,
  MOCK_ADMIN_USERS,
  MOCK_ADMIN_VERIFICATIONS,
  type AdminDisputeRecord,
  type AdminLedgerRecord,
  type AdminPlatformRules,
  type AdminSectionId,
  type AdminUserRecord,
  type AdminVerificationRecord,
} from '@/lib/mock-data';
import { formatCurrency } from '@/lib/collabs-data';
import { AdminLoginGate, type AdminSession } from '@/components/admin/AdminLoginGate';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminSectionHeader } from '@/components/admin/AdminPrimitives';
import { AdminRulesModal } from '@/components/admin/AdminRulesModal';
import { AdminOverviewView } from '@/components/admin/AdminOverviewView';
import { AdminVerificationsView } from '@/components/admin/AdminVerificationsView';
import { AdminDisputesView } from '@/components/admin/AdminDisputesView';
import { AdminLedgerView } from '@/components/admin/AdminLedgerView';
import {
  AdminEntityDetailModal,
  type AdminDetailTarget,
} from '@/components/admin/AdminEntityDetailModal';
import { PREMIUM_EASE } from '@/components/motion/MotionPrimitives';

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replaceAll('"', '""')}"`;
}

export default function AdminPage() {
  const [authMode, setAuthMode] = useState<'loading' | 'setup' | 'login'>('loading');
  const [configuredViaEnv, setConfiguredViaEnv] = useState(false);
  const [session, setSession] = useState<AdminSession | null>(null);

  const [activeSection, setActiveSection] = useState<AdminSectionId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [rulesModalOpen, setRulesModalOpen] = useState(false);
  const [detailTarget, setDetailTarget] = useState<AdminDetailTarget | null>(null);
  const [focusedVerificationId, setFocusedVerificationId] = useState<string | undefined>();
  const [focusedDisputeId, setFocusedDisputeId] = useState<string | undefined>();
  const [globalNotice, setGlobalNotice] = useState<string | null>(null);

  const [verifications, setVerifications] = useState<AdminVerificationRecord[]>(
    MOCK_ADMIN_VERIFICATIONS
  );
  const [disputes, setDisputes] = useState<AdminDisputeRecord[]>(MOCK_ADMIN_DISPUTES);
  const [ledger, setLedger] = useState<AdminLedgerRecord[]>(MOCK_ADMIN_LEDGER);
  const [users, setUsers] = useState<AdminUserRecord[]>(MOCK_ADMIN_USERS);
  const [rules, setRules] = useState<AdminPlatformRules>(INITIAL_ADMIN_RULES);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth/status', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data: { mode?: 'setup' | 'login'; configuredViaEnv?: boolean }) => {
        if (!active) return;
        setAuthMode(data.mode === 'setup' ? 'setup' : 'login');
        setConfiguredViaEnv(Boolean(data.configuredViaEnv));
      })
      .catch(() => {
        if (!active) return;
        setAuthMode('login');
      });
    return () => {
      active = false;
    };
  }, []);

  // Re-verify session token on expiry
  useEffect(() => {
    if (!session) return;
    const remaining = Math.max(0, session.expiresAt - Date.now());
    const timer = window.setTimeout(() => {
      setSession(null);
    }, remaining);
    return () => window.clearTimeout(timer);
  }, [session]);

  const showNotice = (message: string) => {
    setGlobalNotice(message);
    window.setTimeout(() => {
      setGlobalNotice((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const handleNavigateSection = (section: AdminSectionId, focusId?: string) => {
    setActiveSection(section);
    if (section === 'verifications') {
      setFocusedVerificationId(focusId);
    } else if (section === 'disputes') {
      setFocusedDisputeId(focusId);
    }
  };

  const handleSignOut = async () => {
    const token = session?.token;
    setSession(null);
    setDetailTarget(null);
    setActiveSection('overview');
    if (token) {
      await fetch('/api/admin/auth/session', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    // Re-check auth mode so login form shows cleanly
    setAuthMode('login');
  };

  const pendingVerifCount = useMemo(
    () => verifications.filter((v) => v.status === 'pending').length,
    [verifications]
  );

  const openDisputes = useMemo(
    () => disputes.filter((d) => d.status === 'open' || d.status === 'extended'),
    [disputes]
  );
  const openDisputeCount = openDisputes.length;
  const heldDisputeAmount = useMemo(
    () => openDisputes.reduce((sum, d) => sum + d.amount, 0),
    [openDisputes]
  );

  const handleApproveVerification = (id: string) => {
    setVerifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'verified' } : item))
    );
    showNotice('Verification approved & recorded in audit log.');
  };

  const handleRejectVerification = (id: string) => {
    setVerifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'reupload_requested' } : item
      )
    );
    showNotice('Re-upload request sent to user.');
  };

  const handleBulkApproveVerifications = (ids: string[]) => {
    if (ids.length === 0) return;
    const idSet = new Set(ids);
    setVerifications((prev) =>
      prev.map((item) => (idSet.has(item.id) ? { ...item, status: 'verified' } : item))
    );
    showNotice(`Approved ${ids.length} selected verification${ids.length === 1 ? '' : 's'}.`);
  };

  const handleResolveDispute = (
    id: string,
    action: 'resolved' | 'refunded' | 'extended'
  ) => {
    const target = disputes.find((d) => d.id === id);
    setDisputes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: action } : d))
    );
    if (target && (action === 'resolved' || action === 'refunded')) {
      setLedger((prev) =>
        prev.map((tx) =>
          tx.title.includes(target.caseCode)
            ? { ...tx, status: action === 'refunded' ? 'refunded' : 'paid' }
            : tx
        )
      );
    }
    showNotice(
      action === 'extended'
        ? `Extended mediation window by 48h for ${target?.caseCode ?? 'case'}.`
        : action === 'refunded'
          ? `Refund issued for ${target?.caseCode ?? 'case'}.`
          : `Settlement executed for ${target?.caseCode ?? 'case'}.`
    );
  };

  const handleToggleUserStatus = (
    id: string,
    nextStatus: 'verified' | 'suspended' | 'flagged'
  ) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: nextStatus } : u))
    );
    showNotice('Account governance status updated.');
  };

  const handleExportAuditCsv = () => {
    const header = ['Type', 'ID', 'Entity', 'Status', 'Summary'];
    const rows = [
      ...verifications.map((v) => [
        'Verification',
        v.documentId,
        v.name,
        v.status,
        v.evidenceSummary,
      ]),
      ...disputes.map((d) => [
        'Dispute',
        d.caseCode,
        d.title,
        d.status,
        `${formatCurrency(d.amount)} - ${d.summary}`,
      ]),
      ...ledger.map((tx) => [
        'Ledger',
        tx.txCode,
        tx.title,
        tx.status,
        `${tx.counterparty} (${formatCurrency(tx.gross)})`,
      ]),
    ];

    const csv = [header, ...rows]
      .map((row) => row.map(escapeCsvCell).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'collabs-admin-audit-log.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showNotice('Audit log exported as CSV.');
  };

  if (authMode === 'loading') {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center p-6">
        <div className="w-full max-w-md h-80 rounded-3xl skeleton-shimmer" />
      </div>
    );
  }

  if (!session) {
    return (
      <AdminLoginGate
        mode={authMode}
        configuredViaEnv={configuredViaEnv}
        onAuthenticated={(nextSession) => {
          setSession(nextSession);
          setAuthMode('login');
        }}
      />
    );
  }

  const headerPropsBySection = {
    overview: {
      title: 'Admin Operations',
      badge: `${pendingVerifCount + openDisputeCount} active`,
      badgeTone: 'ink' as const,
      showUtilityIcons: true,
      bordered: false,
      onBack: undefined,
      subtitle: undefined,
    },
    verifications: {
      title: 'Verifications & Review Moderation',
      subtitle:
        'Inspect Gov ID, EIN filings, social insights, and flagged brand/creator reviews',
      badge: `${pendingVerifCount} pending`,
      badgeTone: 'amber' as const,
      showUtilityIcons: false,
      bordered: true,
      onBack: () => setActiveSection('overview'),
    },
    disputes: {
      title: 'Dispute Mediation Room',
      subtitle:
        'Review contract terms, revision logs, and settle locked escrow balances',
      badge: `${openDisputeCount} open · ${formatCurrency(heldDisputeAmount)} held`,
      badgeTone: 'amber' as const,
      showUtilityIcons: false,
      bordered: true,
      onBack: () => setActiveSection('overview'),
    },
    ledger: {
      title: 'Escrow Ledger & Platform Rules',
      subtitle:
        'Full transaction log, fee breakdown, and escrow governance controls',
      badge: '$184,200 30d volume',
      badgeTone: 'emerald' as const,
      showUtilityIcons: false,
      bordered: true,
      onBack: () => setActiveSection('overview'),
    },
  }[activeSection];

  return (
    <div className="min-h-screen flex bg-canvas text-ink overflow-x-hidden">
      <AdminSidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        pendingVerifications={pendingVerifCount}
        openDisputes={openDisputeCount}
        rules={rules}
        onOpenRulesModal={() => setRulesModalOpen(true)}
        onSignOut={handleSignOut}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminSectionHeader
          title={headerPropsBySection.title}
          subtitle={headerPropsBySection.subtitle}
          badge={headerPropsBySection.badge}
          badgeTone={headerPropsBySection.badgeTone}
          bordered={headerPropsBySection.bordered}
          showUtilityIcons={headerPropsBySection.showUtilityIcons}
          onBack={headerPropsBySection.onBack}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onExportAudit={handleExportAuditCsv}
          adminLabel={session.label}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: PREMIUM_EASE }}
            className="flex-1 flex flex-col"
          >
            {activeSection === 'overview' && (
              <AdminOverviewView
                verifications={verifications}
                disputes={disputes}
                users={users}
                ledger={ledger}
                pendingVerifCount={pendingVerifCount}
                openDisputeCount={openDisputeCount}
                heldDisputeAmount={heldDisputeAmount}
                onNavigateSection={handleNavigateSection}
                onInspectEntity={setDetailTarget}
                onApproveVerification={handleApproveVerification}
                onRejectVerification={handleRejectVerification}
                onBulkApproveVerifications={handleBulkApproveVerifications}
                onResolveDispute={handleResolveDispute}
                onToggleUserStatus={handleToggleUserStatus}
                onExportCsv={handleExportAuditCsv}
              />
            )}

            {activeSection === 'verifications' && (
              <AdminVerificationsView
                key={focusedVerificationId ?? 'default'}
                records={verifications}
                initialSelectedId={focusedVerificationId}
                onApprove={handleApproveVerification}
                onRequestReupload={handleRejectVerification}
              />
            )}

            {activeSection === 'disputes' && (
              <AdminDisputesView
                key={focusedDisputeId ?? 'default'}
                disputes={disputes}
                initialSelectedId={focusedDisputeId}
                onResolve={handleResolveDispute}
              />
            )}

            {activeSection === 'ledger' && (
              <AdminLedgerView
                ledger={ledger}
                rules={rules}
                onSaveRules={(next) => {
                  setRules(next);
                  showNotice('Platform fee & escrow rules saved.');
                }}
                onInspectTransaction={(tx) => setDetailTarget({ kind: 'ledger', record: tx })}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <AdminRulesModal
        open={rulesModalOpen}
        onClose={() => setRulesModalOpen(false)}
        rules={rules}
        onSaveRules={(next) => {
          setRules(next);
          showNotice('Platform fee & escrow rules saved.');
        }}
      />

      <AdminEntityDetailModal
        target={detailTarget}
        onClose={() => setDetailTarget(null)}
        brandFeeLabel={rules.brandFee}
        onNavigateSection={handleNavigateSection}
        onApproveVerification={handleApproveVerification}
        onRejectVerification={handleRejectVerification}
        onResolveDispute={handleResolveDispute}
        onToggleUserStatus={handleToggleUserStatus}
        onFindDisputeByCode={(caseCode) => disputes.find((d) => d.caseCode === caseCode)}
      />

      <AnimatePresence>
        {globalNotice && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            role="status"
            className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-full bg-ink text-white text-xs font-medium shadow-lg"
          >
            {globalNotice}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

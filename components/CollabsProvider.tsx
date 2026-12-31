'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, LogOut, X } from 'lucide-react';
import { PREMIUM_EASE, SPRING_SNAPPY } from './motion/MotionPrimitives';
import {
  BrandBrief,
  CreatorPackage,
  INITIAL_BRIEFS,
  INITIAL_LEDGER_ENTRIES,
  INITIAL_MEDIA_KIT_PROFILE,
  INITIAL_PACKAGES,
  INITIAL_PAYOUT_METHODS,
  JoinedUserProfile,
  LedgerEntry,
  MediaKitProfile,
  MutualRatingRecord,
  PayoutMethod,
  PitchSubmission,
  SentBriefRecord,
} from '@/lib/collabs-data';
import { ModalShell } from './ModalShell';

const STORAGE_KEY = 'collabs_workspace_state_v2';

interface PersistedState {
  joinedProfile: JoinedUserProfile | null;
  profiles: JoinedUserProfile[];
  briefs: BrandBrief[];
  pitches: PitchSubmission[];
  sentBriefs: SentBriefRecord[];
  packages: CreatorPackage[];
  mediaKitProfile: MediaKitProfile;
  availabilityLabel: string;
  ledgerEntries: LedgerEntry[];
  payoutMethods: PayoutMethod[];
  confirmedCreatorIds: string[];
  collabStep: number;
  collabRole: 'creator' | 'brand';
  loggedIssues: string[];
  mutualRatings: MutualRatingRecord[];
}

interface CollabsContextValue extends PersistedState {
  hydrated: boolean;
  openJoinModal: (defaultRole?: 'creator' | 'brand') => void;
  setJoinedProfile: (profile: JoinedUserProfile) => void;
  switchProfile: (email: string) => void;
  signOutProfile: () => void;
  submitPitch: (pitch: Omit<PitchSubmission, 'submittedAt'>) => void;
  sendCreatorBrief: (record: Omit<SentBriefRecord, 'id' | 'sentAt'>) => void;
  addCampaignBrief: (
    brief: Omit<BrandBrief, 'id' | 'status' | 'spotsFilled' | 'createdByUser'>
  ) => BrandBrief;
  addCreatorPackage: (pkg: Omit<CreatorPackage, 'id'>) => void;
  removeCreatorPackage: (id: string) => void;
  saveMediaKitProfile: (profile: MediaKitProfile) => void;
  setAvailabilityLabel: (label: string) => void;
  toggleConfirmCreator: (creatorId: string) => void;
  releaseEscrowEntry: (id: string) => void;
  addPayoutMethod: (method: Omit<PayoutMethod, 'id' | 'isDefault'>) => void;
  setDefaultPayoutMethod: (id: string) => void;
  setCollabStep: (step: number) => void;
  setCollabRole: (role: 'creator' | 'brand') => void;
  logCollabIssue: (issue: string) => void;
  submitMutualRating: (rating: Omit<MutualRatingRecord, 'submittedAt'>) => void;
  showToast: (message: string) => void;
}

const DEFAULT_PERSISTED: PersistedState = {
  joinedProfile: null,
  profiles: [],
  briefs: INITIAL_BRIEFS,
  pitches: [],
  sentBriefs: [],
  packages: INITIAL_PACKAGES,
  mediaKitProfile: INITIAL_MEDIA_KIT_PROFILE,
  availabilityLabel: 'Available for Q1',
  ledgerEntries: INITIAL_LEDGER_ENTRIES,
  payoutMethods: INITIAL_PAYOUT_METHODS,
  confirmedCreatorIds: ['maya-lin', 'devon-brooks', 'aria-patel'],
  collabStep: 2,
  collabRole: 'creator',
  loggedIssues: [],
  mutualRatings: [],
};

const CollabsContext = createContext<CollabsContextValue | null>(null);

export function CollabsProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_PERSISTED);
  const [hydrated, setHydrated] = useState(false);

  const [joinOpen, setJoinOpen] = useState(false);
  const [joinRole, setJoinRole] = useState<'creator' | 'brand'>('creator');
  const [joinName, setJoinName] = useState('');
  const [joinEmail, setJoinEmail] = useState('');
  const [joinHandle, setJoinHandle] = useState('');
  const [joinError, setJoinError] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          const savedProfiles = Array.isArray(parsed.profiles) ? [...parsed.profiles] : [];
          if (
            parsed.joinedProfile &&
            !savedProfiles.some(
              (p) => p.email.toLowerCase() === parsed.joinedProfile!.email.toLowerCase()
            )
          ) {
            savedProfiles.unshift(parsed.joinedProfile);
          }
          setState({
            joinedProfile: parsed.joinedProfile ?? null,
            profiles: savedProfiles,
            briefs:
              Array.isArray(parsed.briefs) && parsed.briefs.length > 0
                ? parsed.briefs
                : INITIAL_BRIEFS,
            pitches: Array.isArray(parsed.pitches) ? parsed.pitches : [],
            sentBriefs: Array.isArray(parsed.sentBriefs) ? parsed.sentBriefs : [],
            packages:
              Array.isArray(parsed.packages) && parsed.packages.length > 0
                ? parsed.packages
                : INITIAL_PACKAGES,
            mediaKitProfile: parsed.mediaKitProfile ?? INITIAL_MEDIA_KIT_PROFILE,
            availabilityLabel: parsed.availabilityLabel || 'Available for Q1',
            ledgerEntries:
              Array.isArray(parsed.ledgerEntries) && parsed.ledgerEntries.length > 0
                ? parsed.ledgerEntries
                : INITIAL_LEDGER_ENTRIES,
            payoutMethods:
              Array.isArray(parsed.payoutMethods) && parsed.payoutMethods.length > 0
                ? parsed.payoutMethods
                : INITIAL_PAYOUT_METHODS,
            confirmedCreatorIds: Array.isArray(parsed.confirmedCreatorIds)
              ? parsed.confirmedCreatorIds
              : ['maya-lin', 'devon-brooks', 'aria-patel'],
            collabStep:
              typeof parsed.collabStep === 'number' &&
              parsed.collabStep >= 0 &&
              parsed.collabStep <= 5
                ? parsed.collabStep
                : 2,
            collabRole: parsed.collabRole === 'brand' ? 'brand' : 'creator',
            loggedIssues: Array.isArray(parsed.loggedIssues) ? parsed.loggedIssues : [],
            mutualRatings: Array.isArray(parsed.mutualRatings) ? parsed.mutualRatings : [],
          });
        }
      } catch {
        // ignore corrupted storage
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state, hydrated]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const openJoinModal = useCallback((defaultRole: 'creator' | 'brand' = 'creator') => {
    setJoinRole(defaultRole);
    setJoinError('');
    setJoinOpen(true);
  }, []);

  const setJoinedProfile = useCallback(
    (profile: JoinedUserProfile) => {
      setState((prev) => {
        const key = profile.email.toLowerCase();
        const nextProfiles = [
          profile,
          ...prev.profiles.filter((p) => p.email.toLowerCase() !== key),
        ];
        return { ...prev, joinedProfile: profile, profiles: nextProfiles };
      });
      showToast(
        `Welcome to Collabs, ${profile.name}. Your ${
          profile.role === 'creator' ? 'creator' : 'brand'
        } profile is ready.`
      );
    },
    [showToast]
  );

  const switchProfile = useCallback(
    (email: string) => {
      setState((prev) => {
        const match = prev.profiles.find(
          (p) => p.email.toLowerCase() === email.toLowerCase()
        );
        if (!match) return prev;
        showToast(`Switched to ${match.name} (${match.role}).`);
        return { ...prev, joinedProfile: match };
      });
    },
    [showToast]
  );

  const signOutProfile = useCallback(() => {
    setState((prev) => ({ ...prev, joinedProfile: null }));
    showToast('Signed out of your Collabs preview profile.');
  }, [showToast]);

  const submitPitch = useCallback(
    (pitch: Omit<PitchSubmission, 'submittedAt'>) => {
      const submitted: PitchSubmission = {
        ...pitch,
        submittedAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        pitches: [submitted, ...prev.pitches.filter((p) => p.briefId !== pitch.briefId)],
      }));
      showToast(`Pitch sent for ${pitch.briefTitle}.`);
    },
    [showToast]
  );

  const sendCreatorBrief = useCallback(
    (record: Omit<SentBriefRecord, 'id' | 'sentAt'>) => {
      const newRecord: SentBriefRecord = {
        ...record,
        id: `sb-${Date.now()}`,
        sentAt: new Date().toISOString(),
      };
      const newLedger: LedgerEntry = {
        id: `led-${Date.now()}`,
        campaignTitle: `${record.campaignName} — ${record.creatorName}`,
        brand: record.campaignName,
        milestoneLabel: 'Funded in Escrow',
        releaseMeta: 'Awaiting Creator Acceptance',
        method: 'Escrow Locked',
        status: 'locked',
        amount: record.budget,
        date: `Target ${record.targetDate}`,
        referenceId: `ESC-${Math.floor(89700 + Math.random() * 900)}`,
      };
      setState((prev) => ({
        ...prev,
        sentBriefs: [newRecord, ...prev.sentBriefs],
        ledgerEntries: [newLedger, ...prev.ledgerEntries],
      }));
      showToast(`Brief sent to ${record.creatorName} and milestone added to escrow.`);
    },
    [showToast]
  );

  const addCampaignBrief = useCallback(
    (brief: Omit<BrandBrief, 'id' | 'status' | 'spotsFilled' | 'createdByUser'>): BrandBrief => {
      const newBrief: BrandBrief = {
        ...brief,
        id: `brief-${Date.now()}`,
        status: 'Escrow Funded',
        spotsFilled: 0,
        createdByUser: true,
      };
      setState((prev) => ({
        ...prev,
        briefs: [newBrief, ...prev.briefs],
      }));
      showToast(`Campaign "${brief.title}" published to Marketplace.`);
      return newBrief;
    },
    [showToast]
  );

  const addCreatorPackage = useCallback(
    (pkg: Omit<CreatorPackage, 'id'>) => {
      setState((prev) => ({
        ...prev,
        packages: [...prev.packages, { ...pkg, id: `pkg-${Date.now()}` }],
      }));
      showToast(`Package "${pkg.title}" added to media kit.`);
    },
    [showToast]
  );

  const removeCreatorPackage = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        packages: prev.packages.filter((p) => p.id !== id),
      }));
      showToast('Package removed from media kit.');
    },
    [showToast]
  );

  const saveMediaKitProfile = useCallback(
    (profile: MediaKitProfile) => {
      setState((prev) => ({
        ...prev,
        mediaKitProfile: { ...profile, publishedAt: new Date().toISOString() },
      }));
      showToast(`Media kit published at collabs.io/${profile.handle.replace(/^@/, '')}.`);
    },
    [showToast]
  );

  const setAvailabilityLabel = useCallback((label: string) => {
    setState((prev) => ({ ...prev, availabilityLabel: label }));
  }, []);

  const toggleConfirmCreator = useCallback((creatorId: string) => {
    setState((prev) => {
      const exists = prev.confirmedCreatorIds.includes(creatorId);
      return {
        ...prev,
        confirmedCreatorIds: exists
          ? prev.confirmedCreatorIds.filter((id) => id !== creatorId)
          : [...prev.confirmedCreatorIds, creatorId],
      };
    });
  }, []);

  const releaseEscrowEntry = useCallback(
    (id: string) => {
      const defaultRail =
        state.payoutMethods.find((p) => p.isDefault)?.type ?? 'Instant ACH';
      setState((prev) => ({
        ...prev,
        ledgerEntries: prev.ledgerEntries.map((entry) =>
          entry.id === id
            ? {
                ...entry,
                status: 'released',
                method: defaultRail,
                milestoneLabel: 'Milestone Released',
                releaseMeta: 'Released in 1m 24s',
                date: 'Just now',
              }
            : entry
        ),
      }));
      showToast(`Escrow funds released via ${defaultRail}.`);
    },
    [showToast, state.payoutMethods]
  );

  const addPayoutMethod = useCallback(
    (method: Omit<PayoutMethod, 'id' | 'isDefault'>) => {
      const newMethod: PayoutMethod = {
        ...method,
        id: `pm-${Date.now()}`,
        isDefault: true,
      };
      setState((prev) => ({
        ...prev,
        payoutMethods: [
          newMethod,
          ...prev.payoutMethods.map((m) => ({ ...m, isDefault: false })),
        ],
      }));
      showToast(`${method.institution} (•••• ${method.lastFour}) connected as default.`);
    },
    [showToast]
  );

  const setDefaultPayoutMethod = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        payoutMethods: prev.payoutMethods.map((m) => ({
          ...m,
          isDefault: m.id === id,
        })),
      }));
      showToast('Default payout method updated.');
    },
    [showToast]
  );

  const setCollabStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, collabStep: Math.max(0, Math.min(5, step)) }));
  }, []);

  const setCollabRole = useCallback((role: 'creator' | 'brand') => {
    setState((prev) => ({ ...prev, collabRole: role }));
  }, []);

  const logCollabIssue = useCallback(
    (issue: string) => {
      setState((prev) => ({
        ...prev,
        loggedIssues: [issue, ...prev.loggedIssues.filter((item) => item !== issue)],
      }));
      showToast(`Issue logged: ${issue}. Collabs mediation notified.`);
    },
    [showToast]
  );

  const submitMutualRating = useCallback(
    (rating: Omit<MutualRatingRecord, 'submittedAt'>) => {
      setState((prev) => ({
        ...prev,
        mutualRatings: [
          { ...rating, submittedAt: new Date().toISOString() },
          ...prev.mutualRatings,
        ],
      }));
      showToast(`Verified ${rating.stars}.0 rating published for ${rating.target}.`);
    },
    [showToast]
  );

  const handleJoinSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = joinName.trim();
    const trimmedEmail = joinEmail.trim();
    const trimmedHandle = joinHandle.trim();
    if (!trimmedName || !trimmedEmail.includes('@') || !trimmedHandle) {
      setJoinError('Please complete your name, a valid email, and handle or company.');
      return;
    }
    setJoinedProfile({
      role: joinRole,
      name: trimmedName,
      email: trimmedEmail,
      handleOrCompany: trimmedHandle,
      joinedAt: new Date().toISOString(),
    });
    setJoinOpen(false);
    setJoinName('');
    setJoinEmail('');
    setJoinHandle('');
  };

  const value = useMemo<CollabsContextValue>(
    () => ({
      ...state,
      hydrated,
      openJoinModal,
      setJoinedProfile,
      switchProfile,
      signOutProfile,
      submitPitch,
      sendCreatorBrief,
      addCampaignBrief,
      addCreatorPackage,
      removeCreatorPackage,
      saveMediaKitProfile,
      setAvailabilityLabel,
      toggleConfirmCreator,
      releaseEscrowEntry,
      addPayoutMethod,
      setDefaultPayoutMethod,
      setCollabStep,
      setCollabRole,
      logCollabIssue,
      submitMutualRating,
      showToast,
    }),
    [
      state,
      hydrated,
      openJoinModal,
      setJoinedProfile,
      switchProfile,
      signOutProfile,
      submitPitch,
      sendCreatorBrief,
      addCampaignBrief,
      addCreatorPackage,
      removeCreatorPackage,
      saveMediaKitProfile,
      setAvailabilityLabel,
      toggleConfirmCreator,
      releaseEscrowEntry,
      addPayoutMethod,
      setDefaultPayoutMethod,
      setCollabStep,
      setCollabRole,
      logCollabIssue,
      submitMutualRating,
      showToast,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <CollabsContext.Provider value={value}>
        {children}

      <ModalShell
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        title={state.joinedProfile ? 'Your Account' : 'Join Collabs'}
        subtitle={
          state.joinedProfile
            ? 'Go inside your workspace or manage your profile.'
            : 'Start collaborating with vetted creators and modern brands.'
        }
      >
        {state.joinedProfile ? (
          <div className="flex flex-col gap-5">
            <div className="bg-panel border border-hairline rounded-2xl p-5 flex flex-col gap-1.5">
              <div className="text-xs font-medium text-ink-muted">
                {state.joinedProfile.role === 'creator' ? 'Creator Account' : 'Brand Account'}
              </div>
              <div className="font-display text-lg font-semibold text-ink">
                {state.joinedProfile.name}
              </div>
              <div className="text-sm text-ink-muted">{state.joinedProfile.email}</div>
              <div className="text-sm text-ink font-medium mt-1">
                {state.joinedProfile.handleOrCompany}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 bg-panel/60 rounded-2xl p-4 border border-hairline">
              <div>
                <div className="font-tabular text-xl font-semibold text-ink">
                  {state.pitches.length}
                </div>
                <div className="text-xs text-ink-muted">Submitted pitches</div>
              </div>
              <div>
                <div className="font-tabular text-xl font-semibold text-ink">
                  {state.sentBriefs.length}
                </div>
                <div className="text-xs text-ink-muted">Briefs sent</div>
              </div>
            </div>
            <Link
              href="/dashboard"
              onClick={() => setJoinOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-ink text-white py-3 px-5 rounded-full text-sm font-medium hover:bg-ink/90 btn-press"
            >
              <span>
                Go to {state.joinedProfile.role === 'brand' ? 'Brand' : 'Creator'} Dashboard
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>

            <div className="grid grid-cols-2 gap-2.5 text-xs font-medium">
              <Link
                href="/profile"
                onClick={() => setJoinOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-panel border border-hairline text-ink hover:border-ink/40 transition-colors"
              >
                <span>My Profile</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
              </Link>
              <Link
                href="/collab-flow"
                onClick={() => setJoinOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-panel border border-hairline text-ink hover:border-ink/40 transition-colors"
              >
                <span>Collab Flow</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
              </Link>
              <Link
                href="/payouts"
                onClick={() => setJoinOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-panel border border-hairline text-ink hover:border-ink/40 transition-colors"
              >
                <span>Payouts</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
              </Link>
              <Link
                href="/onboarding/status"
                onClick={() => setJoinOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-panel border border-hairline text-ink hover:border-ink/40 transition-colors"
              >
                <span>Verification</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
              </Link>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-hairline">
              <button
                type="button"
                onClick={() => {
                  signOutProfile();
                  setJoinOpen(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-hairline text-xs font-medium text-ink-muted hover:text-ink hover:bg-panel transition-colors"
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" />
                <span>Sign out</span>
              </button>
              <button
                type="button"
                onClick={() => setJoinOpen(false)}
                className="px-4 py-2 rounded-full text-xs font-medium text-ink hover:bg-panel transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleJoinSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-1 p-1 bg-panel rounded-full border border-hairline">
              {(
                [
                  { id: 'creator', label: "I'm a Creator" },
                  { id: 'brand', label: "I'm a Brand" },
                ] as const
              ).map((option) => {
                const active = joinRole === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setJoinRole(option.id)}
                    className={`relative py-2 px-4 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                      active ? 'text-white' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="join-role-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full bg-ink shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="join-name" className="text-xs font-medium text-ink">
                Full name
              </label>
              <input
                id="join-name"
                type="text"
                value={joinName}
                onChange={(e) => setJoinName(e.target.value)}
                placeholder="Jordan Ellis"
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="join-email" className="text-xs font-medium text-ink">
                Work or creator email
              </label>
              <input
                id="join-email"
                type="email"
                value={joinEmail}
                onChange={(e) => setJoinEmail(e.target.value)}
                placeholder="jordan@studio.co"
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="join-handle" className="text-xs font-medium text-ink">
                {joinRole === 'creator' ? 'Primary social handle' : 'Brand or company name'}
              </label>
              <input
                id="join-handle"
                type="text"
                value={joinHandle}
                onChange={(e) => setJoinHandle(e.target.value)}
                placeholder={joinRole === 'creator' ? '@jordancreates' : 'Solstice Skincare'}
                className="w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
              />
            </div>

            {joinError && (
              <p className="text-xs text-red-700 font-medium" role="alert">
                {joinError}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-1 py-3 px-6 rounded-full bg-ink text-white text-sm font-medium hover:bg-ink/90 transition-colors"
            >
              {joinRole === 'creator' ? 'Create free creator account' : 'Create brand workspace'}
            </button>
          </form>
        )}
      </ModalShell>

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: PREMIUM_EASE }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-ink text-white px-5 py-3.5 rounded-2xl shadow-[0_20px_48px_-16px_rgba(17,17,17,0.35)] max-w-md"
            role="status"
            aria-live="polite"
          >
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={SPRING_SNAPPY}
              className="shrink-0"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </motion.span>
            <span className="text-sm font-medium">{toastMessage}</span>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="Dismiss notification"
              className="text-white/70 hover:text-white transition-colors ml-1 shrink-0 btn-press"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      </CollabsContext.Provider>
    </MotionConfig>
  );
}

export function useCollabs(): CollabsContextValue {
  const ctx = useContext(CollabsContext);
  if (!ctx) {
    throw new Error('useCollabs must be used inside CollabsProvider');
  }
  return ctx;
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import { useCollabs } from '@/components/CollabsProvider';
import { profileApi } from '@/lib/api/profile';
import type { ProfilePortfolioData } from '@/lib/mock-data';

export function useProfilePortfolio() {
  const { hydrated, joinedProfile } = useCollabs();
  const [roleOverride, setRoleOverride] = useState<'creator' | 'brand' | null>(null);
  const effectiveRole: 'creator' | 'brand' =
    roleOverride ?? (joinedProfile?.role === 'brand' ? 'brand' : 'creator');

  const [portfolio, setPortfolio] = useState<ProfilePortfolioData | null>(null);

  useEffect(() => {
    let active = true;
    profileApi.getProfile(effectiveRole).then((res) => {
      if (!active) return;
      setPortfolio(res.data);
    });
    return () => {
      active = false;
    };
  }, [effectiveRole]);

  const loading = !hydrated || !portfolio || portfolio.role !== effectiveRole;

  const profileView = useMemo(() => {
    if (!portfolio) return null;
    const matchesSignedInRole = joinedProfile?.role === effectiveRole;

    const handle = matchesSignedInRole
      ? joinedProfile.role === 'brand'
        ? `@${(joinedProfile.handleOrCompany || 'brand').toLowerCase().replace(/[^a-z0-9]/g, '') || 'brand'}`
        : joinedProfile.handleOrCompany.startsWith('@')
          ? joinedProfile.handleOrCompany
          : `@${joinedProfile.handleOrCompany}`
      : portfolio.handle;

    const displayName = matchesSignedInRole ? joinedProfile.name : portfolio.displayName;
    const bio =
      matchesSignedInRole && joinedProfile.role === 'brand' && joinedProfile.brandBio
        ? joinedProfile.brandBio
        : portfolio.bio;

    return {
      ...portfolio,
      handle,
      displayName,
      bio,
    };
  }, [portfolio, effectiveRole, joinedProfile]);

  return {
    hydrated,
    loading,
    effectiveRole,
    setRoleOverride,
    profileView,
  };
}

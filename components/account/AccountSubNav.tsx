'use client';

import Link from 'next/link';
import { useCollabs } from '@/components/CollabsProvider';
import { cn } from '@/lib/utils';

type AccountSubNavKey = 'profile' | 'edit' | 'notifications' | 'settings' | 'help';

const ACCOUNT_SUBNAV_ITEMS: Array<{
  id: AccountSubNavKey;
  label: string;
  href: string;
}> = [
  { id: 'profile', label: 'Profile', href: '/me' },
  { id: 'edit', label: 'Edit profile', href: '/me?edit=1' },
  { id: 'notifications', label: 'Notifications', href: '/notifications' },
  { id: 'settings', label: 'Account settings', href: '/onboarding/status' },
  { id: 'help', label: 'Help & support', href: '/help' },
];

export function AccountSubNav({ active }: { active: AccountSubNavKey }) {
  const { joinedProfile } = useCollabs();

  if (joinedProfile) {
    return null;
  }

  return (
    <div className="border-b border-hairline bg-[#F7F7F5]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 flex items-center gap-6 overflow-x-auto">
        {ACCOUNT_SUBNAV_ITEMS.map((item) => {
          const isActive = item.id === active;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                'py-3 text-[13px] border-b-2 whitespace-nowrap transition-colors',
                isActive
                  ? 'font-semibold text-ink border-ink'
                  : 'font-medium text-ink-muted hover:text-ink border-transparent'
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

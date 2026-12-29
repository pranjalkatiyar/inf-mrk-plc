'use client';

import { CheckCircle2, Instagram, Link2, Music2, Youtube } from 'lucide-react';
import { cn } from '@/lib/utils';

export const SOCIAL_CHANNEL_META = [
  { id: 'tiktok', label: 'TikTok', icon: Music2 },
  { id: 'instagram', label: 'Instagram', icon: Instagram },
  { id: 'youtube', label: 'YouTube', icon: Youtube },
] as const;

export function SocialPlatformIcon({
  platform,
  className = 'w-4 h-4',
}: {
  platform: 'tiktok' | 'instagram' | 'youtube' | string;
  className?: string;
}) {
  const key = platform.toLowerCase();
  if (key === 'instagram') return <Instagram className={className} />;
  if (key === 'youtube') return <Youtube className={className} />;
  return <Music2 className={className} />;
}

export function SocialConnectPills({
  selected,
  onToggle,
  className,
}: {
  selected: string[];
  onToggle: (channelLabel: string) => void;
  className?: string;
}) {
  return (
    <div className={cn('grid grid-cols-3 gap-2.5', className)}>
      {SOCIAL_CHANNEL_META.map(({ id, label, icon: Icon }) => {
        const connected = selected.includes(label);
        return (
          <button
            key={id}
            type="button"
            onClick={() => onToggle(label)}
            aria-pressed={connected}
            className={cn(
              'rounded-xl py-2.5 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all whitespace-nowrap btn-press',
              connected
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-hairline bg-card text-ink hover:bg-panel'
            )}
          >
            {connected ? (
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-700" />
            ) : (
              <Link2 className="w-3.5 h-3.5 shrink-0 text-ink-muted" />
            )}
            <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

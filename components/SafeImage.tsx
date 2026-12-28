'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  sizes?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className,
  containerClassName,
  priority = false,
  sizes,
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center bg-panel text-ink-muted p-4',
          fill ? 'absolute inset-0' : '',
          containerClassName
        )}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-5 h-5 mb-2 opacity-60" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="text-xs font-medium text-ink-muted text-center">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      className={cn('object-cover', className)}
      onError={() => setHasError(true)}
    />
  );
}

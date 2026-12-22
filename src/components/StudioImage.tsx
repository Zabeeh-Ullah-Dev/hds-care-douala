import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function StudioImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'lazy',
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-surface-muted text-ink-secondary ${className}`}
      >
        <Wrench className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block w-full object-cover ${className}`}
    />
  );
}

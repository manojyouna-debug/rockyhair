import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SalonImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#08152D] via-[#10264A] to-[#050B1A] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#00B7FF]/40 bg-[#050B1A]/70 text-[#00E5FF]">
          <Scissors className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-semibold tracking-wide text-white">
          {fallbackTitle || 'Rocky Hair Salon'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

import { useState } from 'react';
import { Trees } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#174B35]/15 via-[#D8C3A1]/25 to-[#8BAF75]/20 text-[#252B27] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Trees className="w-8 h-8 text-[#174B35] mb-2.5 shrink-0" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-[#252B27]">
          {fallbackTitle || alt}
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

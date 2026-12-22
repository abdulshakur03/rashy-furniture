import { useState, useEffect } from 'react';
import { Armchair } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  accentColor?: string;
}

/**
 * Resilient image component with graceful fallback to a local high-res asset
 * or a styled architectural placeholder so broken image icons never render.
 */
export function SafeImage({
  src,
  alt,
  fallbackSrc,
  className = '',
  loading = 'lazy',
  accentColor,
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);
  const [failedCompletely, setFailedCompletely] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setTriedFallback(false);
    setFailedCompletely(false);
  }, [src]);

  const handleError = () => {
    if (!triedFallback && fallbackSrc && fallbackSrc !== currentSrc) {
      setTriedFallback(true);
      setCurrentSrc(fallbackSrc);
    } else {
      setFailedCompletely(true);
    }
  };

  if (failedCompletely) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-surface-container text-on-surface-variant p-4 text-center ${className}`}
        style={accentColor ? { backgroundColor: accentColor, color: '#fbf9f4' } : undefined}
        role="img"
        aria-label={alt}
      >
        <Armchair className="w-8 h-8 opacity-60 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium opacity-80 max-w-[160px] truncate">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}

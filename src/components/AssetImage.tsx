import { useEffect, useState } from 'react';
import { Box } from 'lucide-react';

interface AssetImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function AssetImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: AssetImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#14181F] text-[#94A3B8] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Box className="w-8 h-8 opacity-60 text-[#38C6FF]" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

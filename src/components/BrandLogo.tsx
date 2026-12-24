interface BrandLogoProps {
  heightClass?: string;
  className?: string;
}

export function BrandLogo({ heightClass = 'h-7', className = '' }: BrandLogoProps) {
  return (
    <img
      src="./assets/brand/iocus-logo.png"
      alt="iOcus Rise"
      decoding="async"
      className={`${heightClass} w-auto object-contain select-none shrink-0 ${className}`}
    />
  );
}

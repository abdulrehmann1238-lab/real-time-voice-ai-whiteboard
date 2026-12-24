import { PRODUCT_NAME } from '../../data/demoData';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  lightText?: boolean;
}

export function BrandLogo({ size = 'md', showText = true, lightText = false }: BrandLogoProps) {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 36 : 28;
  const textClass = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          fill={lightText ? '#2E3B38' : '#526C60'}
        />
        <circle cx="11.5" cy="18" r="2.75" fill="#F6F5F0" />
        <circle cx="24.5" cy="12" r="2.5" fill="#C6A77B" />
        <circle cx="24.5" cy="24" r="2.5" fill="#F6F5F0" />
        <path
          d="M14 16.8L22.2 13M14 19.2L22.2 23"
          stroke="#F6F5F0"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <span
          className={`font-display font-semibold tracking-tight ${textClass} ${
            lightText ? 'text-[#F6F5F0]' : 'text-[var(--text-primary)]'
          }`}
        >
          {PRODUCT_NAME}
        </span>
      )}
    </div>
  );
}

interface TrackierLogoProps {
  inverted?: boolean;
  className?: string;
}

export function TrackierLogo({ inverted = false, className = '' }: TrackierLogoProps) {
  const textColor = inverted ? '#FFFFFF' : '#142D59';
  const markBg = inverted ? '#2563EB' : '#142D59';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="10" fill={markBg} />
        <path d="M10 13.5H30V18H22.5V29.5H17.5V18H10V13.5Z" fill="#FFFFFF" />
        <circle cx="28.5" cy="26.5" r="3.5" fill="#14B8A6" />
      </svg>
      <span
        className="font-display text-xl font-extrabold tracking-tight"
        style={{ color: textColor }}
      >
        Trackier
      </span>
    </span>
  );
}

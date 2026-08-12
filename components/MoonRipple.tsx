export default function MoonRipple({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <circle cx="100" cy="60" r="22" fill="var(--color-gold)" opacity="0.9" />
      <path
        d="M92 42a24 24 0 1 0 0 36 30 30 0 1 1 0-36Z"
        fill="var(--color-night)"
        opacity="0.55"
      />
      <circle cx="100" cy="150" r="14" stroke="var(--color-sage)" strokeWidth="1" opacity="0.5" />
      <circle cx="100" cy="150" r="30" stroke="var(--color-sage)" strokeWidth="1" opacity="0.35" />
      <circle cx="100" cy="150" r="48" stroke="var(--color-sage)" strokeWidth="1" opacity="0.2" />
      <circle cx="100" cy="150" r="68" stroke="var(--color-sage)" strokeWidth="1" opacity="0.1" />
    </svg>
  );
}

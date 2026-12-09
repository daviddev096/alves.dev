export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#5B3FFF" />
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fontSize="19"
        fontWeight="700"
        fill="#ffffff"
        style={{ fontFamily: 'var(--font-jbmono), ui-monospace, monospace' }}
      >
        {'{a}'}
      </text>
      <rect x="13" y="35" width="22" height="3" rx="1.5" fill="#FFB020" />
    </svg>
  );
}

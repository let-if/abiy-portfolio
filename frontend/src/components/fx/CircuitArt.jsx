// Generated cover used when a project has no image
export default function CircuitArt({ className = '' }) {
  return (
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" className={`text-accent ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="ca-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity=".28" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity=".08" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#ca-g)" />
      <g fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".5">
        <path d="M0 40H80V90H140" />
        <path d="M400 180H300V140H250" />
        <path d="M60 225V170H120V150" />
        <path d="M340 0V50H290V80" />
        <path d="M0 150H40V120" />
        <path d="M400 100H360V60" />
      </g>
      <g fill="currentColor" opacity=".7">
        <circle cx="140" cy="90" r="4" />
        <circle cx="250" cy="140" r="4" />
        <circle cx="120" cy="150" r="4" />
        <circle cx="290" cy="80" r="4" />
        <circle cx="40" cy="120" r="4" />
        <circle cx="360" cy="60" r="4" />
      </g>
      <path d="M215 55 172 120h36l-9 50 46-68h-37l7-47z" fill="currentColor" opacity=".9" />
    </svg>
  );
}

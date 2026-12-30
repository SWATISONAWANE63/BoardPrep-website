export default function HeroIllustration() {
  return (
    <svg viewBox="0 0 440 360" role="img" aria-label="Books, an exam sheet and a graduation cap" className="h-auto w-full max-w-md">
      <circle cx="225" cy="180" r="165" fill="#e0e7ff" />
      <rect x="130" y="55" width="170" height="215" rx="14" fill="#fff" stroke="#c7d2fe" strokeWidth="3" />
      {[105, 145, 185, 225].map((y, i) => (
        <g key={y}>
          <circle cx="162" cy={y} r="11" fill={i < 3 ? '#4f46e5' : '#e2e8f0'} />
          {i < 3 && <path d={`M157 ${y}l4 4 7-8`} fill="none" stroke="#fff" strokeWidth="3" />}
          <rect x="186" y={y - 5} width={i % 2 ? 70 : 90} height="10" rx="5" fill="#cbd5e1" />
        </g>
      ))}
      <rect x="85" y="270" width="250" height="28" rx="7" fill="#2563eb" />
      <rect x="105" y="298" width="255" height="28" rx="7" fill="#7c3aed" />
      <rect x="100" y="276" width="12" height="16" fill="#bfdbfe" />
      <rect x="120" y="304" width="12" height="16" fill="#ddd6fe" />
      <path d="M300 40l75 30-75 30-75-30z" fill="#0f172a" />
      <path d="M262 88v32c20 18 56 18 76 0V88l-38 15z" fill="#1e293b" />
      <path d="M367 74v48" stroke="#f59e0b" strokeWidth="5" />
      <circle cx="367" cy="128" r="9" fill="#f59e0b" />
    </svg>
  )
}

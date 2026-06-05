export default function HexagonLogo({ size = 120, animated = true }) {
  return (
    <div className={`relative ${animated ? 'animate-float' : ''}`} style={{ width: size, height: size * 1.15 }}>
      {/* Outer glow ring */}
      <div
        className="absolute inset-0 hexagon opacity-20 animate-pulse-gold"
        style={{ background: 'linear-gradient(135deg, #C9A84C, #8B6914)' }}
      />
      {/* Main hexagon */}
      <div
        className="absolute inset-1 hexagon"
        style={{ background: 'linear-gradient(135deg, #0D1B2A, #112236)' }}
      />
      {/* Inner gold ring */}
      <div
        className="absolute inset-2 hexagon opacity-60"
        style={{ background: 'linear-gradient(135deg, #C9A84C22, #8B691400)', border: '1px solid #C9A84C44' }}
      />
      {/* Icon content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
        {/* Mountain peaks SVG */}
        <svg width={size * 0.42} height={size * 0.28} viewBox="0 0 50 33" fill="none">
          {/* Mountain */}
          <path d="M5 30 L18 8 L31 30Z" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M20 30 L33 12 L46 30Z" fill="none" stroke="#F0D080" strokeWidth="1.5" strokeLinejoin="round"/>
          {/* Snow cap */}
          <path d="M18 8 L22 15 L14 15Z" fill="#C9A84C" opacity="0.6"/>
          <path d="M33 12 L37 19 L29 19Z" fill="#F0D080" opacity="0.5"/>
        </svg>
        {/* Neural network dots */}
        <svg width={size * 0.38} height={size * 0.2} viewBox="0 0 46 24" fill="none">
          {/* Nodes */}
          <circle cx="4" cy="12" r="2.5" fill="#0ABFA3"/>
          <circle cx="16" cy="5" r="2" fill="#C9A84C"/>
          <circle cx="16" cy="19" r="2" fill="#C9A84C"/>
          <circle cx="30" cy="5" r="2" fill="#C9A84C"/>
          <circle cx="30" cy="19" r="2" fill="#C9A84C"/>
          <circle cx="42" cy="12" r="2.5" fill="#0ABFA3"/>
          {/* Connections */}
          <line x1="6.5" y1="10.5" x2="14" y2="6" stroke="#C9A84C" strokeWidth="0.8" opacity="0.6"/>
          <line x1="6.5" y1="13.5" x2="14" y2="18" stroke="#C9A84C" strokeWidth="0.8" opacity="0.6"/>
          <line x1="18" y1="5" x2="28" y2="5" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5"/>
          <line x1="18" y1="19" x2="28" y2="19" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5"/>
          <line x1="18" y1="6" x2="28" y2="18" stroke="#C9A84C" strokeWidth="0.5" opacity="0.3"/>
          <line x1="18" y1="18" x2="28" y2="6" stroke="#C9A84C" strokeWidth="0.5" opacity="0.3"/>
          <line x1="32" y1="6" x2="39.5" y2="10.5" stroke="#C9A84C" strokeWidth="0.8" opacity="0.6"/>
          <line x1="32" y1="18" x2="39.5" y2="13.5" stroke="#C9A84C" strokeWidth="0.8" opacity="0.6"/>
        </svg>
        {/* Brand text */}
        <span
          className="font-syne font-bold text-gold"
          style={{ fontSize: size * 0.115, letterSpacing: '0.05em', marginTop: 2 }}
        >
          AtlasDZ
        </span>
      </div>
    </div>
  )
}

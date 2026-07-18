function CatIllustration({ className }) {
  return (
    <svg
      className={className}
      width="200"
      height="220"
      viewBox="0 0 220 240"
      role="img"
      aria-label="Cute cat illustration"
    >
      <g fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {/* tail */}
        <path d="M172,188 C208,192 222,148 196,126 C182,114 166,126 176,142" />

        {/* body */}
        <path d="M60,222 C38,222 32,182 44,150 C55,120 80,110 110,110 C140,110 165,120 176,150 C188,182 182,222 160,222 Z" />

        {/* paws */}
        <path d="M82,222 L82,206" />
        <path d="M138,222 L138,206" />

        {/* ears */}
        <path d="M76,46 L54,4 L96,36 Z" />
        <path d="M144,46 L166,4 L124,36 Z" />
        <path d="M78,36 L68,16 L90,32" />
        <path d="M142,36 L152,16 L130,32" />

        {/* head */}
        <circle cx="110" cy="80" r="54" />

        {/* eyes */}
        <circle cx="90" cy="76" r="8" />
        <circle cx="130" cy="76" r="8" />

        {/* nose + mouth */}
        <path d="M104,94 L116,94 L110,102 Z" fill="#111" />
        <path d="M110,102 Q100,114 90,104" />
        <path d="M110,102 Q120,114 130,104" />

        {/* whiskers */}
        <path d="M56,88 L18,82" />
        <path d="M54,98 L14,98" />
        <path d="M56,108 L18,114" />
        <path d="M164,88 L202,82" />
        <path d="M166,98 L206,98" />
        <path d="M164,108 L202,114" />
      </g>

      {/* pupils */}
      <circle cx="90" cy="76" r="3" fill="#111" />
      <circle cx="130" cy="76" r="3" fill="#111" />
    </svg>
  )
}

export default CatIllustration

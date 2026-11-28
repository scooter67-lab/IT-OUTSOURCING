export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_75%_55%,#0a2a66_0%,#061636_35%,#030a19_70%)]" />

      {/* Glowing blue swooshes on the right, like the reference */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="hb-swoosh-top" x1="900" y1="0" x2="1600" y2="500" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0a3d9e" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#0b5ad6" stopOpacity="0.55" />
            <stop offset="1" stopColor="#0d7bf2" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="hb-swoosh-bottom" x1="1000" y1="900" x2="1600" y2="500" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0b4fd0" stopOpacity="0.15" />
            <stop offset="0.6" stopColor="#0d6cf0" stopOpacity="0.6" />
            <stop offset="1" stopColor="#19c9f7" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="hb-edge" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#19c9f7" stopOpacity="0" />
            <stop offset="0.5" stopColor="#19c9f7" stopOpacity="0.8" />
            <stop offset="1" stopColor="#1a8cf0" stopOpacity="0.2" />
          </linearGradient>
          <filter id="hb-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <filter id="hb-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        <path
          d="M1010 0C1060 120 1010 210 1120 290C1240 380 1420 330 1600 420V0Z"
          fill="url(#hb-swoosh-top)"
          filter="url(#hb-soft)"
        />
        <path
          d="M1010 0C1060 120 1010 210 1120 290C1240 380 1420 330 1600 420"
          stroke="url(#hb-edge)"
          strokeWidth="2"
          filter="url(#hb-glow)"
        />
        <path
          d="M980 900C1120 800 1260 830 1380 720C1470 640 1520 560 1600 540V900Z"
          fill="url(#hb-swoosh-bottom)"
          filter="url(#hb-soft)"
        />
        <path
          d="M980 900C1120 800 1260 830 1380 720C1470 640 1520 560 1600 540"
          stroke="url(#hb-edge)"
          strokeWidth="2.5"
          filter="url(#hb-glow)"
        />
      </svg>

      {/* Dot grids */}
      <div className="absolute left-0 top-0 h-56 w-56 bg-[radial-gradient(circle,rgba(56,189,248,0.35)_1px,transparent_1.5px)] bg-[length:18px_18px] [mask-image:radial-gradient(circle_at_top_left,black,transparent_70%)]" />
      <div className="absolute bottom-0 right-0 h-64 w-80 bg-[radial-gradient(circle,rgba(56,189,248,0.35)_1px,transparent_1.5px)] bg-[length:18px_18px] [mask-image:radial-gradient(circle_at_bottom_right,black,transparent_70%)]" />

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030a19] to-transparent" />
    </div>
  );
}

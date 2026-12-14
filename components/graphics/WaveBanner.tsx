/**
 * Decorative banner: rows of thin violet ribbons that sway in a slow wave, with a few
 * connected nodes riding on top. Pure SVG + CSS, so it costs no image download.
 * Static under prefers-reduced-motion.
 */
const RIBBONS = 46;

export function WaveBanner({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`glow-frame relative h-36 overflow-hidden rounded-[20px] bg-[radial-gradient(ellipse_at_70%_50%,#3b08a8_0%,#22005e_45%,#0d0a24_100%)] sm:h-44 ${className}`}
    >
      <div className="absolute inset-y-0 left-0 flex w-[200%] motion-safe:animate-[wave-drift_28s_linear_infinite]">
        {[0, 1].map((copy) => (
          <svg
            key={copy}
            viewBox="0 0 1200 200"
            preserveAspectRatio="none"
            className="h-full w-1/2 shrink-0"
          >
            <defs>
              <linearGradient id={`rib-${copy}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#eee9fa" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#a68bfa" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#5b16e8" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            {Array.from({ length: RIBBONS }, (_, i) => {
              const x = (i / RIBBONS) * 1200;
              // One full sine period across the tile so the two copies join seamlessly
              const phase = (i / RIBBONS) * Math.PI * 2;
              const y = 100 + Math.sin(phase) * 46;
              const h = 70 + Math.cos(phase) * 30;
              const skew = Math.cos(phase) * 22;
              return (
                <path
                  key={i}
                  d={`M${x} ${y - h / 2} q ${8 + skew} ${h / 2} 0 ${h} l 11 0 q ${8 + skew} ${-h / 2} 0 ${-h} Z`}
                  fill={`url(#rib-${copy})`}
                  opacity={0.35 + ((Math.sin(phase) + 1) / 2) * 0.6}
                />
              );
            })}
          </svg>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/70 via-transparent to-ink-deep/40" />
    </div>
  );
}

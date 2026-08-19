/**
 * Shared, restrained AI-motif watermark: a sparse node/line pattern used
 * as a corner accent across sections so the "intelligence artificielle"
 * thread reads consistently without ever becoming a loud background.
 * Renders as a single absolutely-positioned SVG layer, mostly a wash of
 * color, with a very light node graph that fades toward the edges.
 */
export default function AIPattern({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const stroke = tone === "dark" ? "#6bf2c4" : "#1b6fc9";
  const dot = tone === "dark" ? "#6bf2c4" : "#123a66";

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 480 480"
      fill="none"
    >
      <defs>
        <radialGradient id="aiFade" cx="30%" cy="30%" r="90%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="65%" stopColor="white" stopOpacity="0.9" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="aiMask">
          <rect width="480" height="480" fill="url(#aiFade)" />
        </mask>
      </defs>
      <g mask="url(#aiMask)">
        <g stroke={stroke} strokeOpacity={tone === "dark" ? 0.45 : 0.32} strokeWidth="1.25">
          <line x1="40" y1="60" x2="130" y2="110" />
          <line x1="130" y1="110" x2="110" y2="200" />
          <line x1="130" y1="110" x2="220" y2="80" />
          <line x1="220" y1="80" x2="300" y2="130" />
          <line x1="110" y1="200" x2="60" y2="270" />
          <line x1="110" y1="200" x2="190" y2="240" />
        </g>
        <g fill={dot} fillOpacity={tone === "dark" ? 0.55 : 0.4}>
          <circle cx="40" cy="60" r="3" />
          <circle cx="130" cy="110" r="3.5" />
          <circle cx="220" cy="80" r="3" />
          <circle cx="300" cy="130" r="3" />
          <circle cx="110" cy="200" r="3.5" />
          <circle cx="60" cy="270" r="3" />
          <circle cx="190" cy="240" r="3" />
        </g>
      </g>
    </svg>
  );
}

export default function Petal({ className = "", style }) {
  return (
    <svg viewBox="0 0 24 34" className={className} style={style} aria-hidden="true">
      <path
        d="M12 1c6 6 11 13 11 19a11 11 0 1 1-22 0C1 14 6 7 12 1Z"
        fill="url(#petal-gradient)"
        opacity="0.85"
      />
      <defs>
        <linearGradient id="petal-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d5c4" />
          <stop offset="100%" stopColor="#d99b78" />
        </linearGradient>
      </defs>
    </svg>
  );
}

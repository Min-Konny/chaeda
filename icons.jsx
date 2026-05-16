// SVG icons — thin gold linework for each trait
const Icon = ({ name, size = 28, stroke = "currentColor", className = "" }) => {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke,
    strokeWidth: 0.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
  };
  switch (name) {
    case "compass":
      return (
        <svg {...props}>
          <circle cx="16" cy="16" r="11" />
          <circle cx="16" cy="16" r="7" />
          <circle cx="16" cy="16" r="1" fill={stroke} />
          <path d="M16 5v3 M16 24v3 M5 16h3 M24 16h3" />
          <path d="M16 11l2 5-5 2-2-5z" />
        </svg>
      );
    case "rain":
      return (
        <svg {...props}>
          <path d="M9 17a5 5 0 010-10 6 6 0 0111-1 4 4 0 014 4 4 4 0 01-1 7" />
          <path d="M11 22l-1 3 M16 22l-1 3 M21 22l-1 3" />
        </svg>
      );
    case "heart":
      return (
        <svg {...props}>
          <path d="M16 26s-9-6-9-13a5 5 0 019-3 5 5 0 019 3c0 7-9 13-9 13z" />
        </svg>
      );
    case "star":
      return (
        <svg {...props}>
          <path d="M16 4l1.5 9.5L26 16l-8.5 2.5L16 28l-1.5-9.5L6 16l8.5-2.5z" />
        </svg>
      );
    case "lock":
      return (
        <svg {...props}>
          <rect x="8" y="14" width="16" height="13" rx="1.5" />
          <path d="M11 14v-3a5 5 0 0110 0v3" />
          <circle cx="16" cy="20" r="1.2" fill={stroke} />
          <path d="M16 21v3" />
        </svg>
      );
    case "ripple":
      return (
        <svg {...props}>
          <path d="M16 6c2 3 4 6 4 9a4 4 0 01-8 0c0-3 2-6 4-9z" />
          <path d="M5 22q5.5 3 11 0t11 0" />
          <path d="M3 26q6.5 3 13 0t13 0" opacity="0.55" />
        </svg>
      );
    case "flame":
      return (
        <svg {...props}>
          <path d="M16 4c1 4 6 6 6 12a6 6 0 01-12 0c0-3 1-4 2-5 0 2 1 3 2 3-1-4 1-7 2-10z" />
          <path d="M14 21c1 1 3 1 4 0" opacity="0.5" />
        </svg>
      );
    case "barcode":
      return (
        <svg {...props}>
          <path d="M5 8v16 M8 8v16 M10 8v14 M13 8v16 M15 8v12 M18 8v16 M20 8v14 M23 8v16 M26 8v12" strokeWidth="1.2" />
        </svg>
      );
    default:
      return null;
  }
};

// Decorative ornaments
const Crosshair = ({ size = 8 }) => (
  <svg width={size} height={size} viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="0.6">
    <path d="M4 0v8 M0 4h8" />
  </svg>
);

const Diamond = ({ size = 6 }) => (
  <svg width={size} height={size} viewBox="0 0 6 6" fill="currentColor">
    <path d="M3 0l3 3-3 3-3-3z" />
  </svg>
);

const Sparkle = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="0.7">
    <path d="M7 1v12 M1 7h12" />
    <path d="M3 3l8 8 M11 3l-8 8" opacity="0.4" />
  </svg>
);

window.Icon = Icon;
window.Crosshair = Crosshair;
window.Diamond = Diamond;
window.Sparkle = Sparkle;

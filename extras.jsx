const { useState: useStateE, useEffect: useEffectE, useRef: useRefE } = React;

// ─────────────────────────────────────────────────────────
// Top chrome bar — cinematic header with live data
// ─────────────────────────────────────────────────────────
const TopChrome = () => {
  const [time, setTime] = useStateE(() => new Date());
  useEffectE(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const hh = String(time.getHours()).padStart(2, "0");
  const mm = String(time.getMinutes()).padStart(2, "0");
  const ss = String(time.getSeconds()).padStart(2, "0");

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        padding: "14px 36px",
        display: "flex",
        alignItems: "center",
        gap: 28,
        fontSize: 10,
        letterSpacing: "0.4em",
        color: "var(--text-dim)",
        borderBottom: "1px solid var(--line)",
        background: "rgba(4, 6, 13, 0.4)",
        backdropFilter: "blur(8px)",
        zIndex: 5,
      }}
      className="mono"
    >
      <span style={{ color: "var(--gold)", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--gold)", boxShadow: "0 0 12px var(--gold)", animation: "rec-pulse 1.6s ease-in-out infinite" }} />
        REC
      </span>
      <span>{hh}:{mm}:{ss} JST</span>
      <span style={{ opacity: 0.5 }}>/</span>
      <span>SETAGAYA · 東京</span>
      <span style={{ opacity: 0.5 }}>/</span>
      <span>RAIN · 13°C · 湿度 84%</span>
      <span style={{ flex: 1 }} />
      <span>FILE&nbsp;NO.&nbsp;<span style={{ color: "var(--gold)" }}>01</span></span>
      <span style={{ opacity: 0.5 }}>/</span>
      <span>QUIET HEAT EDITION</span>
      <span style={{ opacity: 0.5 }}>/</span>
      <span>v 1.0.0</span>
      <style>{`@keyframes rec-pulse { 0%,100% { opacity: 1 } 50% { opacity: 0.25 } }`}</style>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// Cognitive functions card — Ti / Se / Ni / Fe
// ─────────────────────────────────────────────────────────
const COG = [
  { code: "Ti", label: "内向的思考", val: 92, role: "Dominant", desc: "論理の解剖者" },
  { code: "Se", label: "外向的感覚", val: 76, role: "Auxiliary", desc: "瞬間の観察者" },
  { code: "Ni", label: "内向的直観", val: 48, role: "Tertiary", desc: "静かな予感" },
  { code: "Fe", label: "外向的感情", val: 22, role: "Inferior", desc: "隠された熱" },
];

const CognitiveCard = () => {
  const [animated, setAnimated] = useStateE(false);
  useEffectE(() => {
    const t = setTimeout(() => setAnimated(true), 600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      style={{
        border: "1px solid var(--line)",
        background: "rgba(8, 12, 24, 0.6)",
        backdropFilter: "blur(6px)",
        padding: "20px 24px",
        position: "relative",
      }}
    >
      <div
        className="mono"
        style={{ fontSize: 10, letterSpacing: "0.4em", color: "var(--text-faint)", marginBottom: 16, display: "flex", justifyContent: "space-between" }}
      >
        <span>COGNITIVE&nbsp;FUNCTIONS</span>
        <span>認知機能</span>
      </div>
      {COG.map((c, i) => (
        <div key={c.code} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: i === COG.length - 1 ? 0 : 10 }}>
          <div className="serif-en" style={{ fontSize: 22, color: "var(--gold)", width: 36, fontStyle: "normal", fontWeight: 500, letterSpacing: "0.04em" }}>{c.code}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span className="serif-jp" style={{ fontSize: 11, color: "var(--text)", letterSpacing: "0.1em" }}>{c.label}</span>
              <span className="mono" style={{ fontSize: 9, color: "var(--text-faint)", letterSpacing: "0.3em" }}>{c.role.toUpperCase()}</span>
            </div>
            <div style={{ position: "relative", height: 2, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  height: "100%",
                  width: animated ? `${c.val}%` : "0%",
                  background: "linear-gradient(90deg, var(--gold-deep), var(--gold))",
                  transition: `width 1.4s cubic-bezier(.2,.7,.2,1) ${0.2 + i * 0.15}s`,
                }}
              />
            </div>
          </div>
          <div className="mono" style={{ fontSize: 11, color: "var(--gold-soft)", width: 32, textAlign: "right", letterSpacing: "0.05em" }}>{c.val}</div>
        </div>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// Now Listening marquee — scrolling text strip
// ─────────────────────────────────────────────────────────
const NowListening = () => {
  const items = [
    "深夜2時のコンビニ",
    "雨上がりのアスファルト",
    "ヘッドホンの低音",
    "灯りが滲む横断歩道",
    "無言の隣",
    "Lo-fi · 80 BPM",
    "コンクリートの匂い",
    "信号待ちの3秒",
  ];
  const content = (
    <>
      {items.map((it, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 24, marginRight: 36 }}>
          <span className="serif-jp" style={{ fontSize: 13, color: "var(--text-dim)", letterSpacing: "0.15em" }}>{it}</span>
          <span style={{ color: "var(--gold)" }}>◆</span>
        </span>
      ))}
    </>
  );
  return (
    <div
      style={{
        border: "1px solid var(--line)",
        background: "rgba(8, 12, 24, 0.5)",
        position: "relative",
        overflow: "hidden",
        padding: "12px 0",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="mono"
        style={{
          padding: "0 18px",
          fontSize: 9,
          letterSpacing: "0.4em",
          color: "var(--gold)",
          borderRight: "1px solid var(--line)",
          marginRight: 18,
          whiteSpace: "nowrap",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)", animation: "rec-pulse 1.6s ease-in-out infinite" }} />
        NOW&nbsp;PLAYING&nbsp;/&nbsp;再生中
      </div>
      <div style={{ flex: 1, overflow: "hidden", position: "relative", maskImage: "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)" }}>
        <div
          style={{
            display: "inline-flex",
            whiteSpace: "nowrap",
            animation: "marquee 40s linear infinite",
          }}
        >
          {content}
          {content}
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// Constellation background — stars + connecting lines
// ─────────────────────────────────────────────────────────
const Constellation = () => {
  // pre-generated constellation points
  const points = useRefE(
    Array.from({ length: 38 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1.2 + 0.4,
      d: Math.random() * 3 + 2, // twinkle duration
      delay: Math.random() * 4,
    }))
  ).current;
  // connect adjacent stars in viewBox
  const lines = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 14) lines.push([points[i], points[j], d]);
    }
  }
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity: 0.55,
        zIndex: 1,
      }}
    >
      {lines.map(([a, b, d], i) => (
        <line
          key={i}
          x1={a.x} y1={a.y} x2={b.x} y2={b.y}
          stroke="rgba(201, 169, 107, 0.15)"
          strokeWidth="0.05"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.r * 0.15}
          fill="rgba(232, 226, 208, 0.7)"
          style={{
            animation: `twinkle ${p.d}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
      <defs>
        <style>{`
          @keyframes twinkle {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 1; }
          }
        `}</style>
      </defs>
    </svg>
  );
};

// ─────────────────────────────────────────────────────────
// useReveal — IntersectionObserver-driven fade-in
// ─────────────────────────────────────────────────────────
const useReveal = (opts = {}) => {
  const ref = useRefE(null);
  const [visible, setVisible] = useStateE(false);
  useEffectE(() => {
    const el = ref.current;
    if (!el) return;
    // Safety: if we never get an IO callback (hidden iframe), show after 2s anyway
    const fallback = setTimeout(() => setVisible(true), 2000);
    // Also check immediately if in viewport (boundingClientRect)
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      setVisible(true);
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          clearTimeout(fallback);
          obs.disconnect();
        }
      },
      { threshold: opts.threshold ?? 0.05, rootMargin: opts.rootMargin ?? "0px 0px -5% 0px" }
    );
    obs.observe(el);
    return () => {
      clearTimeout(fallback);
      obs.disconnect();
    };
  }, []);
  return [ref, visible];
};

// Reveal wrapper component
const Reveal = ({ children, delay = 0, y = 24, duration = 0.9 }) => {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity ${duration}s cubic-bezier(.2,.7,.2,1) ${delay}s, transform ${duration}s cubic-bezier(.2,.7,.2,1) ${delay}s`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// CountUp — animates a number when in view
// ─────────────────────────────────────────────────────────
const CountUp = ({ to, duration = 1400, suffix = "", style }) => {
  const [ref, visible] = useReveal();
  const [val, setVal] = useStateE(0);
  useEffectE(() => {
    if (!visible) return;
    let raf;
    let cancelled = false;
    const start = performance.now();
    const tick = (now) => {
      if (cancelled) return;
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(to * ease);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Fallback for hidden tabs / no rAF: jump to final after duration
    const fallback = setTimeout(() => setVal(to), duration + 200);
    return () => { cancelled = true; cancelAnimationFrame(raf); clearTimeout(fallback); };
  }, [visible, to, duration]);
  return (
    <span ref={ref} style={style}>
      {Math.round(val)}{suffix}
    </span>
  );
};

// ─────────────────────────────────────────────────────────
// Field Notes — small handwritten-feel sticky
// ─────────────────────────────────────────────────────────
const FieldNotes = () => (
  <div
    style={{
      border: "1px solid var(--line)",
      background: "rgba(20, 28, 50, 0.35)",
      backdropFilter: "blur(6px)",
      padding: "16px 20px",
      position: "relative",
      maxWidth: 320,
    }}
  >
    <Corners />
    <div
      className="mono"
      style={{ fontSize: 9, letterSpacing: "0.4em", color: "var(--text-faint)", marginBottom: 10, display: "flex", justifyContent: "space-between" }}
    >
      <span>FIELD&nbsp;NOTE</span>
      <span>2026.05.16</span>
    </div>
    <div className="serif-jp" style={{ fontSize: 13, lineHeight: 1.9, color: "var(--text)", letterSpacing: "0.08em" }}>
      <span style={{ color: "var(--gold)" }}>「</span>
      コンビニの自動ドア越しに、いつもの背中。傘は持ってない。<br />
      何も言わずに横を歩く。それで十分。
      <span style={{ color: "var(--gold)" }}>」</span>
    </div>
    <div className="serif-en" style={{ marginTop: 12, fontSize: 14, color: "var(--gold-soft)", opacity: 0.7, textAlign: "right" }}>
      — observed 02:14 AM
    </div>
  </div>
);

window.TopChrome = TopChrome;
window.CognitiveCard = CognitiveCard;
window.NowListening = NowListening;
window.Constellation = Constellation;
window.Reveal = Reveal;
window.useReveal = useReveal;
window.CountUp = CountUp;
window.FieldNotes = FieldNotes;

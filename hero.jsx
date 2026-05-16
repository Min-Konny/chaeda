const { useState, useEffect, useRef, useMemo } = React;

// ─────────────────────────────────────────────────────────
// Rain canvas
// ─────────────────────────────────────────────────────────
const RainCanvas = ({ enabled = true, intensity = 1 }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let drops = [];
    let raf;
    let w, h;
    const resize = () => {
      w = canvas.width = window.innerWidth * window.devicePixelRatio;
      h = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      const count = Math.floor((window.innerWidth * window.innerHeight) / 9000 * intensity);
      drops = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        len: (Math.random() * 18 + 8) * window.devicePixelRatio,
        speed: (Math.random() * 8 + 6) * window.devicePixelRatio,
        op: Math.random() * 0.35 + 0.08,
      }));
    };
    resize();
    window.addEventListener("resize", resize);
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.7 * window.devicePixelRatio;
      for (const d of drops) {
        ctx.strokeStyle = `rgba(190, 200, 230, ${d.op})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.15, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        d.x -= d.speed * 0.15;
        if (d.y > h) {
          d.y = -d.len;
          d.x = Math.random() * w + 200;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [enabled, intensity]);
  if (!enabled) return null;
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 2,
        opacity: 0.55,
        mixBlendMode: "screen",
      }}
    />
  );
};

// ─────────────────────────────────────────────────────────
// Title with stagger reveal
// ─────────────────────────────────────────────────────────
const StaggerTitle = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 100); return () => clearTimeout(t); }, []);
  const chars = [
    { ch: "ち", color: "var(--text)" },
    { ch: "ゃ", color: "var(--text)" },
    { ch: "え", color: "var(--gold)" },
    { ch: "だ", color: "var(--text)" },
  ];
  return (
    <h1
      className="serif-jp"
      style={{
        fontSize: "clamp(80px, 11.5vw, 170px)",
        fontWeight: 600,
        lineHeight: 0.92,
        letterSpacing: "-0.02em",
        color: "var(--text)",
        marginBottom: 6,
        textShadow: "0 0 60px rgba(201, 169, 107, 0.15)",
        display: "flex",
      }}
    >
      {chars.map((c, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            color: c.color,
            opacity: mounted ? 1 : 0,
            filter: mounted ? "blur(0)" : "blur(14px)",
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: `opacity 1s cubic-bezier(.2,.7,.2,1) ${i * 0.12}s, filter 1s cubic-bezier(.2,.7,.2,1) ${i * 0.12}s, transform 1s cubic-bezier(.2,.7,.2,1) ${i * 0.12}s`,
          }}
        >
          {c.ch}
        </span>
      ))}
    </h1>
  );
};

// ─────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────
const Hero = ({ accent }) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  useEffect(() => {
    const onMove = (e) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = (e.clientX - rect.left) / rect.width - 0.5;
      const cy = (e.clientY - rect.top) / rect.height - 0.5;
      setParallax({ x: cx, y: cy });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        padding: "70px 56px 32px",
        display: "grid",
        gridTemplateColumns: "36px 1fr minmax(380px, 1.05fr) 36px",
        gap: 28,
      }}
    >
      {/* Constellation backdrop */}
      <window.Constellation />

      {/* Top chrome */}
      <window.TopChrome />

      {/* night cityscape ambient glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(700px 500px at 80% 60%, rgba(80, 120, 200, 0.18), transparent 65%)," +
            "radial-gradient(420px 340px at 90% 30%, rgba(255, 180, 100, 0.06), transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* LEFT vertical label rail */}
      <div
        className="vrl mono"
        style={{
          fontSize: 10,
          letterSpacing: "0.4em",
          color: "var(--text-faint)",
          alignSelf: "start",
          paddingTop: 14,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          zIndex: 4,
        }}
      >
        <span>CHAEDA / 0427</span>
        <span style={{ color: "var(--gold)" }}>ISTP — QUIET HEAT</span>
        <span>FILE №01 / NIGHT EDITION</span>
        <span style={{ marginTop: 16 }}>★ 01.20.43.7</span>
      </div>

      {/* CENTER — title + meta + cognitive */}
      <div style={{ position: "relative", zIndex: 3, paddingTop: 8, display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          className="mono"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 11,
            letterSpacing: "0.5em",
            color: "var(--text-dim)",
          }}
        >
          <span style={{ width: 18, height: 1, background: "var(--gold)" }} />
          CHARACTER&nbsp;PROFILE
          <Crosshair size={10} />
          NO.&nbsp;01
        </div>

        <div style={{ position: "relative" }}>
          <StaggerTitle />
          <div
            className="serif-en"
            style={{
              fontSize: "clamp(24px, 2.6vw, 38px)",
              color: "var(--gold-soft)",
              letterSpacing: "0.18em",
              marginLeft: 6,
            }}
          >
            — Chaeda —
          </div>
        </div>

        {/* MBTI block */}
        <div
          style={{
            border: "1px solid var(--line)",
            background: "rgba(10, 14, 28, 0.55)",
            backdropFilter: "blur(6px)",
            padding: "22px 26px",
            position: "relative",
          }}
        >
          <div
            className="mono"
            style={{ fontSize: 10, letterSpacing: "0.4em", color: "var(--text-faint)", marginBottom: 4, display: "flex", justifyContent: "space-between" }}
          >
            <span>MBTI&nbsp;/&nbsp;TYPE</span>
            <span style={{ color: "var(--gold)" }}>VIRTUOSO</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <div
              className="serif-en"
              style={{
                fontSize: 76,
                fontStyle: "normal",
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: "var(--text)",
                lineHeight: 1,
              }}
            >
              ISTP
            </div>
            <Diamond size={5} />
            <div style={{ flex: 1 }} />
            <window.CountUp to={97} suffix="%" style={{ fontFamily: "JetBrains Mono", color: "var(--gold-soft)", fontSize: 14, letterSpacing: "0.2em" }} />
          </div>
          <div
            style={{
              marginTop: 12,
              color: "var(--text-dim)",
              fontSize: 13,
              letterSpacing: "0.1em",
            }}
          >
            {CHAEDA.mbtiTagline}
          </div>
          <Corners />
        </div>

        {/* Cognitive functions */}
        <div style={{ animation: "fade-in 1s ease 1.8s backwards" }}>
          <window.CognitiveCard />
        </div>

        {/* mini stats row */}
        <div
          style={{
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            color: "var(--text-dim)",
          }}
        >
          {[
            ["BIRTH", "誕生日", CHAEDA.birthday],
            ["BLOOD", "血液型", CHAEDA.bloodType],
            ["ZODIAC", "星座", CHAEDA.zodiac],
            ["SEX", "性別", CHAEDA.gender],
          ].map(([en, jp, v]) => (
            <div key={en} style={{ display: "flex", flexDirection: "column", gap: 3, paddingRight: 14, borderRight: "1px solid var(--line)", minWidth: 80 }}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: "0.4em", color: "var(--text-faint)" }}>{en}</div>
              <div className="serif-jp" style={{ fontSize: 11, color: "var(--gold-soft)", opacity: 0.6, letterSpacing: "0.25em" }}>{jp}</div>
              <div className="serif-jp" style={{ fontSize: 22, color: "var(--text)" }}>{v}</div>
            </div>
          ))}
        </div>

        <style>{`@keyframes fade-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      </div>

      {/* CHARACTER IMAGE — right */}
      <div
        style={{
          position: "relative",
          height: "min(96vh, 1200px)",
          alignSelf: "center",
          overflow: "visible",
          zIndex: 3,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -10}px, 0)`,
            transition: "transform 0.5s cubic-bezier(.2,.7,.2,1)",
          }}
        >
          <img
            src="assets/chaeda-char.png"
            alt="Chaeda"
            style={{
              height: "100%",
              width: "auto",
              objectFit: "contain",
              objectPosition: "center",
              filter: "contrast(1.05) saturate(0.95) brightness(0.95) drop-shadow(0 20px 60px rgba(0,0,0,0.6))",
              maskImage: "linear-gradient(180deg, transparent 0%, #000 6%, #000 94%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 6%, #000 94%, transparent 100%)",
            }}
          />
        </div>

        {/* file marker overlay */}
        <div
          className="mono"
          style={{
            position: "absolute",
            top: 24,
            right: 14,
            fontSize: 10,
            letterSpacing: "0.3em",
            color: "var(--gold)",
            border: "1px solid var(--gold-deep)",
            padding: "6px 10px",
            background: "rgba(4, 6, 13, 0.7)",
            zIndex: 4,
          }}
        >
          24 / OPEN
        </div>

        {/* Field notes floating over lower */}
        <div
          style={{
            position: "absolute",
            bottom: 30,
            right: -10,
            zIndex: 4,
            transform: `translate3d(${parallax.x * 6}px, ${parallax.y * 4}px, 0)`,
            transition: "transform 0.5s cubic-bezier(.2,.7,.2,1)",
          }}
        >
          <window.FieldNotes />
        </div>

        {/* coordinate marker */}
        <div
          className="mono"
          style={{
            position: "absolute",
            top: 80,
            left: -8,
            fontSize: 9,
            letterSpacing: "0.3em",
            color: "var(--text-faint)",
            writingMode: "vertical-rl",
            zIndex: 4,
          }}
        >
          35.6404° N · 139.6803° E
        </div>

        <style>{`@keyframes char-in { from { opacity: 0; transform: scale(1.03); } to { opacity: 1; transform: scale(1); } }`}</style>
      </div>

      {/* RIGHT vertical text rail */}
      <div
        className="vrl serif-jp"
        style={{
          fontSize: 13,
          letterSpacing: "0.4em",
          color: "var(--text-dim)",
          alignSelf: "start",
          paddingTop: 14,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          lineHeight: 2,
          zIndex: 4,
        }}
      >
        <span>無言が似合う。</span>
        <span style={{ color: "var(--gold-soft)" }}>夜と相性がいい。</span>
        <span style={{ color: "var(--text-faint)", fontSize: 11 }}>02:14 AM</span>
      </div>

      {/* Now Listening marquee — spans full width at bottom */}
      <div style={{ gridColumn: "1 / -1", marginTop: 8, zIndex: 4 }}>
        <window.NowListening />
      </div>

      {/* bottom scroll cue */}
      <div
        style={{
          position: "absolute",
          bottom: 14,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 12,
          zIndex: 4,
        }}
      >
        <div className="mono" style={{ fontSize: 9, letterSpacing: "0.5em", color: "var(--text-faint)" }}>
          SCROLL&nbsp;TO&nbsp;DISSECT
        </div>
        <div style={{ width: 32, height: 1, background: "var(--gold-deep)", animation: "scroll-pulse 2.4s ease-in-out infinite" }} />
      </div>

      <style>{`
        @keyframes scroll-pulse {
          0%, 100% { transform: scaleX(0.4); transform-origin: left; opacity: 0.3; }
          50% { transform: scaleX(1); transform-origin: left; opacity: 1; }
        }
      `}</style>
    </section>
  );
};

const Corners = () => (
  <>
    {["tl", "tr", "bl", "br"].map((p) => {
      const pos = {
        tl: { top: -1, left: -1, borderTop: "1px solid var(--gold)", borderLeft: "1px solid var(--gold)" },
        tr: { top: -1, right: -1, borderTop: "1px solid var(--gold)", borderRight: "1px solid var(--gold)" },
        bl: { bottom: -1, left: -1, borderBottom: "1px solid var(--gold)", borderLeft: "1px solid var(--gold)" },
        br: { bottom: -1, right: -1, borderBottom: "1px solid var(--gold)", borderRight: "1px solid var(--gold)" },
      }[p];
      return <span key={p} aria-hidden style={{ position: "absolute", width: 12, height: 12, ...pos }} />;
    })}
  </>
);

window.RainCanvas = RainCanvas;
window.Hero = Hero;
window.Corners = Corners;

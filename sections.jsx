const { useState: useStateS, useEffect: useEffectS, useRef: useRefS } = React;

// ─────────────────────────────────────────────────────────
// Traits grid — interactive expandable cards
// ─────────────────────────────────────────────────────────
const TraitCard = ({ trait, index, active, onClick }) => {
  const isActive = active === trait.id;
  const [ref, visible] = window.useReveal();
  return (
    <button
      ref={ref}
      onClick={() => onClick(trait.id)}
      style={{
        position: "relative",
        textAlign: "left",
        background: isActive
          ? "linear-gradient(180deg, rgba(20, 28, 50, 0.85), rgba(8, 12, 24, 0.85))"
          : "linear-gradient(180deg, rgba(12, 18, 36, 0.5), rgba(6, 10, 20, 0.5))",
        border: `1px solid ${isActive ? "var(--gold)" : "var(--line)"}`,
        padding: "26px 26px 28px",
        color: "var(--text)",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? (isActive ? "translateY(-2px)" : "translateY(0)") : "translateY(28px)",
        transition: `opacity 0.8s cubic-bezier(.2,.7,.2,1) ${index * 0.06}s, transform 0.5s cubic-bezier(.2,.7,.2,1), background 0.4s, border-color 0.4s, box-shadow 0.4s`,
        boxShadow: isActive
          ? "0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,169,107,0.15) inset"
          : "0 4px 14px rgba(0,0,0,0.3)",
        overflow: "hidden",
        minHeight: 220,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        fontFamily: "inherit",
      }}
    >
      {/* file number */}
      <div
        className="mono"
        style={{
          position: "absolute",
          top: 10,
          right: 14,
          fontSize: 9,
          letterSpacing: "0.3em",
          color: "var(--text-faint)",
        }}
      >
        0{index + 1} / 07
      </div>

      {/* icon */}
      <div
        style={{
          color: isActive ? "var(--gold)" : "var(--gold-deep)",
          transition: "color 0.3s",
        }}
      >
        <Icon name={trait.icon} size={36} />
      </div>

      {/* labels */}
      <div>
        <div
          className="serif-jp"
          style={{
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: "var(--text)",
            marginBottom: 4,
          }}
        >
          {trait.label}
        </div>
        <div
          className="mono"
          style={{
            fontSize: 9,
            letterSpacing: "0.45em",
            color: "var(--gold-soft)",
            opacity: 0.7,
          }}
        >
          {trait.en}
        </div>
      </div>

      {/* body */}
      <div
        className="serif-jp"
        style={{
          fontSize: 13,
          lineHeight: 1.95,
          color: "var(--text-dim)",
          letterSpacing: "0.04em",
          maxHeight: isActive ? 400 : 76,
          overflow: "hidden",
          transition: "max-height 0.5s cubic-bezier(.2,.7,.2,1), color 0.3s",
          color: isActive ? "var(--text)" : "var(--text-dim)",
        }}
      >
        {isActive ? trait.body : trait.summary}
      </div>

      {/* footer hint */}
      <div
        style={{
          marginTop: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 10,
          letterSpacing: "0.3em",
          color: "var(--text-faint)",
        }}
        className="mono"
      >
        <span>{isActive ? "─ EXPANDED" : "─ TAP TO READ"}</span>
        <span style={{ color: isActive ? "var(--gold)" : "var(--text-faint)" }}>
          {isActive ? "▾" : "▸"}
        </span>
      </div>

      {/* corner accents on active */}
      {isActive && <Corners />}
    </button>
  );
};

const TraitsSection = () => {
  const [active, setActive] = useStateS(TRAITS[0].id);
  return (
    <section
      id="traits"
      style={{
        position: "relative",
        padding: "120px 56px 100px",
        maxWidth: 1500,
        margin: "0 auto",
      }}
    >
      <SectionHeader
        num="02"
        kanji="解剖"
        en="DISSECTION"
        sub="七つの内側 / Seven Inner Layers"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 18,
          marginTop: 60,
        }}
      >
        {TRAITS.map((t, i) => (
          <TraitCard
            key={t.id}
            trait={t}
            index={i}
            active={active}
            onClick={(id) => setActive(active === id ? null : id)}
          />
        ))}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────
// SectionHeader — reusable
// ─────────────────────────────────────────────────────────
const SectionHeader = ({ num, kanji, en, sub }) => (
  <window.Reveal>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 32, borderBottom: "1px solid var(--line)", paddingBottom: 28 }}>
      <div
        className="serif-en"
        style={{ fontSize: 22, color: "var(--gold)", letterSpacing: "0.2em", lineHeight: 1 }}
      >
        № {num}
      </div>
      <div style={{ flex: 1 }}>
        <div
          className="serif-jp"
          style={{
            fontSize: 56,
            fontWeight: 600,
            color: "var(--text)",
            letterSpacing: "0.08em",
            lineHeight: 1,
          }}
        >
          {kanji}
        </div>
        <div
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: "0.45em",
            color: "var(--text-faint)",
            marginTop: 10,
          }}
        >
          {en}
        </div>
      </div>
      {sub && (
        <div
          className="serif-jp"
          style={{
            fontSize: 13,
            color: "var(--text-dim)",
            letterSpacing: "0.1em",
            paddingBottom: 6,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  </window.Reveal>
);

// ─────────────────────────────────────────────────────────
// Keywords cloud
// ─────────────────────────────────────────────────────────
const KeywordsSection = () => {
  return (
    <section style={{ position: "relative", padding: "100px 56px", maxWidth: 1500, margin: "0 auto" }}>
      <SectionHeader num="03" kanji="符号" en="KEYWORDS" sub="検索用タグ / Tags" />

      <div
        style={{
          marginTop: 60,
          display: "flex",
          flexWrap: "wrap",
          gap: 14,
          alignItems: "center",
        }}
      >
        {KEYWORDS.map((kw, i) => (
          <span
            key={kw}
            style={{
              border: "1px solid var(--line)",
              background: "rgba(12, 18, 36, 0.5)",
              padding: "10px 18px",
              fontSize: 14,
              letterSpacing: "0.12em",
              color: "var(--text)",
              transition: "all 0.3s",
              cursor: "default",
              position: "relative",
              animation: `kw-fade 0.6s ${i * 0.05}s both`,
            }}
            className="serif-jp"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--gold)";
              e.currentTarget.style.color = "var(--gold-soft)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--line)";
              e.currentTarget.style.color = "var(--text)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <span style={{ color: "var(--gold)", marginRight: 6, fontSize: 10 }}>＋</span>
            {kw}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes kw-fade {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

// ─────────────────────────────────────────────────────────
// VITAL / ID strip — large stat row
// ─────────────────────────────────────────────────────────
const VitalCell = ({ it, i, last }) => {
  const [ref, visible] = window.useReveal();
  return (
    <div
      ref={ref}
      style={{
        padding: "28px 22px",
        borderRight: last ? "none" : "1px solid var(--line)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        position: "relative",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.7s ${i * 0.08}s cubic-bezier(.2,.7,.2,1), transform 0.7s ${i * 0.08}s cubic-bezier(.2,.7,.2,1), background 0.3s`,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(20, 28, 50, 0.4)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <div className="mono" style={{ fontSize: 9, letterSpacing: "0.4em", color: "var(--text-faint)" }}>{it.k}</div>
      <div className="serif-jp" style={{ fontSize: 11, color: "var(--gold-soft)", letterSpacing: "0.25em", opacity: 0.7 }}>{it.j}</div>
      <div className="serif-jp" style={{ fontSize: 28, color: "var(--text)", letterSpacing: "0.04em", marginTop: 4 }}>{it.v}</div>
      <div className="mono" style={{ fontSize: 9, letterSpacing: "0.3em", color: "var(--text-faint)", marginTop: 2 }}>{it.sub}</div>
    </div>
  );
};

const VitalsStrip = () => {
  const items = [
    { k: "NAME", j: "名前", v: "ちゃえだ", sub: "Chaeda" },
    { k: "MBTI", j: "性格", v: "ISTP", sub: "INTROVERTED · OBSERVER" },
    { k: "BIRTH", j: "誕生日", v: "04 / 27", sub: "Spring" },
    { k: "BLOOD", j: "血液型", v: "O", sub: "Type O" },
    { k: "ZODIAC", j: "星座", v: "牡牛座", sub: "TAURUS" },
    { k: "ID", j: "識別", v: "0427·ISTP", sub: "CHAEDA_0427_ISTP" },
  ];
  return (
    <section style={{ position: "relative", padding: "100px 56px 40px", maxWidth: 1500, margin: "0 auto" }}>
      <SectionHeader num="01" kanji="身上書" en="VITALS" sub="基本情報 / Specifications" />
      <div
        style={{
          marginTop: 60,
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 0,
          border: "1px solid var(--line)",
          background: "rgba(8, 12, 24, 0.5)",
        }}
      >
        {items.map((it, i) => (
          <VitalCell key={it.k} it={it} i={i} last={i === items.length - 1} />
        ))}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────
// FINALE — catchphrase + barcode + signature
// ─────────────────────────────────────────────────────────
const Finale = () => {
  return (
    <section style={{ position: "relative", padding: "120px 56px 80px", maxWidth: 1500, margin: "0 auto" }}>
      <div
        style={{
          position: "relative",
          padding: "80px 60px",
          border: "1px solid var(--gold-deep)",
          background:
            "linear-gradient(180deg, rgba(20, 28, 50, 0.4), rgba(6, 10, 20, 0.6))",
          overflow: "hidden",
        }}
      >
        <Corners />

        <div
          className="mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.5em",
            color: "var(--gold)",
            marginBottom: 30,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Sparkle size={10} />
          キャッチコピー
          <span style={{ flex: 1, height: 1, background: "var(--gold-deep)", maxWidth: 200 }} />
          CATCH&nbsp;COPY
        </div>

        <h2
          className="serif-jp"
          style={{
            fontSize: "clamp(28px, 4.4vw, 64px)",
            lineHeight: 1.55,
            fontWeight: 500,
            color: "var(--text)",
            letterSpacing: "0.06em",
            maxWidth: 1100,
          }}
        >
          「<span style={{ color: "var(--gold-soft)" }}>静かな体温</span>で、<br />
          いつの間にか<span style={{ color: "var(--gold-soft)" }}>逃げられなくなる</span>男。」
        </h2>

        <div
          className="serif-en"
          style={{
            marginTop: 40,
            fontSize: 22,
            color: "var(--text-dim)",
            letterSpacing: "0.18em",
            opacity: 0.7,
          }}
        >
          — A man whose quiet warmth makes it impossible to escape. —
        </div>
      </div>

      {/* Footer row: barcode + ID + mark */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          gap: 40,
          marginTop: 60,
          paddingTop: 40,
          borderTop: "1px solid var(--line)",
        }}
      >
        <div>
          <div
            className="mono"
            style={{ fontSize: 9, letterSpacing: "0.4em", color: "var(--text-faint)", marginBottom: 14 }}
          >
            ARCHIVE&nbsp;CODE
          </div>
          <Barcode value="CHAEDA_0427_ISTP" />
          <div
            className="mono"
            style={{ fontSize: 11, letterSpacing: "0.4em", color: "var(--text-dim)", marginTop: 8 }}
          >
            CHAEDA_0427_ISTP
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <div
            className="serif-en"
            style={{
              fontSize: 28,
              color: "var(--gold)",
              letterSpacing: "0.15em",
              lineHeight: 1.2,
            }}
          >
            Quiet&nbsp;Heat
            <br />
            Monster
          </div>
          <div
            className="mono"
            style={{ fontSize: 9, letterSpacing: "0.4em", color: "var(--text-faint)", marginTop: 10 }}
          >
            ─ EST. 04·27 ─
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div
            className="mono"
            style={{ fontSize: 9, letterSpacing: "0.4em", color: "var(--text-faint)", marginBottom: 14 }}
          >
            FILE&nbsp;STATUS
          </div>
          <div className="serif-jp" style={{ fontSize: 22, color: "var(--text)", letterSpacing: "0.1em" }}>
            観察中 <span style={{ color: "var(--gold)" }}>●</span>
          </div>
          <div
            className="mono"
            style={{ fontSize: 10, letterSpacing: "0.3em", color: "var(--text-dim)", marginTop: 6 }}
          >
            UNDER&nbsp;OBSERVATION
          </div>
        </div>
      </div>
    </section>
  );
};

// Simple SVG barcode pattern based on a string
const Barcode = ({ value }) => {
  // deterministic widths from char codes
  const widths = [];
  for (let i = 0; i < value.length; i++) {
    const c = value.charCodeAt(i);
    widths.push(1 + (c % 3));
    widths.push(1 + ((c >> 2) % 4));
    widths.push(2 + ((c >> 3) % 2));
  }
  let x = 0;
  const bars = [];
  widths.forEach((w, i) => {
    if (i % 2 === 0) bars.push({ x, w });
    x += w + 0.5;
  });
  const totalW = x;
  return (
    <svg width="100%" height="44" viewBox={`0 0 ${totalW} 44`} preserveAspectRatio="none" style={{ display: "block", maxWidth: 280 }}>
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y="0" width={b.w} height="44" fill="var(--text)" />
      ))}
    </svg>
  );
};

window.TraitsSection = TraitsSection;
window.KeywordsSection = KeywordsSection;
window.VitalsStrip = VitalsStrip;
window.Finale = Finale;
window.SectionHeader = SectionHeader;

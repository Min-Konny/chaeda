const { useState: useStateA, useEffect: useEffectA } = React;

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "rain": true,
  "rainIntensity": 1,
  "accent": "#c9a96b",
  "scanlines": true
}/*EDITMODE-END*/;

const App = () => {
  const [t, setTweak] = window.useTweaks(DEFAULTS);

  // apply accent via CSS variable
  useEffectA(() => {
    document.documentElement.style.setProperty("--gold", t.accent);
    // derive soft + deep from accent
    document.documentElement.style.setProperty("--gold-soft", lighten(t.accent, 0.12));
    document.documentElement.style.setProperty("--gold-deep", darken(t.accent, 0.32));
  }, [t.accent]);

  useEffectA(() => {
    document.body.style.setProperty("--show-scan", t.scanlines ? "1" : "0");
    document.querySelector("style[data-scan]")?.remove();
    if (!t.scanlines) {
      const s = document.createElement("style");
      s.dataset.scan = "1";
      s.textContent = "body::after { display: none !important; }";
      document.head.appendChild(s);
    }
  }, [t.scanlines]);

  return (
    <>
      <window.RainCanvas enabled={t.rain} intensity={t.rainIntensity} />
      <window.Hero />
      <window.VitalsStrip />
      <window.TraitsSection />
      <window.KeywordsSection />
      <window.Finale />

      <window.TweaksPanel title="Tweaks">
        <window.TweakSection title="Atmosphere">
          <window.TweakToggle
            label="Rain"
            value={t.rain}
            onChange={(v) => setTweak("rain", v)}
          />
          <window.TweakSlider
            label="Rain density"
            value={t.rainIntensity}
            min={0.2}
            max={2.5}
            step={0.1}
            onChange={(v) => setTweak("rainIntensity", v)}
          />
          <window.TweakToggle
            label="Scanlines"
            value={t.scanlines}
            onChange={(v) => setTweak("scanlines", v)}
          />
        </window.TweakSection>
        <window.TweakSection title="Accent">
          <window.TweakColor
            label="Accent"
            value={t.accent}
            options={["#c9a96b", "#b08968", "#8ba3c7", "#a87f9c", "#7fa893"]}
            onChange={(v) => setTweak("accent", v)}
          />
        </window.TweakSection>
      </window.TweaksPanel>
    </>
  );
};

// hex color utils
function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function rgbToHex(r, g, b) {
  const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return "#" + c(r) + c(g) + c(b);
}
function lighten(hex, amt) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt);
}
function darken(hex, amt) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r * (1 - amt), g * (1 - amt), b * (1 - amt));
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

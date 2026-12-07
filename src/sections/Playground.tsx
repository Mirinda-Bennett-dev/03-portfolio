import { useId, useState, type CSSProperties } from "react";
import Badge from "../components/Badge";
import { playgroundIntro } from "../data/portfolio";
import {
  modeColors,
  paints,
  playgroundDefaults,
  shadows,
  shapes,
  type Mode,
} from "../data/playground";
import { contrastRatio } from "../utils/contrast";

type Option = { id: string; label: string; swatch?: string };

// A group of radio buttons styled as pills. Native radios keep keyboard and screen reader support.
function Segmented({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: Option[];
  value: string;
  onChange: (id: string) => void;
}) {
  const name = useId();
  return (
    <fieldset className="segmented">
      <legend className="segmented__legend">{legend}</legend>
      <div className="segmented__options">
        {options.map((option) => (
          <label key={option.id} className="segmented__option">
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="segmented__input"
            />
            <span className="segmented__label">
              {option.swatch && (
                <span className="segmented__swatch" style={{ backgroundColor: option.swatch }} aria-hidden="true" />
              )}
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function getSiteMode(): Mode {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function Playground() {
  const [mode, setMode] = useState<Mode>(getSiteMode);
  const [paintId, setPaintId] = useState(playgroundDefaults.paint);
  const [shapeId, setShapeId] = useState(playgroundDefaults.shape);
  const [shadowId, setShadowId] = useState(playgroundDefaults.shadow);
  const [status, setStatus] = useState("");

  const paint = paints.find((p) => p.id === paintId)![mode];
  const shape = shapes.find((s) => s.id === shapeId)!;
  const shadow = shadows.find((s) => s.id === shadowId)!;
  const neutrals = modeColors[mode];

  const shadowColor = mode === "dark" ? paint.primary : neutrals["--color-border"];
  const shadowValue = (offset: number) => (offset ? `${offset}px ${offset}px 0 ${shadowColor}` : "none");

  // Every value the preview reads. Changing a control only changes this list.
  const tokens: Record<string, string> = {
    ...neutrals,
    "--color-primary": paint.primary,
    "--color-on-primary": paint.onPrimary,
    "--color-primary-soft": paint.soft,
    "--color-shadow": shadowColor,
    "--radius-sm": shape.radiusSm,
    "--radius-md": shape.radiusMd,
    "--shadow-pop": shadowValue(shadow.offset),
    "--shadow-pop-hover": shadowValue(shadow.offset ? shadow.offset + 2 : 0),
  };

  const shownTokens = [
    "--color-primary",
    "--color-on-primary",
    "--color-primary-soft",
    "--color-bg",
    "--color-surface",
    "--color-text",
    "--radius-sm",
    "--radius-md",
    "--shadow-pop",
  ];

  const checks = [
    { label: "Button text on primary", fg: paint.onPrimary, bg: paint.primary },
    { label: "Primary text on page", fg: paint.primary, bg: neutrals["--color-bg"] },
    { label: "Body text on soft fill", fg: neutrals["--color-text"], bg: paint.soft },
  ].map((check) => {
    const ratio = contrastRatio(check.fg, check.bg);
    return { ...check, ratio, pass: ratio >= 4.5 };
  });

  const isDefault =
    paintId === playgroundDefaults.paint &&
    shapeId === playgroundDefaults.shape &&
    shadowId === playgroundDefaults.shadow &&
    mode === getSiteMode();

  const reset = () => {
    setMode(getSiteMode());
    setPaintId(playgroundDefaults.paint);
    setShapeId(playgroundDefaults.shape);
    setShadowId(playgroundDefaults.shadow);
    setStatus("Reset to the site’s own tokens.");
  };

  const copyCss = async () => {
    const lines = Object.entries(tokens).map(([name, value]) => `  ${name}: ${value};`);
    const css = `:root {\n${lines.join("\n")}\n}\n`;
    try {
      await navigator.clipboard.writeText(css);
      setStatus("Copied these tokens as CSS.");
    } catch {
      setStatus("Copy isn’t available in this browser.");
    }
  };

  const stageStyle = {
    ...tokens,
    // Resolve the focus ring here so it follows the preview's paint, not the page's.
    "--focus-ring": "3px solid var(--color-primary)",
  } as CSSProperties;

  return (
    <section id="playground" className="section" aria-labelledby="playground-title">
      <header className="section__header">
        <h2 id="playground-title" className="section__title">Playground</h2>
        <p className="section__intro">{playgroundIntro}</p>
      </header>

      <div className="playground">
        <div className="playground__controls">
          <Segmented
            legend="Mode"
            options={[
              { id: "light", label: "Light" },
              { id: "dark", label: "Dark" },
            ]}
            value={mode}
            onChange={(id) => setMode(id as Mode)}
          />
          <Segmented
            legend="Paint"
            options={paints.map((p) => ({ id: p.id, label: p.label, swatch: p[mode].primary }))}
            value={paintId}
            onChange={setPaintId}
          />
          <Segmented legend="Corners" options={shapes} value={shapeId} onChange={setShapeId} />
          <Segmented legend="Shadow" options={shadows} value={shadowId} onChange={setShadowId} />

          <div className="playground__actions">
            <button type="button" className="btn btn--secondary" onClick={reset} disabled={isDefault}>
              Reset
            </button>
            <button type="button" className="btn btn--secondary" onClick={copyCss}>
              Copy CSS
            </button>
          </div>
          <p className="playground__status" role="status">{status}</p>
        </div>

        {/* The preview: real site styles, reading the tokens set on this element. */}
        <div className="playground__stage" style={stageStyle} aria-label="Live preview" role="region">
          <div className="preview-card">
            <div className="tag-list">
              <Badge label="Design System" tone="violet" />
              <Badge label="New" tone="lime" />
            </div>
            <h3 className="preview-card__title">Invite a teammate</h3>
            <p className="preview-card__text">
              Same components, new paint. Every color, corner and shadow here comes from a token.
            </p>
            <form
              className="preview-form"
              onSubmit={(event) => {
                event.preventDefault();
                setStatus("Preview only: nothing was sent.");
              }}
            >
              <label className="field">
                <span className="field__label">Email</span>
                <input type="email" className="field__input" placeholder="name@example.com" />
              </label>
              <div className="btn-row">
                <button type="submit" className="btn btn--primary">Send invite</button>
                <button type="reset" className="btn btn--secondary">Clear</button>
              </div>
            </form>
          </div>

          <div className="preview-stat">
            <p className="preview-stat__label">Active users</p>
            <p className="preview-stat__value">1,284</p>
            <p className="preview-stat__trend">
              <span aria-hidden="true">▲</span> 12% · Good
            </p>
          </div>
        </div>
      </div>

      <div className="playground__details">
        <div className="playground__panel">
          <h3 className="about__label">Tokens in use</h3>
          <dl className="token-list">
            {shownTokens.map((name) => (
              <div key={name} className="token-list__row">
                <dt>
                  <code>{name}</code>
                </dt>
                <dd>
                  {tokens[name].startsWith("#") && (
                    <span className="token-list__swatch" style={{ backgroundColor: tokens[name] }} aria-hidden="true" />
                  )}
                  <code>{tokens[name]}</code>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="playground__panel">
          <h3 className="about__label">Contrast check (WCAG AA)</h3>
          <ul className="contrast-list">
            {checks.map((check) => (
              <li key={check.label} className="contrast-list__row">
                <span className="contrast-list__sample" style={{ backgroundColor: check.bg, color: check.fg }} aria-hidden="true">
                  Aa
                </span>
                <span className="contrast-list__label">{check.label}</span>
                <span className={check.pass ? "contrast-list__result" : "contrast-list__result contrast-list__result--fail"}>
                  {check.ratio.toFixed(2)}:1 · {check.pass ? "✓ Pass" : "✕ Fail"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Playground;

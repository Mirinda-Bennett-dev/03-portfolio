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
type Choice = { paintId: string; shapeId: string; shadowId: string };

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

// Every value the preview reads. Changing a control only changes this list.
function buildTokens(mode: Mode, { paintId, shapeId, shadowId }: Choice): Record<string, string> {
  const paint = paints.find((p) => p.id === paintId)![mode];
  const shape = shapes.find((s) => s.id === shapeId)!;
  const { offset } = shadows.find((s) => s.id === shadowId)!;
  const neutrals = modeColors[mode];
  const shadowColor = mode === "dark" ? paint.primary : neutrals["--color-border"];
  const shadow = (px: number) => (offset ? `${px}px ${px}px 0 ${shadowColor}` : "none");

  return {
    ...neutrals,
    "--color-primary": paint.primary,
    "--color-on-primary": paint.onPrimary,
    "--color-primary-soft": paint.soft,
    "--color-shadow": shadowColor,
    "--radius-sm": shape.radiusSm,
    "--radius-md": shape.radiusMd,
    "--shadow-pop": shadow(offset),
    "--shadow-pop-hover": shadow(offset + 2),
  };
}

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

const defaultChoice: Choice = {
  paintId: playgroundDefaults.paint,
  shapeId: playgroundDefaults.shape,
  shadowId: playgroundDefaults.shadow,
};

function Playground() {
  const [mode, setMode] = useState<Mode>(getSiteMode);
  const [choice, setChoice] = useState<Choice>(defaultChoice);
  const [controlStatus, setControlStatus] = useState("");
  const [previewStatus, setPreviewStatus] = useState("");

  const choose = (change: Partial<Choice>) => setChoice((current) => ({ ...current, ...change }));

  const tokens = buildTokens(mode, choice);
  // "Changed" compares against the site's own look in the same mode.
  const baseline = buildTokens(mode, defaultChoice);
  const changed = shownTokens.filter((name) => tokens[name] !== baseline[name]);

  const checks = [
    { label: "Button text on accent", fg: tokens["--color-on-primary"], bg: tokens["--color-primary"] },
    { label: "Accent text on background", fg: tokens["--color-primary"], bg: tokens["--color-bg"] },
    { label: "Text on tinted fill", fg: tokens["--color-text"], bg: tokens["--color-primary-soft"] },
  ].map((check) => {
    const ratio = contrastRatio(check.fg, check.bg);
    return { ...check, ratio, pass: ratio >= 4.5 };
  });

  const isDefault = changed.length === 0 && mode === getSiteMode();

  const reset = () => {
    setMode(getSiteMode());
    setChoice(defaultChoice);
    setControlStatus("Back to the site’s own tokens.");
  };

  const copyCss = async () => {
    const lines = Object.entries(tokens).map(([name, value]) => `  ${name}: ${value};`);
    try {
      await navigator.clipboard.writeText(`:root {\n${lines.join("\n")}\n}\n`);
      setControlStatus("Copied these tokens as CSS.");
    } catch {
      setControlStatus("Copy isn’t available in this browser.");
    }
  };

  const stageStyle = {
    ...tokens,
    // Resolve the focus ring here so it follows the preview's accent, not the page's.
    "--focus-ring": "3px solid var(--color-primary)",
  } as CSSProperties;

  return (
    <section id="playground" className="section" aria-labelledby="playground-title">
      <header className="section__header">
        <h2 id="playground-title" className="section__title">Playground</h2>
        <p className="section__intro">
          {playgroundIntro.before}
          <a href={playgroundIntro.link.href} className="text-link">{playgroundIntro.link.text}</a>
          {playgroundIntro.after}
        </p>
      </header>

      <div className="playground">
        <div className="playground__controls">
          <Segmented
            legend="Preview mode"
            options={[
              { id: "light", label: "Light" },
              { id: "dark", label: "Dark" },
            ]}
            value={mode}
            onChange={(id) => setMode(id as Mode)}
          />
          <Segmented
            legend="Accent color"
            options={paints.map((p) => ({ id: p.id, label: p.label, swatch: p[mode].primary }))}
            value={choice.paintId}
            onChange={(paintId) => choose({ paintId })}
          />
          <Segmented legend="Corners" options={shapes} value={choice.shapeId} onChange={(shapeId) => choose({ shapeId })} />
          <Segmented legend="Shadow" options={shadows} value={choice.shadowId} onChange={(shadowId) => choose({ shadowId })} />

          <div className="playground__actions">
            <button type="button" className="btn btn--secondary" onClick={reset} disabled={isDefault}>
              Reset
            </button>
            <button type="button" className="text-button" onClick={copyCss}>
              Copy CSS
            </button>
          </div>
          <p className="playground__status" role="status">{controlStatus}</p>
        </div>

        {/* The preview: real site styles, reading the tokens set on this element. */}
        <div className="playground__stage" style={stageStyle} role="region" aria-label="Live preview">
          <div className="preview-card">
            <div className="tag-list">
              <Badge label="Team" tone="violet" />
              <Badge label="New" tone="lime" />
            </div>
            <h3 className="preview-card__title">Invite a teammate</h3>
            <p className="preview-card__text">They’ll get an email with a link to join your workspace.</p>
            <form
              className="preview-form"
              onSubmit={(event) => {
                event.preventDefault();
                setPreviewStatus("Preview only: nothing was sent.");
              }}
              onReset={() => setPreviewStatus("")}
            >
              <label className="field">
                <span className="field__label">Email</span>
                <input type="email" className="field__input" placeholder="name@example.com" />
              </label>
              <div className="btn-row">
                <button type="submit" className="btn btn--primary">Send invite</button>
                <button type="reset" className="btn btn--secondary">Clear</button>
              </div>
              <p className="preview-form__status" role="status">{previewStatus}</p>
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
          <h3 className="about__label">Contrast check</h3>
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
          <p className="playground__note">
            4.5:1 is the minimum for readable text (WCAG AA). Every option passes: the system only offers colors that
            meet it, so you can’t pick an unreadable one.
          </p>
        </div>

        <details className="playground__panel token-details">
          <summary className="token-details__summary">
            Tokens in use
            <span className="token-details__count">
              {changed.length === 0 ? "none changed" : `${changed.length} changed`}
            </span>
          </summary>
          <dl className="token-list">
            {shownTokens.map((name) => (
              <div key={name} className="token-list__row">
                <dt>
                  <code>{name}</code>
                  {changed.includes(name) && <span className="token-list__changed">changed</span>}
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
        </details>
      </div>
    </section>
  );
}

export default Playground;

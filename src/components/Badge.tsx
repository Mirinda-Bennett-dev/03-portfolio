type BadgeProps = {
  label: string;
  tone?: "violet" | "lime" | "plain";
};

// Colors come from design tokens, so badges follow light/dark automatically.
const tones = {
  violet: { bg: "var(--color-primary-soft)", text: "var(--color-text)" },
  lime: { bg: "var(--color-accent)", text: "var(--color-on-accent)" },
  plain: { bg: "var(--color-surface)", text: "var(--color-text)" },
};

function Badge({ label, tone = "violet" }: BadgeProps) {
  const c = tones[tone];

  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 12px",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--radius-pill)",
        backgroundColor: c.bg,
        color: c.text,
        fontSize: "14px",
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  );
}

export default Badge;

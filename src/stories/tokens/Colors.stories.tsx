import type { Meta, StoryObj } from "@storybook/react";
import "../../tokens/index.css";

const meta = {
  title: "Tokens/Colors",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Token data                                     */
/* ============================================ */

interface SwatchItem {
  name: string;
  varName: string;
}

const PALETTES: { title: string; prefix: string; steps: string[] }[] = [
  {
    title: "Primary",
    prefix: "primary",
    steps: [
      "50",
      "100",
      "200",
      "300",
      "400",
      "500",
      "600",
      "700",
      "800",
      "900",
    ],
  },
  {
    title: "Yellow",
    prefix: "yellow",
    steps: [
      "50",
      "100",
      "200",
      "300",
      "400",
      "500",
      "600",
      "700",
      "800",
      "900",
    ],
  },
  {
    title: "Blue",
    prefix: "blue",
    steps: [
      "50",
      "100",
      "200",
      "300",
      "400",
      "500",
      "600",
      "700",
      "800",
      "900",
    ],
  },
  {
    title: "Green",
    prefix: "green",
    steps: [
      "50",
      "100",
      "200",
      "300",
      "400",
      "500",
      "600",
      "700",
      "800",
      "900",
    ],
  },
  {
    title: "Grey",
    prefix: "grey",
    steps: [
      "50",
      "100",
      "200",
      "300",
      "400",
      "500",
      "600",
      "700",
      "800",
      "900",
    ],
  },
];

const ALPHAS: { title: string; prefix: string; steps: string[] }[] = [
  {
    title: "White (alpha)",
    prefix: "white-white",
    steps: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10"],
  },
  {
    title: "Black (alpha)",
    prefix: "black-black",
    steps: ["100", "90", "80", "70", "60", "50", "40", "30", "20", "10"],
  },
];

const SEMANTIC_TEXT: SwatchItem[] = [
  { name: "text-primary", varName: "--text-primary" },
  { name: "text-secondary", varName: "--text-secondary" },
  { name: "text-grey", varName: "--text-grey" },
  { name: "text-inverse", varName: "--text-inverse" },
  { name: "text-recommend", varName: "--text-recommend" },
  { name: "text-footer-link", varName: "--text-footer-link" },
  { name: "text-footer-caption", varName: "--text-footer-caption" },
];

const SEMANTIC_BACKGROUND: SwatchItem[] = [
  { name: "background-white", varName: "--background-white" },
  { name: "background-grey", varName: "--background-grey" },
  { name: "background-active", varName: "--background-active" },
  { name: "background-pressed", varName: "--background-pressed" },
  { name: "background-recommend", varName: "--background-recommend" },
  { name: "background-pick", varName: "--background-pick" },
  { name: "background-update", varName: "--background-update" },
  { name: "background-primary-btn", varName: "--background-primary-btn" },
  { name: "background-secondary-btn", varName: "--background-secondary-btn" },
  { name: "background-footer", varName: "--background-footer" },
  { name: "background-divider", varName: "--background-divider" },
  { name: "background-pagenation", varName: "--background-pagenation" },
];

const SEMANTIC_BORDER: SwatchItem[] = [
  { name: "border-primary", varName: "--border-primary" },
  { name: "border-secondary", varName: "--border-secondary" },
  { name: "border-focus", varName: "--border-focus" },
];

const SEMANTIC_ICON: SwatchItem[] = [
  { name: "icon-grey", varName: "--icon-grey" },
  { name: "icon-light-grey", varName: "--icon-light-grey" },
];

/* ============================================ */
/* Display helpers                                */
/* ============================================ */

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--type-b3body-font-family)",
  fontSize: "var(--type-b3body-font-size)",
  fontWeight: "var(--type-b3body-font-weight)",
  lineHeight: "var(--type-b3body-line-height)",
  color: "var(--text-primary)",
};

const codeStyle: React.CSSProperties = {
  fontFamily: "ui-monospace, SFMono-Regular, monospace",
  fontSize: "var(--font-size-11)",
  lineHeight: "var(--line-height-14)",
  color: "var(--text-secondary)",
};

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: "var(--type-s1subtitle-font-family)",
  fontSize: "var(--type-s1subtitle-font-size)",
  fontWeight: "var(--type-s1subtitle-font-weight)",
  lineHeight: "var(--type-s1subtitle-line-height)",
  color: "var(--text-primary)",
  margin: 0,
  marginBottom: "var(--spacing-spacing-md)",
};

const groupGap: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--spacing-spacing-2xl)",
};

function Swatch({ name, varName }: SwatchItem) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-spacing-xs)",
      }}
    >
      <div
        style={{
          width: "calc(var(--spacing-spacing-3xl) * 2)",
          height: "calc(var(--spacing-spacing-3xl) * 2)",
          backgroundColor: `var(${varName})`,
          borderRadius: "var(--radius-radius-sm)",
          border: "1px solid var(--border-secondary)",
          backgroundImage:
            "linear-gradient(45deg, var(--grey-100) 25%, transparent 25%), linear-gradient(-45deg, var(--grey-100) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--grey-100) 75%), linear-gradient(-45deg, transparent 75%, var(--grey-100) 75%)",
          backgroundSize:
            "var(--spacing-spacing-md) var(--spacing-spacing-md), var(--spacing-spacing-md) var(--spacing-spacing-md), var(--spacing-spacing-md) var(--spacing-spacing-md), var(--spacing-spacing-md) var(--spacing-spacing-md)",
          backgroundPosition:
            "0 0, 0 var(--spacing-spacing-xs), var(--spacing-spacing-xs) calc(var(--spacing-spacing-xs) * -1), calc(var(--spacing-spacing-xs) * -1) 0",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: `var(${varName})`,
            borderRadius: "var(--radius-radius-sm)",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-spacing-3xs)",
        }}
      >
        <span style={labelStyle}>{name}</span>
        <code style={codeStyle}>{`var(${varName})`}</code>
      </div>
    </div>
  );
}

function SwatchGrid({ items }: { items: SwatchItem[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fill, minmax(calc(var(--spacing-spacing-3xl) * 2), 1fr))",
        gap: "var(--spacing-spacing-lg)",
      }}
    >
      {items.map((item) => (
        <Swatch key={item.varName} name={item.name} varName={item.varName} />
      ))}
    </div>
  );
}

function PaletteRow({
  title,
  prefix,
  steps,
}: {
  title: string;
  prefix: string;
  steps: string[];
}) {
  const items: SwatchItem[] = steps.map((step) => ({
    name: `${prefix}-${step}`,
    varName: `--${prefix}-${step}`,
  }));
  return (
    <section>
      <h3 style={sectionTitleStyle}>{title}</h3>
      <SwatchGrid items={items} />
    </section>
  );
}

function SemanticGroup({
  title,
  items,
}: {
  title: string;
  items: SwatchItem[];
}) {
  return (
    <section>
      <h3 style={sectionTitleStyle}>{title}</h3>
      <SwatchGrid items={items} />
    </section>
  );
}

/* ============================================ */
/* Stories                                        */
/* ============================================ */

export const Primitive: Story = {
  render: () => (
    <div style={groupGap}>
      {PALETTES.map((palette) => (
        <PaletteRow key={palette.prefix} {...palette} />
      ))}
      {ALPHAS.map((palette) => (
        <PaletteRow key={palette.prefix} {...palette} />
      ))}
    </div>
  ),
};

export const Semantic: Story = {
  render: () => (
    <div style={groupGap}>
      <SemanticGroup title="Text" items={SEMANTIC_TEXT} />
      <SemanticGroup title="Background" items={SEMANTIC_BACKGROUND} />
      <SemanticGroup title="Border" items={SEMANTIC_BORDER} />
      <SemanticGroup title="Icon" items={SEMANTIC_ICON} />
    </div>
  ),
};

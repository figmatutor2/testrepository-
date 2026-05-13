import type { Meta, StoryObj } from "@storybook/react";
import "../../tokens/index.css";

const meta = {
  title: "Tokens/Typography",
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

interface TypeToken {
  name: string;
  prefix: string;
  size: string;
  lineHeight: string;
  weight: string;
  letterSpacing: string;
}

const TYPE_TOKENS: TypeToken[] = [
  {
    name: "H1Headline",
    prefix: "type-h1headline",
    size: "28px",
    lineHeight: "32px",
    weight: "700",
    letterSpacing: "0",
  },
  {
    name: "H2Headline",
    prefix: "type-h2headline",
    size: "24px",
    lineHeight: "28px",
    weight: "700",
    letterSpacing: "0",
  },
  {
    name: "S1Subtitle",
    prefix: "type-s1subtitle",
    size: "18px",
    lineHeight: "20px",
    weight: "700",
    letterSpacing: "0",
  },
  {
    name: "S2Subtitle",
    prefix: "type-s2subtitle",
    size: "16px",
    lineHeight: "20px",
    weight: "700",
    letterSpacing: "0",
  },
  {
    name: "B1Body",
    prefix: "type-b1body",
    size: "15px",
    lineHeight: "18px",
    weight: "700",
    letterSpacing: "0",
  },
  {
    name: "B2Body",
    prefix: "type-b2body",
    size: "14px",
    lineHeight: "16px",
    weight: "400",
    letterSpacing: "0",
  },
  {
    name: "B3Body",
    prefix: "type-b3body",
    size: "14px",
    lineHeight: "16px",
    weight: "700",
    letterSpacing: "0",
  },
  {
    name: "B4Body",
    prefix: "type-b4body",
    size: "13px",
    lineHeight: "16px",
    weight: "700",
    letterSpacing: "0",
  },
  {
    name: "B5Body",
    prefix: "type-b5body",
    size: "12px",
    lineHeight: "14px",
    weight: "400",
    letterSpacing: "0",
  },
  {
    name: "C1Caption",
    prefix: "type-c1caption",
    size: "11px",
    lineHeight: "16px",
    weight: "400",
    letterSpacing: "-0.3px",
  },
  {
    name: "C2Caption",
    prefix: "type-c2caption",
    size: "10px",
    lineHeight: "16px",
    weight: "400",
    letterSpacing: "-0.3px",
  },
];

const FONT_SIZES: { name: string; varName: string; value: string }[] = [
  { name: "font-size-10", varName: "--font-size-10", value: "10px" },
  { name: "font-size-11", varName: "--font-size-11", value: "11px" },
  { name: "font-size-12", varName: "--font-size-12", value: "12px" },
  { name: "font-size-13", varName: "--font-size-13", value: "13px" },
  { name: "font-size-14", varName: "--font-size-14", value: "14px" },
  { name: "font-size-15", varName: "--font-size-15", value: "15px" },
  { name: "font-size-16", varName: "--font-size-16", value: "16px" },
  { name: "font-size-18", varName: "--font-size-18", value: "18px" },
  { name: "font-size-24", varName: "--font-size-24", value: "24px" },
  { name: "font-size-28", varName: "--font-size-28", value: "28px" },
];

const FONT_WEIGHTS: { name: string; varName: string; value: string }[] = [
  {
    name: "font-weight-400 (Regular)",
    varName: "--font-weight-400",
    value: "400",
  },
  {
    name: "font-weight-700 (Bold)",
    varName: "--font-weight-700",
    value: "700",
  },
];

const SAMPLE_TEXT =
  "다람쥐 헌 쳇바퀴에 타고파 — The quick brown fox jumps over the lazy dog";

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

const captionStyle: React.CSSProperties = {
  fontFamily: "var(--type-b5body-font-family)",
  fontSize: "var(--type-b5body-font-size)",
  fontWeight: "var(--type-b5body-font-weight)",
  lineHeight: "var(--type-b5body-line-height)",
  color: "var(--text-secondary)",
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

function TypeSampleRow({ token }: { token: TypeToken }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-spacing-sm)",
        padding: "var(--spacing-spacing-lg) var(--spacing-spacing-md)",
        borderBottom: "1px solid var(--border-secondary)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--spacing-spacing-md)",
          alignItems: "baseline",
        }}
      >
        <span style={labelStyle}>{token.name}</span>
        <span style={captionStyle}>
          {token.size} · line-height {token.lineHeight} · weight {token.weight}
          {token.letterSpacing !== "0" &&
            ` · letter-spacing ${token.letterSpacing}`}
        </span>
      </div>
      <div
        style={{
          fontFamily: `var(--${token.prefix}-font-family)`,
          fontSize: `var(--${token.prefix}-font-size)`,
          fontWeight: `var(--${token.prefix}-font-weight)`,
          lineHeight: `var(--${token.prefix}-line-height)`,
          letterSpacing: `var(--${token.prefix}-letter-spacing)`,
          color: "var(--text-primary)",
        }}
      >
        {SAMPLE_TEXT}
      </div>
      <code style={codeStyle}>{`var(--${token.prefix}-*)`}</code>
    </div>
  );
}

function FontSizeRow({
  name,
  varName,
  value,
}: {
  name: string;
  varName: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "calc(var(--spacing-spacing-3xl) * 4) calc(var(--spacing-spacing-3xl) * 2) 1fr",
        alignItems: "baseline",
        gap: "var(--spacing-spacing-md)",
        padding: "var(--spacing-spacing-sm) var(--spacing-spacing-md)",
        borderBottom: "1px solid var(--border-secondary)",
      }}
    >
      <span style={labelStyle}>{name}</span>
      <span style={captionStyle}>{value}</span>
      <span
        style={{
          fontFamily: "var(--font-family-font-family)",
          fontSize: `var(${varName})`,
          fontWeight: "var(--font-weight-400)",
          color: "var(--text-primary)",
        }}
      >
        Aa 가나 123
      </span>
    </div>
  );
}

function FontWeightRow({
  name,
  varName,
  value,
}: {
  name: string;
  varName: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "calc(var(--spacing-spacing-3xl) * 5) calc(var(--spacing-spacing-3xl) * 2) 1fr",
        alignItems: "baseline",
        gap: "var(--spacing-spacing-md)",
        padding: "var(--spacing-spacing-sm) var(--spacing-spacing-md)",
        borderBottom: "1px solid var(--border-secondary)",
      }}
    >
      <span style={labelStyle}>{name}</span>
      <span style={captionStyle}>{value}</span>
      <span
        style={{
          fontFamily: "var(--font-family-font-family)",
          fontSize: "var(--font-size-18)",
          fontWeight: `var(${varName})`,
          color: "var(--text-primary)",
        }}
      >
        다람쥐 헌 쳇바퀴 — The quick brown fox
      </span>
    </div>
  );
}

/* ============================================ */
/* Stories                                        */
/* ============================================ */

export const TypeScale: Story = {
  render: () => (
    <section>
      <h3 style={sectionTitleStyle}>Type Scale (Semantic)</h3>
      <div
        style={{
          border: "1px solid var(--border-secondary)",
          borderRadius: "var(--radius-radius-sm)",
          overflow: "hidden",
        }}
      >
        {TYPE_TOKENS.map((token) => (
          <TypeSampleRow key={token.prefix} token={token} />
        ))}
      </div>
    </section>
  ),
};

export const FontSize: Story = {
  render: () => (
    <section>
      <h3 style={sectionTitleStyle}>Font Size (Primitive)</h3>
      <div
        style={{
          border: "1px solid var(--border-secondary)",
          borderRadius: "var(--radius-radius-sm)",
          overflow: "hidden",
        }}
      >
        {FONT_SIZES.map((step) => (
          <FontSizeRow key={step.varName} {...step} />
        ))}
      </div>
    </section>
  ),
};

export const FontWeight: Story = {
  render: () => (
    <section>
      <h3 style={sectionTitleStyle}>Font Weight (Primitive)</h3>
      <div
        style={{
          border: "1px solid var(--border-secondary)",
          borderRadius: "var(--radius-radius-sm)",
          overflow: "hidden",
        }}
      >
        {FONT_WEIGHTS.map((step) => (
          <FontWeightRow key={step.varName} {...step} />
        ))}
      </div>
    </section>
  ),
};

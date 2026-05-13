import type { Meta, StoryObj } from "@storybook/react";
import "../../tokens/index.css";

const meta = {
  title: "Tokens/Spacing",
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

const SPACING_STEPS: { name: string; varName: string; value: string }[] = [
  { name: "spacing-none", varName: "--spacing-spacing-none", value: "0" },
  { name: "spacing-3xs", varName: "--spacing-spacing-3xs", value: "2px" },
  { name: "spacing-xxs", varName: "--spacing-spacing-xxs", value: "4px" },
  { name: "spacing-xs", varName: "--spacing-spacing-xs", value: "8px" },
  { name: "spacing-sm", varName: "--spacing-spacing-sm", value: "12px" },
  { name: "spacing-md", varName: "--spacing-spacing-md", value: "16px" },
  { name: "spacing-lg", varName: "--spacing-spacing-lg", value: "20px" },
  { name: "spacing-xl", varName: "--spacing-spacing-xl", value: "24px" },
  { name: "spacing-2xl", varName: "--spacing-spacing-2xl", value: "32px" },
  { name: "spacing-3xl", varName: "--spacing-spacing-3xl", value: "40px" },
];

const RADIUS_STEPS: { name: string; varName: string; value: string }[] = [
  { name: "radius-none", varName: "--radius-radius-none", value: "0" },
  { name: "radius-xxs", varName: "--radius-radius-xxs", value: "2px" },
  { name: "radius-xs", varName: "--radius-radius-xs", value: "4px" },
  { name: "radius-sm", varName: "--radius-radius-sm", value: "8px" },
  { name: "radius-lg", varName: "--radius-radius-lg", value: "16px" },
  { name: "radius-xl", varName: "--radius-radius-xl", value: "24px" },
];

const SHADOW_STEPS: { name: string; varName: string }[] = [
  { name: "shadow-sm", varName: "--shadow-sm" },
  { name: "shadow-lg", varName: "--shadow-lg" },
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

function SpacingRow({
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
        alignItems: "center",
        gap: "var(--spacing-spacing-md)",
        padding: "var(--spacing-spacing-sm) var(--spacing-spacing-md)",
        borderBottom: "1px solid var(--border-secondary)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-spacing-3xs)",
        }}
      >
        <span style={labelStyle}>{name}</span>
        <span style={captionStyle}>{value}</span>
      </div>
      <code style={codeStyle}>{`var(${varName})`}</code>
      <div
        style={{
          height: "var(--spacing-spacing-xl)",
          width: `var(${varName})`,
          backgroundColor: "var(--background-active)",
          borderRadius: "var(--radius-radius-xxs)",
        }}
      />
    </div>
  );
}

function RadiusBox({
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
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-spacing-xs)",
      }}
    >
      <div
        style={{
          width: "calc(var(--spacing-spacing-3xl) * 2)",
          height: "calc(var(--spacing-spacing-3xl) * 2)",
          backgroundColor: "var(--primary-100)",
          border: "1px solid var(--border-focus)",
          borderRadius: `var(${varName})`,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-spacing-3xs)",
        }}
      >
        <span style={labelStyle}>{name}</span>
        <span style={captionStyle}>{value}</span>
        <code style={codeStyle}>{`var(${varName})`}</code>
      </div>
    </div>
  );
}

function ShadowBox({ name, varName }: { name: string; varName: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-spacing-md)",
        padding: "var(--spacing-spacing-2xl)",
        backgroundColor: "var(--background-grey)",
        borderRadius: "var(--radius-radius-sm)",
      }}
    >
      <div
        style={{
          width: "calc(var(--spacing-spacing-3xl) * 3)",
          height: "calc(var(--spacing-spacing-3xl) * 3)",
          backgroundColor: "var(--background-white)",
          borderRadius: "var(--radius-radius-sm)",
          boxShadow: `var(${varName})`,
        }}
      />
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

/* ============================================ */
/* Stories                                        */
/* ============================================ */

export const Spacing: Story = {
  render: () => (
    <section>
      <h3 style={sectionTitleStyle}>Spacing</h3>
      <div
        style={{
          border: "1px solid var(--border-secondary)",
          borderRadius: "var(--radius-radius-sm)",
          overflow: "hidden",
        }}
      >
        {SPACING_STEPS.map((step) => (
          <SpacingRow key={step.varName} {...step} />
        ))}
      </div>
    </section>
  ),
};

export const Radius: Story = {
  render: () => (
    <section>
      <h3 style={sectionTitleStyle}>Radius</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(calc(var(--spacing-spacing-3xl) * 2), 1fr))",
          gap: "var(--spacing-spacing-lg)",
        }}
      >
        {RADIUS_STEPS.map((step) => (
          <RadiusBox key={step.varName} {...step} />
        ))}
      </div>
    </section>
  ),
};

export const Shadow: Story = {
  render: () => (
    <section>
      <h3 style={sectionTitleStyle}>Shadow</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(calc(var(--spacing-spacing-3xl) * 4), 1fr))",
          gap: "var(--spacing-spacing-lg)",
        }}
      >
        {SHADOW_STEPS.map((step) => (
          <ShadowBox key={step.varName} {...step} />
        ))}
      </div>
    </section>
  ),
};

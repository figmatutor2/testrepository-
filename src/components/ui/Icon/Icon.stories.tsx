import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Icon, iconNames, type IconName } from "./Icon";

const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/%ED%85%8C%EC%8A%A4%ED%8A%B8%ED%8C%8C%EC%9D%BC?node-id=5-1437",
    },
  },
  argTypes: {
    name: {
      control: "select",
      options: iconNames,
    },
    size: {
      control: { type: "number", min: 12, max: 64, step: 2 },
    },
    color: {
      control: "color",
    },
  },
  args: {
    name: "location",
    size: 24,
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole("img", { hidden: true });
    await expect(svg).toBeInTheDocument();
  },
};

export const AllIcons: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, minmax(80px, 1fr))",
        gap: "var(--spacing-spacing-md)",
        color: "var(--icon-grey)",
      }}
    >
      {iconNames.map((name) => (
        <div
          key={name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-spacing-xs)",
            padding: "var(--spacing-spacing-sm)",
            border: "1px solid var(--border-secondary)",
            borderRadius: "var(--radius-radius-sm)",
          }}
        >
          <Icon name={name} aria-label={name} />
          <code
            style={{
              fontFamily: "var(--font-family-font-family)",
              fontSize: "var(--font-size-12)",
              color: "var(--text-secondary)",
            }}
          >
            {name}
          </code>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-spacing-lg)",
        color: "var(--icon-grey)",
      }}
    >
      {[16, 20, 24, 32, 48].map((size) => (
        <div
          key={size}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-spacing-xs)",
          }}
        >
          <Icon {...args} size={size} />
          <code
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--text-secondary)",
            }}
          >
            {size}
          </code>
        </div>
      ))}
    </div>
  ),
};

export const SemanticColors: Story = {
  render: (args) => {
    const swatches: Array<{ token: string; cssVar: string }> = [
      { token: "icon/grey", cssVar: "--icon-grey" },
      { token: "icon/light-grey", cssVar: "--icon-light-grey" },
      { token: "text/primary", cssVar: "--text-primary" },
      { token: "text/recommend", cssVar: "--text-recommend" },
      { token: "background/active", cssVar: "--background-active" },
      { token: "background/pick", cssVar: "--background-pick" },
    ];
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(140px, 1fr))",
          gap: "var(--spacing-spacing-md)",
        }}
      >
        {swatches.map(({ token, cssVar }) => (
          <div
            key={cssVar}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--spacing-spacing-sm)",
              padding: "var(--spacing-spacing-sm)",
              border: "1px solid var(--border-secondary)",
              borderRadius: "var(--radius-radius-sm)",
              color: `var(${cssVar})`,
            }}
          >
            <Icon {...args} />
            <code
              style={{
                fontSize: "var(--font-size-12)",
                color: "var(--text-secondary)",
              }}
            >
              {token}
            </code>
          </div>
        ))}
      </div>
    );
  },
};

const variantStory = (name: IconName): Story => ({
  args: { name },
});

export const Location = variantStory("location");
export const SearchIcon = variantStory("search");
export const Next = variantStory("next");
export const Back = variantStory("back");
export const MenuIcon = variantStory("menu");
export const Newpage = variantStory("newpage");
export const Desktop = variantStory("desktop");
export const Mobile = variantStory("mobile");
export const Card = variantStory("card");

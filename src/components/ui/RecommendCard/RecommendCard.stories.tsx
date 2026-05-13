import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { RecommendCard } from "./RecommendCard";

const FIGMA_URL =
  "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/%ED%85%8C%EC%8A%A4%ED%8A%B8%ED%8C%8C%EC%9D%BC?node-id=8-114";

const IMAGE_1 =
  "https://www.figma.com/api/mcp/asset/b8581b1b-f7c8-45e4-8fa4-6bc2c073cac5";

const meta = {
  title: "UI/RecommendCard",
  component: RecommendCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    imageSrc: { control: "text" },
    imageAlt: { control: "text" },
    title: { control: "text" },
    badgeVariant: {
      control: "inline-radio",
      options: ["pick", "recommend", null],
    },
    badgeLabel: { control: "text" },
  },
} satisfies Meta<typeof RecommendCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Variants                                       */
/* ============================================ */
export const Default: Story = {
  args: {
    imageSrc: IMAGE_1,
    imageAlt: "Kart Rider game thumbnail",
    title: "Game name",
    badgeVariant: "pick",
  },
};

export const WithRecommendBadge: Story = {
  args: {
    imageSrc: IMAGE_1,
    imageAlt: "Kart Rider game thumbnail",
    title: "Game name",
    badgeVariant: "recommend",
  },
};

export const WithoutBadge: Story = {
  args: {
    imageSrc: IMAGE_1,
    imageAlt: "Kart Rider game thumbnail",
    title: "Game name",
    badgeVariant: null,
  },
};

/* ============================================ */
/* Pair (matches Figma frame layout)              */
/* ============================================ */
export const Pair: Story = {
  args: {
    imageSrc: IMAGE_1,
    imageAlt: "Kart Rider game thumbnail",
    title: "Game name",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "var(--spacing-spacing-xl)" }}>
      <RecommendCard {...args} />
      <RecommendCard {...args} />
    </div>
  ),
};

/* ============================================ */
/* Interaction test                               */
/* ============================================ */
export const RendersBadgeImageAndTitle: Story = {
  args: {
    imageSrc: IMAGE_1,
    imageAlt: "Kart Rider game thumbnail",
    title: "Game name",
    badgeVariant: "pick",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("thumbnail renders with accessible alt text", async () => {
      const img = canvas.getByAltText("Kart Rider game thumbnail");
      await expect(img).toBeInTheDocument();
      await expect(img.tagName).toBe("IMG");
    });

    await step("default Pick badge renders", async () => {
      await expect(canvas.getByText("Pick")).toBeInTheDocument();
    });

    await step("title renders", async () => {
      await expect(canvas.getByText("Game name")).toBeInTheDocument();
    });
  },
};

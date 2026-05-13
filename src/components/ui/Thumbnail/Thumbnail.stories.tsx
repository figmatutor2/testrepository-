import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Thumbnail } from "./Thumbnail";

const FIGMA_URL =
  "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/%ED%85%8C%EC%8A%A4%ED%8A%B8%ED%8C%8C%EC%9D%BC?node-id=8-72";

const IMAGE_1 =
  "https://www.figma.com/api/mcp/asset/d82ef041-096a-46dc-b86a-8fe0d3fe4ade";
const IMAGE_2 =
  "https://www.figma.com/api/mcp/asset/2033ce33-20ca-4d54-9bef-748f976490b2";

const meta = {
  title: "UI/Thumbnail",
  component: Thumbnail,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    src: { control: "text" },
    alt: { control: "text" },
  },
} satisfies Meta<typeof Thumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Variants                                       */
/* ============================================ */
export const Image1: Story = {
  args: {
    src: IMAGE_1,
    alt: "Game thumbnail 1",
  },
};

export const Image2: Story = {
  args: {
    src: IMAGE_2,
    alt: "Game thumbnail 2",
  },
};

/* ============================================ */
/* Pair (matches Figma frame layout)              */
/* ============================================ */
export const Pair: Story = {
  args: {
    src: IMAGE_1,
    alt: "Game thumbnail 1",
  },
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-spacing-xl)" }}>
      <Thumbnail src={IMAGE_1} alt="Game thumbnail 1" />
      <Thumbnail src={IMAGE_2} alt="Game thumbnail 2" />
    </div>
  ),
};

/* ============================================ */
/* Interaction test                               */
/* ============================================ */
export const HasAccessibleAlt: Story = {
  args: {
    src: IMAGE_1,
    alt: "Game thumbnail 1",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("thumbnail renders with accessible alt text", async () => {
      const img = canvas.getByAltText("Game thumbnail 1");
      await expect(img).toBeInTheDocument();
      await expect(img.tagName).toBe("IMG");
    });
  },
};

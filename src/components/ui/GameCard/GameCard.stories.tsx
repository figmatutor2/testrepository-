import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { GameCard } from "./GameCard";

const FIGMA_URL =
  "https://www.figma.com/design/7IeRNVQ483UAQJJmgBIozv/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=9-580";

const SAMPLE_IMAGE =
  "https://www.figma.com/api/mcp/asset/78776109-3a5b-4c00-8de0-09ffec3cc910";

const meta = {
  title: "UI/GameCard",
  component: GameCard,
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
    category: { control: "text" },
    orientation: {
      control: "inline-radio",
      options: ["vertical", "horizontal"],
    },
    showUpdateBadge: { control: "boolean" },
    updateBadgeLabel: { control: "text" },
    supportsDesktop: { control: "boolean" },
    supportsMobile: { control: "boolean" },
  },
} satisfies Meta<typeof GameCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const baseArgs = {
  imageSrc: SAMPLE_IMAGE,
  imageAlt: "MapleStory game thumbnail",
  title: "game name",
  category: "game category",
} as const;

/* ============================================ */
/* Variants — orientation                         */
/* ============================================ */
export const Vertical: Story = {
  args: {
    ...baseArgs,
    orientation: "vertical",
  },
};

export const Horizontal: Story = {
  args: {
    ...baseArgs,
    orientation: "horizontal",
  },
};

/* ============================================ */
/* Variants — badge                               */
/* ============================================ */
export const VerticalWithoutBadge: Story = {
  args: {
    ...baseArgs,
    orientation: "vertical",
    showUpdateBadge: false,
  },
};

export const HorizontalWithoutBadge: Story = {
  args: {
    ...baseArgs,
    orientation: "horizontal",
    showUpdateBadge: false,
  },
};

/* ============================================ */
/* Variants — device support                      */
/* ============================================ */
export const DesktopOnly: Story = {
  args: {
    ...baseArgs,
    supportsMobile: false,
  },
};

export const MobileOnly: Story = {
  args: {
    ...baseArgs,
    supportsDesktop: false,
  },
};

/* ============================================ */
/* Gallery — matches Figma frame layout          */
/* ============================================ */
export const Gallery: Story = {
  args: { ...baseArgs },
  render: (args) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, auto)",
        gap: "var(--spacing-spacing-xl)",
      }}
    >
      <GameCard {...args} orientation="vertical" />
      <GameCard {...args} orientation="vertical" />
      <GameCard {...args} orientation="horizontal" />
      <GameCard {...args} orientation="horizontal" />
    </div>
  ),
};

/* ============================================ */
/* Interaction test                               */
/* ============================================ */
export const RendersTitleCategoryAndBadge: Story = {
  args: {
    ...baseArgs,
    orientation: "vertical",
    showUpdateBadge: true,
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("thumbnail renders with accessible alt text", async () => {
      const img = canvas.getByAltText("MapleStory game thumbnail");
      await expect(img).toBeInTheDocument();
      await expect(img.tagName).toBe("IMG");
    });

    await step("title renders", async () => {
      await expect(canvas.getByText("game name")).toBeInTheDocument();
    });

    await step("category renders", async () => {
      await expect(canvas.getByText("game category")).toBeInTheDocument();
    });

    await step("default Update badge renders", async () => {
      await expect(canvas.getByText("Update")).toBeInTheDocument();
    });

    await step("device icons render with accessible labels", async () => {
      await expect(
        canvas.getByLabelText("Desktop supported")
      ).toBeInTheDocument();
      await expect(
        canvas.getByLabelText("Mobile supported")
      ).toBeInTheDocument();
    });
  },
};

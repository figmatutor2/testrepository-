import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const FIGMA_URL =
  "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/%ED%85%8C%EC%8A%A4%ED%8A%B8%ED%8C%8C%EC%9D%BC?node-id=6-1248&t=9k3baFosQ2qJvO87-4";

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const logo = canvas.getByRole("img", { name: "NEXON" });
    await expect(logo).toBeInTheDocument();
    await expect(logo).toHaveAttribute("aria-label", "NEXON");
    await expect(logo).toHaveAttribute("alt", "NEXON");
  },
};

export const CustomWidth: Story = {
  args: {
    width: 200,
  },
};

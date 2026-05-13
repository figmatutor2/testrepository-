import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Page } from "./Page";

const meta = {
  title: "Pages/Page",
  component: Page,
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/%ED%85%8C%EC%8A%A4%ED%8A%B8%ED%8C%8C%EC%9D%BC?node-id=7-1228",
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Verify the section headings render.
    await expect(
      canvas.getByRole("heading", { name: "추천게임" })
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole("heading", { name: "전체 게임" })
    ).toBeInTheDocument();
  },
};

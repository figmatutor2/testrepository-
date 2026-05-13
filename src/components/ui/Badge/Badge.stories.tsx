import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Badge } from "./Badge";

const FIGMA_URL =
  "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/%ED%85%8C%EC%8A%A4%ED%8A%B8%ED%8C%8C%EC%9D%BC?node-id=8-89";

const meta = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["pick", "recommend", "update"],
    },
    children: { control: "text" },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Variants                                       */
/* ============================================ */
export const Pick: Story = {
  args: { variant: "pick" },
};

export const Recommend: Story = {
  args: { variant: "recommend" },
};

export const Update: Story = {
  args: { variant: "update" },
};

/* ============================================ */
/* Custom label                                   */
/* ============================================ */
export const CustomLabel: Story = {
  args: { variant: "pick", children: "Hot" },
};

/* ============================================ */
/* Interaction test                               */
/* ============================================ */
export const RendersDefaultLabels: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-spacing-xs)" }}>
      <Badge variant="pick" />
      <Badge variant="recommend" />
      <Badge variant="update" />
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("pick variant renders default 'Pick' label", async () => {
      await expect(canvas.getByText("Pick")).toBeInTheDocument();
    });

    await step("recommend variant renders default '추천' label", async () => {
      await expect(canvas.getByText("추천")).toBeInTheDocument();
    });

    await step("update variant renders default 'Update' label", async () => {
      await expect(canvas.getByText("Update")).toBeInTheDocument();
    });
  },
};

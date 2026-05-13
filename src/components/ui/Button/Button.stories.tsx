import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/%ED%85%8C%EC%8A%A4%ED%8A%B8%ED%8C%8C%EC%9D%BC?node-id=7-1079";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    children: "Button",
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary", "outline"],
    },
    size: {
      control: "inline-radio",
      options: ["lg", "md", "sm"],
    },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Primary                                        */
/* ============================================ */
export const PrimaryLarge: Story = {
  args: { variant: "primary", size: "lg" },
};

export const PrimaryMedium: Story = {
  args: { variant: "primary", size: "md" },
};

export const PrimarySmall: Story = {
  args: { variant: "primary", size: "sm" },
};

/* ============================================ */
/* Secondary                                      */
/* ============================================ */
export const SecondaryLarge: Story = {
  args: { variant: "secondary", size: "lg" },
};

export const SecondaryMedium: Story = {
  args: { variant: "secondary", size: "md" },
};

export const SecondarySmall: Story = {
  args: { variant: "secondary", size: "sm" },
};

/* ============================================ */
/* Outline                                        */
/* ============================================ */
export const OutlineLarge: Story = {
  args: { variant: "outline", size: "lg" },
};

export const OutlineMedium: Story = {
  args: { variant: "outline", size: "md" },
};

export const OutlineSmall: Story = {
  args: { variant: "outline", size: "sm" },
};

/* ============================================ */
/* States                                         */
/* ============================================ */
export const Disabled: Story = {
  args: { variant: "primary", size: "lg", disabled: true },
};

/* ============================================ */
/* Interaction test                               */
/* ============================================ */
export const ClickInteraction: Story = {
  args: { variant: "primary", size: "lg" },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /button/i });

    await step("button is rendered with correct label", async () => {
      await expect(button).toBeInTheDocument();
      await expect(button).toHaveTextContent("Button");
    });

    await step("clicking the button fires onClick", async () => {
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    });
  },
};

export const DisabledDoesNotFireClick: Story = {
  args: { variant: "primary", size: "lg", disabled: true },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /button/i });

    await step("disabled button does not fire onClick", async () => {
      await userEvent.click(button);
      await expect(args.onClick).not.toHaveBeenCalled();
    });
  },
};

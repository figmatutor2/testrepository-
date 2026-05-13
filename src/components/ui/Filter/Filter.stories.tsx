import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Filter } from "./Filter";

const FIGMA_URL =
  "https://www.figma.com/design/7IeRNVQ483UAQJJmgBIozv/-%EC%8B%9C%EC%A6%8C-%EB%84%A5%EC%8A%A8-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=9-150";

const meta = {
  title: "UI/Filter",
  component: Filter,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    label: { control: "text" },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    onToggle: { action: "toggle" },
  },
  args: {
    label: "FILTER",
  },
} satisfies Meta<typeof Filter>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Variants — by state                            */
/* ============================================ */
export const Default: Story = {
  args: { selected: false, disabled: false },
};

export const Selected: Story = {
  args: { selected: true, disabled: false },
};

export const Disabled: Story = {
  args: { selected: false, disabled: true },
};

export const SelectedDisabled: Story = {
  args: { selected: true, disabled: true },
};

/* ============================================ */
/* All visual states (incl. hover hint)           */
/* ============================================ */
export const AllStates: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-spacing-sm)",
        padding: "var(--spacing-spacing-md)",
        background: "var(--background-grey)",
      }}
    >
      <Filter label="DEFAULT" />
      <Filter label="SELECTED" selected />
      <Filter label="DISABLED" disabled />
    </div>
  ),
};

/* ============================================ */
/* Interaction test                               */
/* ============================================ */
export const TogglesOnClick: Story = {
  args: {
    label: "FILTER",
    onToggle: fn(),
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("radio", { name: "FILTER" });

    await step("renders aria-checked=false initially", async () => {
      await expect(button).toHaveAttribute("aria-checked", "false");
    });

    await step("click triggers onToggle with next=true", async () => {
      await userEvent.click(button);
      await expect(args.onToggle).toHaveBeenCalledWith(true);
    });
  },
};

export const DisabledDoesNotToggle: Story = {
  args: {
    label: "FILTER",
    disabled: true,
    onToggle: fn(),
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("radio", { name: "FILTER" });

    await step("aria-disabled is true", async () => {
      await expect(button).toHaveAttribute("aria-disabled", "true");
    });

    await step("clicking disabled filter does not call onToggle", async () => {
      await userEvent.click(button);
      await expect(args.onToggle).not.toHaveBeenCalled();
    });
  },
};

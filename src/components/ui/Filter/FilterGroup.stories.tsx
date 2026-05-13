import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { FilterGroup, type FilterGroupOption } from "./FilterGroup";

const FIGMA_URL =
  "https://www.figma.com/design/7IeRNVQ483UAQJJmgBIozv/-%EC%8B%9C%EC%A6%8C-%EB%84%A5%EC%8A%A8-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=9-150";

const sampleOptions: FilterGroupOption[] = [
  { value: "all", label: "ALL" },
  { value: "new", label: "NEW" },
  { value: "hot", label: "HOT" },
  { value: "sale", label: "SALE" },
];

const meta = {
  title: "UI/FilterGroup",
  component: FilterGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    options: sampleOptions,
    ariaLabel: "Filter category",
  },
} satisfies Meta<typeof FilterGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Uncontrolled                                   */
/* ============================================ */
export const Uncontrolled: Story = {
  args: {
    defaultValue: "all",
  },
};

/* ============================================ */
/* Controlled                                     */
/* ============================================ */
export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>("new");
    return <FilterGroup {...args} value={value} onChange={setValue} />;
  },
};

/* ============================================ */
/* With a disabled option                         */
/* ============================================ */
export const WithDisabledOption: Story = {
  args: {
    defaultValue: "all",
    options: [
      { value: "all", label: "ALL" },
      { value: "new", label: "NEW" },
      { value: "soldout", label: "SOLDOUT", disabled: true },
      { value: "sale", label: "SALE" },
    ],
  },
};

/* ============================================ */
/* Interaction test — selection                   */
/* ============================================ */
export const SelectsOptionOnClick: Story = {
  args: {
    defaultValue: "all",
    onChange: fn(),
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("renders as a radiogroup", async () => {
      await expect(
        canvas.getByRole("radiogroup", { name: "Filter category" })
      ).toBeInTheDocument();
    });

    await step("default option is checked", async () => {
      const allOption = canvas.getByRole("radio", { name: "ALL" });
      await expect(allOption).toHaveAttribute("aria-checked", "true");
    });

    await step("clicking 'HOT' selects it and fires onChange", async () => {
      const hotOption = canvas.getByRole("radio", { name: "HOT" });
      await userEvent.click(hotOption);
      await expect(args.onChange).toHaveBeenCalledWith("hot");
      await expect(hotOption).toHaveAttribute("aria-checked", "true");
    });
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const FIGMA_URL =
  "https://www.figma.com/design/7IeRNVQ483UAQJJmgBIozv/?node-id=9-1640";

/** Decorator: 300px wide container to match the Figma frame width. */
const withFixedWidth = (Story: React.ComponentType) => (
  <div style={{ width: 300 }}>
    <Story />
  </div>
);

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  decorators: [withFixedWidth],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    onChange: { action: "change" },
    onSubmit: { action: "submit" },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Default — empty, placeholder visible            */
/* ============================================ */
export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("renders the searchbox with default placeholder", async () => {
      const input = canvas.getByRole("searchbox", { name: "검색" });
      await expect(input).toBeInTheDocument();
      await expect(input).toHaveAttribute("placeholder", "게임명 검색");
    });

    await step("renders the submit button", async () => {
      const button = canvas.getByRole("button", { name: "검색" });
      await expect(button).toBeInTheDocument();
    });
  },
};

/* ============================================ */
/* Filled — value already entered                  */
/* ============================================ */
export const Filled: Story = {
  args: {
    defaultValue: "메이플스토리",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("shows the prefilled value", async () => {
      const input = canvas.getByRole("searchbox", { name: "검색" });
      await expect(input).toHaveValue("메이플스토리");
    });
  },
};

/* ============================================ */
/* Focused — autofocus to demonstrate focus state */
/* ============================================ */
export const Focused: Story = {
  decorators: [withFixedWidth],
  render: (args) => <SearchBarFocused {...args} />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("input is focused on mount", async () => {
      const input = canvas.getByRole("searchbox", { name: "검색" });
      await expect(input).toHaveFocus();
    });
  },
};

function SearchBarFocused(args: React.ComponentProps<typeof SearchBar>) {
  return (
    <AutoFocusWrapper>
      <SearchBar {...args} />
    </AutoFocusWrapper>
  );
}

function AutoFocusWrapper({ children }: { children: React.ReactNode }) {
  // Autofocus the first searchbox we render so the focus-within style is visible.
  return (
    <div
      ref={(node) => {
        if (!node) return;
        const input = node.querySelector<HTMLInputElement>(
          'input[type="search"]'
        );
        input?.focus();
      }}
    >
      {children}
    </div>
  );
}

/* ============================================ */
/* Disabled                                        */
/* ============================================ */
export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "검색 비활성화",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("input and button are both disabled", async () => {
      const input = canvas.getByRole("searchbox", { name: "검색" });
      const button = canvas.getByRole("button", { name: "검색" });
      await expect(input).toBeDisabled();
      await expect(button).toBeDisabled();
    });
  },
};

/* ============================================ */
/* Interactive — typing + submit (Enter & button) */
/* ============================================ */
const onChangeFn = fn();
const onSubmitFn = fn();

export const Interactive: Story = {
  args: {
    onChange: onChangeFn,
    onSubmit: onSubmitFn,
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox", { name: "검색" });
    const button = canvas.getByRole("button", { name: "검색" });

    onChangeFn.mockClear();
    onSubmitFn.mockClear();

    await step("typing fires onChange with each keystroke", async () => {
      await userEvent.click(input);
      await userEvent.type(input, "넥슨");
      await expect(onChangeFn).toHaveBeenCalled();
      await expect(input).toHaveValue("넥슨");
    });

    await step("Enter key submits the current value", async () => {
      await userEvent.keyboard("{Enter}");
      await expect(onSubmitFn).toHaveBeenCalledWith("넥슨");
    });

    await step("clicking the search button also submits", async () => {
      onSubmitFn.mockClear();
      await userEvent.click(button);
      await expect(onSubmitFn).toHaveBeenCalledWith("넥슨");
    });
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { GnbBar } from "./GnbBar";

const FIGMA_URL =
  "https://www.figma.com/design/7IeRNVQ483UAQJJmgBIozv/?node-id=7-1157";

const meta = {
  title: "UI/GnbBar",
  component: GnbBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  args: {
    onMenuClick: fn(),
    onCardClick: fn(),
    onLocationClick: fn(),
    onSignUpClick: fn(),
    onLoginClick: fn(),
  },
} satisfies Meta<typeof GnbBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Default                                        */
/* ============================================ */
export const Default: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole("navigation", { name: /global navigation/i })
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole("button", { name: /메뉴 열기/i })
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole("button", { name: /로그인/i })
    ).toBeInTheDocument();
  },
};

/* ============================================ */
/* WithHandlers — interaction test                */
/* ============================================ */
export const WithHandlers: Story = {
  args: {},
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("clicking menu fires onMenuClick", async () => {
      await userEvent.click(canvas.getByRole("button", { name: /메뉴 열기/i }));
      await expect(args.onMenuClick).toHaveBeenCalledTimes(1);
    });

    await step("clicking card icon fires onCardClick", async () => {
      await userEvent.click(canvas.getByRole("button", { name: /^카드$/i }));
      await expect(args.onCardClick).toHaveBeenCalledTimes(1);
    });

    await step("clicking location icon fires onLocationClick", async () => {
      await userEvent.click(canvas.getByRole("button", { name: /매장 찾기/i }));
      await expect(args.onLocationClick).toHaveBeenCalledTimes(1);
    });

    await step("clicking sign up fires onSignUpClick", async () => {
      await userEvent.click(canvas.getByRole("button", { name: /회원가입/i }));
      await expect(args.onSignUpClick).toHaveBeenCalledTimes(1);
    });

    await step("clicking login fires onLoginClick", async () => {
      await userEvent.click(canvas.getByRole("button", { name: /로그인/i }));
      await expect(args.onLoginClick).toHaveBeenCalledTimes(1);
    });
  },
};

/* ============================================ */
/* Narrow viewport                                */
/* ============================================ */
export const Narrow: Story = {
  args: {},
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 375 }}>
        <Story />
      </div>
    ),
  ],
};

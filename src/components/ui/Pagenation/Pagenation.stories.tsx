import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Pagenation } from "./Pagenation";

const FIGMA_URL =
  "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/?node-id=7-1158";

const meta = {
  title: "UI/Pagenation",
  component: Pagenation,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "var(--grey-900)" }],
    },
  },
  args: {
    gameName: "메이플스토리",
    eventName: "신규 캐릭터 출시 이벤트",
    onClick: fn(),
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["default", "active"],
    },
    gameName: { control: "text" },
    eventName: { control: "text" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Pagenation>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Default state                                  */
/* ============================================ */
export const Default: Story = {
  args: { state: "default" },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    await step("renders gameName and eventName text", async () => {
      await expect(button).toBeInTheDocument();
      await expect(canvas.getByText("메이플스토리")).toBeInTheDocument();
      await expect(
        canvas.getByText("신규 캐릭터 출시 이벤트")
      ).toBeInTheDocument();
    });

    await step("clicking the pagination fires onClick", async () => {
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    });

    await step("default state has no aria-current", async () => {
      await expect(button).not.toHaveAttribute("aria-current");
    });
  },
};

/* ============================================ */
/* Active state                                   */
/* ============================================ */
export const Active: Story = {
  args: { state: "active" },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    await step("active state exposes aria-current", async () => {
      await expect(button).toHaveAttribute("aria-current", "true");
    });
  },
};

/* ============================================ */
/* Long event name — demonstrates 1-line ellipsis */
/* ============================================ */
export const LongEventName: Story = {
  args: {
    state: "default",
    gameName: "던전앤파이터",
    eventName:
      "아주 긴 이벤트 이름이 들어가서 한 줄로 잘리는 것을 시연하는 케이스입니다",
  },
};

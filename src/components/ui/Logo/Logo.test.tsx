import { expect, within } from "@storybook/test";
import { composeStories } from "@storybook/react";
import * as stories from "./Logo.stories";

const { Default, CustomWidth } = composeStories(stories);

/**
 * Note: This file uses @storybook/test only.
 * There is no separate test runner (no Vitest/Jest) configured in this project,
 * so these tests are intended to be executed via Storybook's test runner or
 * the in-browser play function flow.
 */
export const runDefaultTest = async (canvasElement: HTMLElement) => {
  await Default.run({ canvasElement });
  const canvas = within(canvasElement);
  const logo = canvas.getByRole("img", { name: "NEXON" });
  await expect(logo).toBeInTheDocument();
  await expect(logo).toHaveAttribute("alt", "NEXON");
  await expect(logo).toHaveAttribute("aria-label", "NEXON");
};

export const runCustomWidthTest = async (canvasElement: HTMLElement) => {
  await CustomWidth.run({ canvasElement });
  const canvas = within(canvasElement);
  const logo = canvas.getByRole("img", { name: "NEXON" });
  await expect(logo).toBeInTheDocument();
  await expect(logo).toHaveAttribute("width", "200");
};

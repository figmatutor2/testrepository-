import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Footer } from "./Footer";

const FIGMA_URL =
  "https://www.figma.com/design/09QyMt8cv1wVP1lkVb1nSd/?node-id=10-454";

const meta = {
  title: "UI/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ============================================ */
/* Default — Nexon Korea footer                   */
/* ============================================ */
export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("renders the footer landmark", async () => {
      const footer = canvas.getByRole("contentinfo", { name: "사이트 정보" });
      await expect(footer).toBeInTheDocument();
    });

    await step("renders all 7 primary policy links", async () => {
      await expect(canvas.getByText("이용약관")).toBeInTheDocument();
      await expect(canvas.getByText("개인정보처리방침")).toBeInTheDocument();
      await expect(canvas.getByText("청소년보호정책")).toBeInTheDocument();
      await expect(canvas.getByText("게임IP사용가이드")).toBeInTheDocument();
      await expect(canvas.getByText("게임시간선택제")).toBeInTheDocument();
      await expect(canvas.getByText("고객센터")).toBeInTheDocument();
      await expect(canvas.getByText("전체서비스")).toBeInTheDocument();
    });

    await step("renders all 7 secondary company links", async () => {
      await expect(canvas.getByText("회사소개")).toBeInTheDocument();
      await expect(canvas.getByText("채용안내")).toBeInTheDocument();
      await expect(canvas.getByText("윤리경영")).toBeInTheDocument();
      await expect(canvas.getByText("넥슨브랜드가이드")).toBeInTheDocument();
      await expect(canvas.getByText("광고문의")).toBeInTheDocument();
      await expect(canvas.getByText("넥슨PC방")).toBeInTheDocument();
      await expect(canvas.getByText("넥슨에센셜")).toBeInTheDocument();
    });

    await step("renders the copyright caption", async () => {
      await expect(
        canvas.getByText("© NEXON Korea Corporation All Rights Reserved.")
      ).toBeInTheDocument();
    });
  },
};

/* ============================================ */
/* CustomLinks — links rendered as anchors       */
/* ============================================ */
export const CustomLinks: Story = {
  args: {
    primaryLinks: [
      { label: "이용약관", href: "/terms" },
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "고객센터", href: "/support" },
    ],
    secondaryLinks: [
      { label: "회사소개", href: "/about" },
      { label: "채용안내", href: "/careers" },
    ],
    companyInfo: <p>커스텀 회사 정보 라인</p>,
    copyright: "© Custom Footer 2026",
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("renders custom links as anchors with href", async () => {
      const terms = canvas.getByRole("link", { name: "이용약관" });
      await expect(terms).toHaveAttribute("href", "/terms");
    });

    await step("renders custom copyright text", async () => {
      await expect(
        canvas.getByText("© Custom Footer 2026")
      ).toBeInTheDocument();
    });
  },
};

/* ============================================ */
/* WithClickHandlers — links rendered as buttons */
/* ============================================ */
const onTermsClick = fn();
const onAboutClick = fn();

export const WithClickHandlers: Story = {
  args: {
    primaryLinks: [
      { label: "이용약관", onClick: onTermsClick },
      { label: "개인정보처리방침" },
    ],
    secondaryLinks: [
      { label: "회사소개", onClick: onAboutClick },
      { label: "채용안내" },
    ],
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step("clicking '이용약관' fires onClick handler", async () => {
      const termsButton = canvas.getByRole("button", { name: "이용약관" });
      await userEvent.click(termsButton);
      await expect(onTermsClick).toHaveBeenCalledTimes(1);
    });

    await step("clicking '회사소개' fires its onClick handler", async () => {
      const aboutButton = canvas.getByRole("button", { name: "회사소개" });
      await userEvent.click(aboutButton);
      await expect(onAboutClick).toHaveBeenCalledTimes(1);
    });
  },
};

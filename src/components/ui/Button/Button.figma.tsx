import figma from "@figma/code-connect";
import { Button } from "./Button";

/**
 * Code Connect mapping for the Button component set.
 *
 * Figma variants:
 * - style (primary | secondary | outline)  → code `variant`
 * - size  (lg | md | sm)                   → code `size`
 * - state (default | hover | press)        → handled in CSS (:hover / :active), not exposed as a prop
 *
 * Text layer "Button" → children
 */
figma.connect(
  Button,
  "https://www.figma.com/design/7IeRNVQ483UAQJJmgBIozv/?node-id=6-1270",
  {
    props: {
      variant: figma.enum("style", {
        primary: "primary",
        secondary: "secondary",
        outline: "outline",
      }),
      size: figma.enum("size", {
        lg: "lg",
        md: "md",
        sm: "sm",
      }),
      label: figma.textContent("Button"),
    },
    example: ({ variant, size, label }) => (
      <Button variant={variant} size={size}>
        {label}
      </Button>
    ),
  }
);

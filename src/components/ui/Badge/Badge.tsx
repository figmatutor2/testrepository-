import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import styles from "./Badge.module.css";

export type BadgeVariant = "pick" | "recommend" | "update";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * Visual style of the badge.
   * - pick: orange background, default label "Pick"
   * - recommend: cyan background, default label "추천"
   */
  variant?: BadgeVariant;
  /**
   * Optional override for the label. If omitted, the label is derived from `variant`.
   */
  children?: ReactNode;
}

const variantClass: Record<BadgeVariant, string> = {
  pick: styles.pick,
  recommend: styles.recommend,
  update: styles.update,
};

const defaultLabel: Record<BadgeVariant, string> = {
  pick: "Pick",
  recommend: "추천",
  update: "Update",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = "pick", className, children, ...rest },
  ref
) {
  const classes = [styles.badge, variantClass[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <span ref={ref} className={classes} {...rest}>
      {children ?? defaultLabel[variant]}
    </span>
  );
});

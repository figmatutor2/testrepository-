import { forwardRef, type ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "outline";
export type ButtonSize = "lg" | "md" | "sm";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual style of the button.
   * - primary: dark filled (default)
   * - secondary: grey filled
   * - outline: bordered, transparent background
   */
  variant?: ButtonVariant;
  /**
   * Size of the button.
   * - lg: large (S2Subtitle, 16/20)
   * - md: medium (B1Body, 15/18)
   * - sm: small (B3Body, 14/16)
   */
  size?: ButtonSize;
}

const variantClass: Record<ButtonVariant, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  outline: styles.outline,
};

const sizeClass: Record<ButtonSize, string> = {
  lg: styles.sizeLg,
  md: styles.sizeMd,
  sm: styles.sizeSm,
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "lg",
      type = "button",
      className,
      children,
      ...rest
    },
    ref
  ) {
    const classes = [
      styles.button,
      variantClass[variant],
      sizeClass[size],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button ref={ref} type={type} className={classes} {...rest}>
        {children}
      </button>
    );
  }
);

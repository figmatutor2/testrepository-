import { forwardRef, type ButtonHTMLAttributes } from "react";
import styles from "./Pagenation.module.css";

export type PagenationState = "default" | "active";

export interface PagenationProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /**
   * Visual state of the pagination item.
   * - default: inactive slide indicator (translucent background)
   * - active: currently selected slide (primary background)
   * @default "default"
   */
  state?: PagenationState;
  /**
   * Game name shown on the first line.
   */
  gameName: string;
  /**
   * Event name shown on the second line. Truncates with ellipsis on overflow.
   */
  eventName: string;
}

const stateClass: Record<PagenationState, string> = {
  default: styles.stateDefault,
  active: styles.stateActive,
};

export const Pagenation = forwardRef<HTMLButtonElement, PagenationProps>(
  function Pagenation(
    {
      state = "default",
      gameName,
      eventName,
      type = "button",
      className,
      ...rest
    },
    ref
  ) {
    const classes = [styles.pagenation, stateClass[state], className]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        aria-current={state === "active" ? "true" : undefined}
        {...rest}
      >
        <span className={styles.gameName}>{gameName}</span>
        <span className={styles.eventName}>{eventName}</span>
      </button>
    );
  }
);

import {
  forwardRef,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import styles from "./Filter.module.css";

export interface FilterProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onToggle"> {
  /**
   * Visible label text. Rendered uppercase via CSS `text-transform`.
   */
  label: string;
  /**
   * Whether the filter is currently selected (active state).
   * Maps to `aria-checked`.
   */
  selected?: boolean;
  /**
   * When true, the filter cannot be interacted with. Reflected via
   * `aria-disabled` and CSS `pointer-events: none`.
   */
  disabled?: boolean;
  /**
   * Fired when the filter is toggled by the user (click, Space, or Enter).
   * Receives the next selected state. Used when the Filter is used standalone
   * outside of a `FilterGroup`.
   */
  onToggle?: (next: boolean) => void;
  /**
   * Override of the implicit ARIA role. By default a standalone Filter is
   * `role="radio"`. `FilterGroup` does not need to override this.
   */
  role?: string;
}

export const Filter = forwardRef<HTMLButtonElement, FilterProps>(
  function Filter(
    {
      label,
      selected = false,
      disabled = false,
      onToggle,
      onClick,
      onKeyDown,
      className,
      role = "radio",
      type = "button",
      tabIndex,
      ...rest
    },
    ref
  ) {
    const classes = [
      styles.filter,
      selected ? styles.selected : null,
      disabled ? styles.disabled : null,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onClick?.(event);
      if (event.defaultPrevented) return;
      onToggle?.(!selected);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || disabled) return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        onToggle?.(!selected);
      }
    };

    return (
      <button
        ref={ref}
        type={type}
        role={role}
        aria-checked={selected}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        tabIndex={tabIndex}
        className={classes}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        {...rest}
      >
        {label}
      </button>
    );
  }
);

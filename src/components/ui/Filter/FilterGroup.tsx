import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
} from "react";
import { Filter } from "./Filter";
import styles from "./FilterGroup.module.css";

export interface FilterGroupOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface FilterGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /**
   * Available options. Each option becomes a single Filter inside the group.
   */
  options: FilterGroupOption[];
  /**
   * Controlled selected value. Pair with `onChange`.
   */
  value?: string;
  /**
   * Initial value when uncontrolled. Ignored if `value` is provided.
   */
  defaultValue?: string;
  /**
   * Called when the user picks a different option.
   */
  onChange?: (value: string) => void;
  /**
   * Required accessible label, since the group acts as a `radiogroup`.
   */
  ariaLabel: string;
  className?: string;
}

function getEnabledIndices(options: FilterGroupOption[]): number[] {
  return options
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index !== -1);
}

export const FilterGroup = forwardRef<HTMLDivElement, FilterGroupProps>(
  function FilterGroup(
    { options, value, defaultValue, onChange, ariaLabel, className, ...rest },
    ref
  ) {
    const isControlled = value !== undefined;

    const [internalValue, setInternalValue] = useState<string | undefined>(
      defaultValue
    );
    const currentValue = isControlled ? value : internalValue;

    // The currently focused option index (for roving tabindex).
    const enabledIndices = useMemo(() => getEnabledIndices(options), [options]);

    const initialFocusIndex = useMemo(() => {
      const selectedIndex = options.findIndex(
        (option) => option.value === currentValue && !option.disabled
      );
      if (selectedIndex !== -1) return selectedIndex;
      return enabledIndices[0] ?? 0;
    }, [options, currentValue, enabledIndices]);

    const [focusIndex, setFocusIndex] = useState<number>(initialFocusIndex);

    // Keep focusIndex in sync if the selection changes externally.
    useEffect(() => {
      setFocusIndex(initialFocusIndex);
    }, [initialFocusIndex]);

    const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const setItemRef = useCallback(
      (index: number) => (node: HTMLButtonElement | null) => {
        itemRefs.current[index] = node;
      },
      []
    );

    const focusIndexRef = useRef(focusIndex);
    focusIndexRef.current = focusIndex;

    const moveFocus = useCallback(
      (direction: 1 | -1) => {
        if (enabledIndices.length === 0) return;
        const currentEnabledPos = enabledIndices.indexOf(focusIndexRef.current);
        const startPos = currentEnabledPos === -1 ? 0 : currentEnabledPos;
        const nextEnabledPos =
          (startPos + direction + enabledIndices.length) %
          enabledIndices.length;
        const nextIndex = enabledIndices[nextEnabledPos];
        setFocusIndex(nextIndex);
        const nextOption = options[nextIndex];
        if (nextOption) {
          if (!isControlled) setInternalValue(nextOption.value);
          onChange?.(nextOption.value);
          // defer focus to after re-render
          requestAnimationFrame(() => {
            itemRefs.current[nextIndex]?.focus();
          });
        }
      },
      [enabledIndices, options, isControlled, onChange]
    );

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        moveFocus(1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        moveFocus(-1);
      }
    };

    const handleSelect = (next: string) => {
      if (!isControlled) setInternalValue(next);
      onChange?.(next);
    };

    const classes = [styles.group, className].filter(Boolean).join(" ");

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-label={ariaLabel}
        className={classes}
        onKeyDown={handleKeyDown}
        {...rest}
      >
        {options.map((option, index) => {
          const isSelected = option.value === currentValue;
          const isFocusable = index === focusIndex && !option.disabled;
          return (
            <Filter
              key={option.value}
              ref={setItemRef(index)}
              label={option.label}
              selected={isSelected}
              disabled={option.disabled}
              tabIndex={isFocusable ? 0 : -1}
              onToggle={(next) => {
                if (next) handleSelect(option.value);
                setFocusIndex(index);
              }}
              onFocus={() => {
                if (!option.disabled) setFocusIndex(index);
              }}
            />
          );
        })}
      </div>
    );
  }
);

import {
  type FormEvent,
  type KeyboardEvent,
  useId,
  useRef,
  useState,
} from "react";
import { Icon } from "../Icon";
import styles from "./SearchBar.module.css";

export interface SearchBarProps {
  /** Controlled input value. */
  value?: string;
  /** Initial value for uncontrolled usage. */
  defaultValue?: string;
  /** Placeholder text. @default "게임명 검색" */
  placeholder?: string;
  /** Fired on every keystroke with the new value. */
  onChange?: (value: string) => void;
  /** Fired when the user submits — Enter key or search button click. */
  onSubmit?: (value: string) => void;
  /** Disables the input and the submit button. */
  disabled?: boolean;
  /** Extra className applied to the outer container. */
  className?: string;
  /** Accessible label for the input. @default "검색" */
  "aria-label"?: string;
}

const DEFAULT_PLACEHOLDER = "게임명 검색";
const DEFAULT_ARIA_LABEL = "검색";

export function SearchBar({
  value: valueProp,
  defaultValue,
  placeholder = DEFAULT_PLACEHOLDER,
  onChange,
  onSubmit,
  disabled = false,
  className,
  "aria-label": ariaLabel = DEFAULT_ARIA_LABEL,
}: SearchBarProps) {
  const isControlled = valueProp !== undefined;
  const [internalValue, setInternalValue] = useState<string>(
    defaultValue ?? ""
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const currentValue = isControlled ? valueProp ?? "" : internalValue;

  const handleChange = (event: FormEvent<HTMLInputElement>) => {
    const next = event.currentTarget.value;
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const handleSubmit = () => {
    if (disabled) return;
    onSubmit?.(currentValue);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSubmit();
    }
  };

  const rootClasses = [
    styles.root,
    disabled ? styles.rootDisabled : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses}>
      <input
        id={inputId}
        ref={inputRef}
        className={styles.input}
        type="search"
        role="searchbox"
        value={currentValue}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <button
        type="button"
        className={styles.button}
        onClick={handleSubmit}
        disabled={disabled}
        aria-label={ariaLabel}
      >
        <Icon name="search" size={24} aria-hidden />
      </button>
    </div>
  );
}

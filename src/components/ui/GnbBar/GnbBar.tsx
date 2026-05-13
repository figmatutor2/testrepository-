import type { HTMLAttributes } from "react";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { Logo } from "../Logo";
import styles from "./GnbBar.module.css";

export interface GnbBarProps
  extends Omit<HTMLAttributes<HTMLElement>, "onClick"> {
  /** Click handler for the menu button (left). */
  onMenuClick?: () => void;
  /** Click handler for the card icon (right). */
  onCardClick?: () => void;
  /** Click handler for the location icon (right). */
  onLocationClick?: () => void;
  /** Click handler for the "회원가입" (sign up) text link. */
  onSignUpClick?: () => void;
  /** Click handler for the "로그인" (login) outline button. */
  onLoginClick?: () => void;
  /** Optional class name applied to the outer container. */
  className?: string;
}

export function GnbBar({
  onMenuClick,
  onCardClick,
  onLocationClick,
  onSignUpClick,
  onLoginClick,
  className,
  ...rest
}: GnbBarProps) {
  const classes = [styles.gnbBar, className].filter(Boolean).join(" ");

  return (
    <nav
      aria-label="Global navigation"
      className={classes}
      data-node-id="7:1156"
      {...rest}
    >
      {/* Left section */}
      <div className={styles.left}>
        <button
          type="button"
          className={styles.iconButton}
          onClick={onMenuClick}
          aria-label="메뉴 열기"
        >
          <Icon name="menu" size={24} />
          <span className={styles.menuLabel}>메뉴</span>
        </button>
      </div>

      {/* Center logo */}
      <Logo className={styles.logo} />

      {/* Right section */}
      <div className={styles.right}>
        <button
          type="button"
          className={styles.iconOnlyButton}
          onClick={onCardClick}
          aria-label="카드"
        >
          <Icon name="card" size={24} />
        </button>
        <button
          type="button"
          className={styles.iconOnlyButton}
          onClick={onLocationClick}
          aria-label="매장 찾기"
        >
          <Icon name="location" size={24} />
        </button>
        <button
          type="button"
          className={styles.signUpLink}
          onClick={onSignUpClick}
        >
          회원가입
        </button>
        <Button variant="outline" size="md" onClick={onLoginClick}>
          로그인
        </Button>
      </div>
    </nav>
  );
}

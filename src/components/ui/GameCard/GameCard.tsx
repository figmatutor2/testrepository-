import { forwardRef, type HTMLAttributes } from "react";
import { Badge } from "../Badge";
import { Icon } from "../Icon";
import { Thumbnail } from "../Thumbnail";
import styles from "./GameCard.module.css";

export type GameCardOrientation = "vertical" | "horizontal";

export interface GameCardProps extends HTMLAttributes<HTMLElement> {
  /**
   * Image source URL displayed in the card's image zone.
   */
  imageSrc: string;
  /**
   * Required alt text for the thumbnail image.
   */
  imageAlt: string;
  /**
   * Game name shown in the title row.
   */
  title: string;
  /**
   * Game category shown beneath the title (rendered uppercase).
   */
  category: string;
  /**
   * Layout direction. Defaults to `"vertical"`.
   */
  orientation?: GameCardOrientation;
  /**
   * Show the green "Update" badge. Defaults to `true`.
   */
  showUpdateBadge?: boolean;
  /**
   * Override the badge label. Defaults to "Update".
   */
  updateBadgeLabel?: string;
  /**
   * Indicates desktop platform support. Defaults to `true`.
   */
  supportsDesktop?: boolean;
  /**
   * Indicates mobile platform support. Defaults to `true`.
   */
  supportsMobile?: boolean;
}

export const GameCard = forwardRef<HTMLElement, GameCardProps>(
  function GameCard(
    {
      imageSrc,
      imageAlt,
      title,
      category,
      orientation = "vertical",
      showUpdateBadge = true,
      updateBadgeLabel,
      supportsDesktop = true,
      supportsMobile = true,
      className,
      ...rest
    },
    ref
  ) {
    const orientationClass =
      orientation === "horizontal" ? styles.horizontal : styles.vertical;
    const classes = [styles.card, orientationClass, className]
      .filter(Boolean)
      .join(" ");

    return (
      <article ref={ref} className={classes} {...rest}>
        <div className={styles.imageZone}>
          <Thumbnail
            src={imageSrc}
            alt={imageAlt}
            className={styles.thumbnail}
          />
        </div>
        <div className={styles.info}>
          <div className={styles.title}>
            <p className={styles.titleText}>{title}</p>
            <p className={styles.categoryText}>{category}</p>
          </div>
          <div className={styles.deco}>
            {showUpdateBadge ? (
              <Badge variant="update">{updateBadgeLabel}</Badge>
            ) : (
              <span className={styles.badgeSpacer} aria-hidden="true" />
            )}
            <div className={styles.devices}>
              {supportsDesktop ? (
                <Icon
                  name="desktop"
                  size={24}
                  className={styles.deviceIcon}
                  aria-label="Desktop supported"
                />
              ) : null}
              {supportsMobile ? (
                <Icon
                  name="mobile"
                  size={24}
                  className={styles.deviceIcon}
                  aria-label="Mobile supported"
                />
              ) : null}
            </div>
          </div>
        </div>
      </article>
    );
  }
);

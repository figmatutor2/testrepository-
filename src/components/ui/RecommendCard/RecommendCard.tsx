import { forwardRef, type HTMLAttributes } from "react";
import { Badge, type BadgeVariant } from "../Badge";
import { Thumbnail } from "../Thumbnail";
import styles from "./RecommendCard.module.css";

export interface RecommendCardProps extends HTMLAttributes<HTMLElement> {
  /**
   * Image source URL displayed in the card's top zone.
   */
  imageSrc: string;
  /**
   * Required alt text for the thumbnail image.
   */
  imageAlt: string;
  /**
   * Game name shown beneath the badge.
   */
  title: string;
  /**
   * Badge variant. Defaults to "pick". Pass `null` to hide the badge.
   */
  badgeVariant?: BadgeVariant | null;
  /**
   * Optional override for the badge label. Falls back to the variant default.
   */
  badgeLabel?: string;
}

export const RecommendCard = forwardRef<HTMLElement, RecommendCardProps>(
  function RecommendCard(
    {
      imageSrc,
      imageAlt,
      title,
      badgeVariant = "pick",
      badgeLabel,
      className,
      ...rest
    },
    ref
  ) {
    const classes = [styles.card, className].filter(Boolean).join(" ");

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
          {badgeVariant ? (
            <Badge variant={badgeVariant}>{badgeLabel}</Badge>
          ) : null}
          <p className={styles.title}>{title}</p>
        </div>
      </article>
    );
  }
);

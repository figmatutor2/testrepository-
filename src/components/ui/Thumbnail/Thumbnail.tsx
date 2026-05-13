import { forwardRef, type ImgHTMLAttributes } from "react";
import styles from "./Thumbnail.module.css";

export interface ThumbnailProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "alt"> {
  /**
   * Image source URL.
   */
  src: string;
  /**
   * Required alt text for accessibility.
   */
  alt: string;
}

export const Thumbnail = forwardRef<HTMLImageElement, ThumbnailProps>(
  function Thumbnail({ src, alt, className, ...rest }, ref) {
    const classes = [styles.thumbnail, className].filter(Boolean).join(" ");

    return <img ref={ref} src={src} alt={alt} className={classes} {...rest} />;
  }
);

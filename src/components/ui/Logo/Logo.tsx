import logoNexon from "./logo-nexon.png";

export interface LogoProps {
  className?: string;
  width?: number | string;
  "aria-label"?: string;
}

export function Logo({
  className,
  width = 100,
  "aria-label": ariaLabel = "NEXON",
}: LogoProps) {
  return (
    <img
      src={logoNexon}
      alt={ariaLabel}
      aria-label={ariaLabel}
      width={width}
      className={className}
      data-node-id="5:1916"
    />
  );
}

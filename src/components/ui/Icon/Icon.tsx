import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  ExternalLink,
  type LucideIcon,
  type LucideProps,
  MapPin,
  Menu,
  Monitor,
  Search,
  Smartphone,
} from "lucide-react";

const iconMap = {
  location: MapPin,
  search: Search,
  next: ChevronRight,
  back: ChevronLeft,
  menu: Menu,
  newpage: ExternalLink,
  desktop: Monitor,
  mobile: Smartphone,
  card: CreditCard,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

export interface IconProps extends Omit<LucideProps, "ref"> {
  name: IconName;
}

export function Icon({ name, size = 24, ...props }: IconProps) {
  const LucideIconComponent = iconMap[name];
  return (
    <LucideIconComponent
      size={size}
      aria-hidden={!props["aria-label"]}
      {...props}
    />
  );
}

export const iconNames = Object.keys(iconMap) as IconName[];

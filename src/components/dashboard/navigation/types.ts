
import { ComponentType } from "react";

export interface NavigationItemType {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  section?: string;
  activeIcon?: ComponentType<{ className?: string }>;
  disabled?: boolean;
}

export type NavigationSectionType = Record<string, NavigationItemType[]>;

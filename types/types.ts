import type { LucideIcon } from "lucide-react";
import type { HTMLInputTypeAttribute } from "react";

export type InputField = {
  id?: number;
  name: string;
  type: HTMLInputTypeAttribute;
  placeholder: string;
  primaryIcon: LucideIcon;
  secondaryIcon?: LucideIcon | null;
};

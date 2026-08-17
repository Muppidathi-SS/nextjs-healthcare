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

export type DoctorCard = {
  id?: number;
  doctorName: string;
  doctorDepartment: string;
  doctorImage: string;
  days: string;
  time: string;
  doctorContact: string;
  doctorReview: number;
  buttonLabelName: string;
};

import { SearchIcon, SendHorizontalIcon } from "lucide-react";

export const HEADER_SEARCH = {
  id: 1,
  type: "text",
  name: "Search",
  placeholder: "Search doctors, specialties, and hospital locations",
  primaryIcon: SearchIcon,
  secondaryIcon: SendHorizontalIcon,
};

export const OVERVIEW = {
  title: "Overview",
  description:
    "Connecting you with trusted specialists, modern care, and support across a growing network of healthcare branches. Thousands of patients choose Medic for reliable, compassionate care every day.",
  metricsDetails: [
    {
      id: 1,
      metricsCount: "500+",
      metricsName: "Specialists",
    },
    {
      id: 2,
      metricsCount: "20+",
      metricsName: "Branches",
    },
    {
      id: 3,
      metricsCount: "120+",
      metricsName: "Doctors",
    },
    {
      id: 4,
      metricsCount: "20k+",
      metricsName: "Patients serverd",
    },
  ],
};

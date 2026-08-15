import { EyeIcon, LockKeyholeIcon, MailIcon, UserIcon } from "lucide-react";

export const LANDING_PAGES = [
  {
    id: 1,
    title: "Find the right doctor to Fast",
    imagePath: "/images/landing-1.png",
    description:
      "Browse trusted specialists by category and discover the right care in seconds, with expert doctors ready to support your health and well-being.",
    buttonLabel: "Next",
  },
  {
    id: 2,
    title: " Book & Manage with ease",
    imagePath: "/images/landing-2.png",
    description:
      "Pick a time that fits your schedule, book your visit in just a tap, and receive trusted care from experienced professionals—anytime, anywhere, with complete peace of mind..",
    buttonLabel: "Get Started",
  },
  {
    id: 3,
    title: "Welcome to Medic",
    imagePath: "/images/landing-3.png",
    description:
      "Your trusted healthcare companion — find the right doctors, book appointments, and stay on top of your care with ease...",
    buttonLabel: "Sign In",
    buttonSubLabel: "Create Account",
  },
];

export const SIGN_IN_PAGE = {
  title: "Login",
  description: "Please enter your email and password to access your account",
  inputFields: [
    {
      id: 1,
      type: "email",
      placeholder: "Email",
      primaryIcon: MailIcon,
    },
    {
      id: 2,
      type: "password",
      placeholder: "Password",
      primaryIcon: LockKeyholeIcon,
      secondaryIcon: EyeIcon,
    },
  ],
  buttonLabelName: "Sign In",
  helperText: "Don't have an account?",
};

export const SIGN_UP_PAGE = {
  title: "Create Account",
  description: "Please enter your name, email, password to create your account",
  inputFields: [
    {
      id: 1,
      type: "text",
      placeholder: "Name",
      primaryIcon: UserIcon,
    },
    {
      id: 2,
      type: "email",
      placeholder: "Email",
      primaryIcon: MailIcon,
    },
    {
      id: 3,
      type: "password",
      placeholder: "Set Password",
      primaryIcon: LockKeyholeIcon,
      secondaryIcon: EyeIcon,
    },
    {
      id: 4,
      type: "password",
      placeholder: "Confirm Password",
      primaryIcon: LockKeyholeIcon,
      secondaryIcon: EyeIcon,
    },
  ],
  buttonLabelName: "Sign Up",
  helperText: "Already have an account?",
};

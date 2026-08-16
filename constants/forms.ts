import { EyeIcon, LockKeyholeIcon, MailIcon, UserIcon } from "lucide-react";

export const SIGN_IN_PAGE = {
  title: "Login",
  description: "Please enter your email and password to access your account",
  inputFields: [
    {
      id: 1,
      name: "email",
      type: "email",
      placeholder: "Email",
      primaryIcon: MailIcon,
      secondaryIcon: null,
    },
    {
      id: 2,
      name: "password",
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
      name: "name",
      type: "text",
      placeholder: "Name",
      primaryIcon: UserIcon,
    },
    {
      id: 2,
      name: "email",
      type: "email",
      placeholder: "Email",
      primaryIcon: MailIcon,
    },
    {
      id: 3,
      name: "password",
      type: "password",
      placeholder: "Set Password",
      primaryIcon: LockKeyholeIcon,
      secondaryIcon: EyeIcon,
    },
    {
      id: 4,
      name: "confirm password",
      type: "password",
      placeholder: "Confirm Password",
      primaryIcon: LockKeyholeIcon,
      secondaryIcon: EyeIcon,
    },
  ],
  buttonLabelName: "Sign Up",
  helperText: "Already have an account?",
};

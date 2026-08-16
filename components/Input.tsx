import type { InputField } from "@/types/types";

export default function Input({ type, placeholder, primaryIcon, secondaryIcon }: InputField) {
  const PrimaryIcon = primaryIcon;
  const SecondaryIcon = secondaryIcon;

  return (
    <>
      <div className="flex h-full w-full items-center rounded-xl border border-gray-200 bg-white px-4 shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-all focus-within:border-[#075374] focus-within:ring-2 focus-within:ring-[#075374]/20">
        <PrimaryIcon size={22} strokeWidth={2.5} className="text-slate-700" />
        <input
          type={type}
          placeholder={placeholder}
          className="mx-4 w-full bg-transparent text-base text-gray-700 outline-none placeholder:text-gray-400"
        />
        {SecondaryIcon && (
          <SecondaryIcon
            size={22}
            strokeWidth={2.5}
            className="text-slate-700"
          />
        )}
      </div>
    </>
  );
}

import { Eye, EyeOff, LockKeyhole, Mail, User } from "lucide-react";
import Image from "next/image";

export default function SignUp() {
  return (
    <>
      <div className="flex h-screen w-full">
        <div className="w-1/2 bg-blue-500 flex justify-center items-center   ">
          <Image
            src="/images/sign-up.png"
            alt="Healthcare doctors"
            width={800}
            height={800}
            priority
            className="w-250 h-full"
          />
        </div>

        <div className="w-1/2 bg-white flex flex-col justify-center items-center">
          <h1 className="text-[#075374] font-medium text-[36px]">
            Create Account
          </h1>
          <p className="text-[#88a2b2] text-[18px]">
            Please enter your name, email, password to create your account
          </p>

          <div className="flex w-150 flex-col gap-5 mt-5 justify-center items-center">
            <div className="flex h-14 w-full items-center rounded-xl border border-gray-200 bg-white px-4 shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-all focus-within:border-[#075374] focus-within:ring-2 focus-within:ring-[#075374]/20">
              <User
                size={22}
                strokeWidth={2.5}
                className="text-slate-700 transition-colors group-focus-within:text-[#075374]"
              />
              <input
                type="text"
                placeholder="Name"
                className="ml-4 w-full bg-transparent text-base text-gray-700 outline-none placeholder:text-gray-400"
              />
            </div>
            <div className="flex h-14 w-full items-center rounded-xl border border-gray-200 bg-white px-4 shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-all focus-within:border-[#075374] focus-within:ring-2 focus-within:ring-[#075374]/20">
              <Mail size={22} strokeWidth={2.5} className="text-slate-700" />
              <input
                type="email"
                placeholder="Email"
                className="ml-4 w-full bg-transparent text-base text-gray-700 outline-none placeholder:text-gray-400"
              />
            </div>
            <div className="flex h-14 w-full items-center rounded-xl border border-gray-200 bg-white px-4 shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-all focus-within:border-[#075374] focus-within:ring-2 focus-within:ring-[#075374]/20">
              <LockKeyhole
                size={22}
                strokeWidth={2.5}
                className="text-slate-700"
              />
              <input
                type="email"
                placeholder="Email"
                className="mx-4 w-full bg-transparent text-base text-gray-700 outline-none placeholder:text-gray-400"
              />
              <Eye size={22} strokeWidth={2.5} className="text-slate-700" />
            </div>
            <div className="flex h-14 w-full items-center rounded-xl border border-gray-200 bg-white px-4 shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-all focus-within:border-[#075374] focus-within:ring-2 focus-within:ring-[#075374]/20">
              <LockKeyhole
                size={22}
                strokeWidth={2.5}
                className="text-slate-700"
              />
              <input
                type="email"
                placeholder="Email"
                className="mx-4 w-full bg-transparent text-base text-gray-700 outline-none placeholder:text-gray-400"
              />
              <EyeOff size={20} strokeWidth={2.5} className="text-slate-700" />
            </div>
            <button className="bg-[#075374] border-2 w-full border-[#075374] text-white h-14 py-3 text-[22px] rounded-xl cursor-pointer">
              Sign Up
            </button>
            <p className="text-[#88a2b2] text-[18px]">
              Already have an account?
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

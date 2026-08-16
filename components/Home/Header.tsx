import Image from "next/image";
import { Bell, Search, SendHorizontal, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <>
      <div className="bg-[#075374] flex w-full flex-row justify-between items-center px-4 py-10 rounded-b-[70px]">
        <div className="flex-1 flex gap-2">
          <div className="border-2 border-white w-22 h-22 flex justify-center items-center rounded-full">
            <Image
              src="/logo/logo.png"
              alt="Healthcare doctors"
              width={800}
              height={800}
              priority
              className="w-20 rounded-full h-20"
            />
          </div>
          <div className="flex flex-col text-white ml-4">
            <p className="text-[18px] font-thin text-gray-200">Good Morning</p>
            <h1 className="font-medium text-[32px]">Zunaira Mughat</h1>
            <p className="text-[18px] font-thin text-gray-300">
              Your health, our priority.
            </p>
          </div>
        </div>
        <div className="flex h-16 w-170 flex-col gap-8 justify-center items-center">
          <div className="flex h-full w-full items-center rounded-xl border border-gray-200 bg-white px-4 shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-all focus-within:border-[#075374] focus-within:ring-2 focus-within:ring-[#075374]/20">
            <Search size={22} strokeWidth={2.5} className="text-slate-700" />
            <input
              type="email"
              placeholder="Search doctors, specialties, and hospital locations"
              className="mx-4 w-full bg-transparent text-base text-gray-700 outline-none placeholder:text-gray-400"
            />
            <SendHorizontal
              size={22}
              strokeWidth={2.5}
              className="text-slate-700"
            />
          </div>
        </div>
        <div className="flex-1 flex flex-row justify-end gap-4">
          <div className="flex h-18 w-18 items-center justify-center rounded-full border-3 border-white">
            <Bell size={45} strokeWidth={2} className="text-white" />
          </div>
          <div className="flex h-19 w-19 items-center justify-center rounded-full">
            <UserCircle
              size={45}
              strokeWidth={1}
              className="text-white h-full w-full"
            />
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { LANDING_PAGES } from "@/constants/landing";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentPage = LANDING_PAGES[currentIndex];

  const handleNext = () => {
    if (currentIndex < LANDING_PAGES.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      if (currentPage.buttonLabel === "Sign In") router.push("/signin");
    }
  };

  return (
    <>
      <div className="h-screen flex flex-col justify-center items-center">
        <Image
          src={currentPage.imagePath}
          alt="Healthcare doctors"
          width={400}
          height={400}
          priority
          className="w-100 h-100"
        />
        <h1 className="text-[#075374] font-bold text-[48px]">
          {currentPage.title}
        </h1>
        <p className="text-[#88a2b2] text-[24px] w-300 text-center mt-4 ">
          {currentPage.description}
        </p>
        <div className="flex gap-2 mt-15 mb-15">
          {LANDING_PAGES.map((page, index) => (
            <div
              key={page.id}
              className={`h-1.5 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-[#075374] w-10"
                  : "bg-[#88a2b2] w-4"
              }`}
            />
          ))}
        </div>
        <button
          className="bg-[#075374] border-2 border-[#075374] text-white px-2 py-3 text-[24px] w-90 rounded-xl cursor-pointer"
          onClick={handleNext}
        >
          {currentPage.buttonLabel}
        </button>
        {currentPage.buttonSubLabel && (
          <button
            className="border-2 border-[#075374] text-[#075374] px-2 py-3 text-[24px] w-90 rounded-xl font-medium cursor-pointer mt-4"
            onClick={() => router.push("/signup")}
          >
            Create Account
          </button>
        )}
      </div>
    </>
  );
}

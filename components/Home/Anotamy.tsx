"use client";
import { ANOTAMY_ICONS } from "@/constants/Anotamy";
import Image from "next/image";
import { useState } from "react";

export default function Anotamy() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      {/* <section className="mt-12 flex flex-col items-center">
        <h1 className="text-[32px] font-semibold text-[#075374]">
          Anotamy Lists
        </h1>
        <p className="text-[#88a2b2] text-[18px] w-350 text-center">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae
          perferendis veniam ex, neque fugiat voluptas numquam non dignissimos
          dolore id quis repellendus nobis quam. Inventore obcaecati dignissimos
          amet sunt? Eos labor
        </p>
        <div className="py-10 overflow-hidden">
          <div className="flex gap-17 w-max animate-anatomy">
            {[...ANOTAMY_ICONS, ...ANOTAMY_ICONS].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={`${item.name}-${index}`}
                  className="bg-white h-25 w-25 p-3 rounded-full border border-gray-400/20 shadow-lg flex-shrink-0 flex justify-center items-center"
                >
                  <Icon />
                </div>
              );
            })}
          </div>
        </div>
      </section> */}
      <div className="my-10 flex flex-col items-center">
        <h1 className="text-[32px] font-semibold text-[#075374]">
          Anotamy Lists
        </h1>
        <p className="text-[#88a2b2] text-[18px] w-350 text-center">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae
          perferendis veniam ex, neque fugiat voluptas numquam non dignissimos
          dolore id quis repellendus nobis quam. Inventore obcaecati dignissimos
          amet sunt? Eos labor
        </p>
      </div>
      <section className="p-4 md:flex w-screen">
        <div className="scroll-container w-full">
          {ANOTAMY_ICONS.concat(ANOTAMY_ICONS).map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={`${item.name}-${index}`}
                className="bg-white h-25 w-25 p-3 rounded-full border border-gray-400/20 shadow-lg shrink-0 flex justify-center items-center"
              >
                <Icon />
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

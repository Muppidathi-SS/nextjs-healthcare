import { Calendar, PhoneCall, Star, Timer } from "lucide-react";
import Image from "next/image";

export default function Card() {
  return (
    <div className="bg-[#024972] h-80 w-150 flex justify-between rounded-3xl px-2">
      <div className="px-4 py-4 flex flex-col justify-between rounded-4xl">
        <div>
          <h1 className="text-white font-medium text-[24px]">Dr. Sarah Khan</h1>
          <p className="text-gray-300 text-[18px]">Dermatologist</p>
          <p className="text-gray-200 text-[18px] flex gap-2 mt-3">
            <Calendar /> Tue - Sat
          </p>
          <p className="text-gray-200 text-[18px] flex gap-2 mt-2">
            <Timer />
            10:00 AM to 04:00 PM
          </p>
          <p className="text-gray-200 text-[18px] flex gap-2 mt-2">
            <PhoneCall />
            +91 94565 62272
          </p>
        </div>
        <div className="flex gap-1 mt-2">
          <Star size={20} className="fill-white text-white" />
          <Star size={20} className="fill-white text-white" />
          <Star size={20} className="fill-white text-white" />
          <Star size={20} className="fill-white text-white" />
          <Star size={20} className="fill-white text-white" />
        </div>
        <button className="px-3 py-2 bg-white font-medium text-[16px] rounded-sm">
          Approach me
        </button>
      </div>
      <div>
        <Image
          src="/images/doctor-f.png"
          alt="Healthcare doctors"
          width={800}
          height={800}
          priority
          className="w-80 h-full rounded-4xl"
        />
      </div>
    </div>
  );
}

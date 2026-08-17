import { DoctorCard } from "@/types/types";
import { Calendar, PhoneCall, Star, Timer } from "lucide-react";
import Image from "next/image";

export default function Card({
  id,
  doctorName,
  doctorImage,
  doctorDepartment,
  doctorContact,
  doctorReview,
  time,
  days,
  buttonLabelName
}: DoctorCard) {
  return (
    <div className="bg-[#024972] h-80 w-150 flex justify-between rounded-3xl px-2">
      <div className="px-4 py-4 flex flex-col justify-between rounded-4xl">
        <div>
          <h1 className="text-white font-medium text-[24px]">{doctorName}</h1>
          <p className="text-gray-300 text-[18px]">{doctorDepartment}</p>
          <p className="text-gray-200 text-[18px] flex gap-2 mt-3">
            <Calendar /> {days}
          </p>
          <p className="text-gray-200 text-[18px] flex gap-2 mt-2">
            <Timer />
            {time}
          </p>
          <p className="text-gray-200 text-[18px] flex gap-2 mt-2">
            <PhoneCall />
            {doctorContact}
          </p>
        </div>
        <div className="flex gap-1 mt-2">
          {Array.from({ length: doctorReview }, (_, index) => (
            <Star
              key={index}
              size={20}
              className="fill-[#fda93b] text-[#fda93b]"
            />
          ))}
        </div>
        <button className="px-3 py-2 bg-[#d9edf9] font-medium text-[16px] rounded-sm">
          Approach me
        </button>
      </div>
      <div>
        <Image
          src={doctorImage}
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

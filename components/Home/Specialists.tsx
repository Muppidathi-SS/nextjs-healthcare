"use client";

import { SPECIALISTS } from "@/constants/home";
import { ChevronLeftCircle, ChevronRightCircle } from "lucide-react";
import { useState } from "react";
import Card from "./Card";

export default function Specialists() {
  const [currentPage, setCurrentPage] = useState(0);
  const cards = SPECIALISTS.doctorCards;
  const cardsPerPage = 2;

  const pages = Array.from(
    { length: Math.ceil(cards.length / cardsPerPage) },
    (_, index) =>
      cards.slice(index * cardsPerPage, index * cardsPerPage + cardsPerPage),
  );

  return (
    <section className="mt-12 flex flex-col items-center">
      <h1 className="text-[32px] font-semibold text-[#075374]">
        {SPECIALISTS.title}
      </h1>
      <p className="text-[#88a2b2] text-[18px] w-350 text-center">
        {SPECIALISTS.description}
      </p>
      <div className="mt-6 flex items-center">
        <button
          onClick={() => setCurrentPage((page) => page - 1)}
          disabled={currentPage === 0}
          className="mx-4 h-12 w-12 text-[#075374] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
        >
          <ChevronLeftCircle className="h-full w-full" />
        </button>

        <div className="w-350 py-5 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentPage * 100}%)` }}
          >
            {pages.map((page, pageIndex) => (
              <div
                key={pageIndex}
                className="grid w-full shrink-0 grid-cols-2 gap-8"
              >
                {page.map((doctor, index) => (
                  <div
                    key={doctor.id}
                    className={`flex min-w-0 ${
                      index % 2 === 0 ? "justify-start" : "justify-end"
                    }`}
                  >
                    <Card
                      id={doctor.id}
                      doctorName={doctor.doctorName}
                      doctorImage={doctor.doctorImage}
                      doctorContact={doctor.doctorContact}
                      doctorDepartment={doctor.doctorDepartment}
                      doctorReview={doctor.doctorReview}
                      time={doctor.time}
                      days={doctor.days}
                      buttonLabelName={SPECIALISTS.buttonLabelName}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          onClick={() => setCurrentPage((page) => page + 1)}
          disabled={currentPage === pages.length - 1}
          className="mx-4 h-12 w-12 text-[#075374] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
        >
          <ChevronRightCircle className="h-full w-full" />
        </button>
      </div>
    </section>
  );
}

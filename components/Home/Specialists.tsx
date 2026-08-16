"use client";

import { SPECIALISTS } from "@/constants/home";
import {
  ChevronLeftCircle,
  ChevronRightCircle,
} from "lucide-react";
import Card from "./Card";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export default function Specialists() {
  const cards = ["Dr Abc", "Dr bcd", "Dr hh", "Dr ghghg", "Dr dhsgdjgsh"];
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const cardsPerPage = 2;
  const maxStartIndex = Math.max(0, cards.length - cardsPerPage);
  const visibleCards = cards.slice(startIndex, startIndex + cardsPerPage);

  const handleNext = () => {
    setDirection(1);
    setStartIndex((prev) => Math.min(prev + cardsPerPage, maxStartIndex));
  };

  const handlePrevious = () => {
    setDirection(-1);
    setStartIndex((prev) => Math.max(prev - cardsPerPage, 0));
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center mt-12">
        <h1 className="text-[#075374] font-semibold text-[32px]">
          {SPECIALISTS.title}
        </h1>
        <p className="text-[#88a2b2] text-[18px] w-350 text-center">
          {SPECIALISTS.description}
        </p>
        <div className="flex items-center justify-center">
          <button
            onClick={handlePrevious}
            disabled={startIndex === 0}
            className="mx-4 h-15 w-15 text-[#075374] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeftCircle className="h-full w-full" />
          </button>

          <div className="relative  overflow-hidden py-8">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={startIndex}
                initial={{ x: direction === 1 ? "100%" : "-100%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: direction === 1 ? "-100%" : "100%", opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex gap-8"
              >
                {visibleCards.map((item) => (
                  <Card key={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={handleNext}
            disabled={startIndex === maxStartIndex}
            className="mx-4 h-15 w-15 text-[#075374] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRightCircle className="h-full w-full" />
          </button>
        </div>
      </div>
    </>
  );
}

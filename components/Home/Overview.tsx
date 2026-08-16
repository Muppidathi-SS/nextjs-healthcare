import React from "react";

import { OVERVIEW } from "@/constants/home";

export default function Overview() {
  return (
    <>
      <div className="flex flex-col justify-center items-center mt-5">
        <h1 className="text-[#075374] font-semibold text-[32px]">
          {OVERVIEW.title}
        </h1>
        <p className="text-[#88a2b2] text-[18px] w-350 text-center">
          {OVERVIEW.description}
        </p>
        <div className="flex justify-between items-center mt-5 w-260 rounded-xl border border-gray-200 bg-white px-14 py-5 shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
          {OVERVIEW.metricsDetails.map((metrics) => (
            <React.Fragment key={metrics.id}>
              <div
                key={metrics.id}
                className="flex flex-col justify-center items-center"
              >
                <h1 className="font-medium text-black text-[32px]">
                  {metrics.metricsCount}
                </h1>
                <p className="text-[#88a2b2] text-[18px] font-light">
                  {metrics.metricsName}
                </p>
              </div>
              {metrics.id !== OVERVIEW.metricsDetails.length && (
                <div className="h-16 w-0.5 rounded-full bg-gray-300"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}

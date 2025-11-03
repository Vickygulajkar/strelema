import React from "react";
import partner1 from "/src/assets/Images/partner1.png";
import partner2 from "/src/assets/Images/partner2.png";
import partner3 from "/src/assets/Images/partner3.png";
import partner4 from "/src/assets/Images/partner4.png";
import partner5 from "/src/assets/Images/partner5.png";

export default function Partners() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between gap-6">
          {/* 1st partner */}
          <div className="flex items-center justify-center">
            <img
              src={partner1}
              alt="Partner 1"
              className="w-[130px] h-[130px] object-contain mix-blend-luminosity opacity-90"
            />
          </div>

          {/* 2nd partner */}
          <div className="flex items-center justify-center">
            <img
              src={partner2}
              alt="Partner 2"
              className="w-[173px] h-[110px] object-contain mix-blend-luminosity opacity-90"
            />
          </div>

          {/* 3rd partner (highlighted) */}
          <div className="rounded-2xl bg-white  px-8 py-6">
            <img
              src={partner3}
              alt="Partner 3"
              className="w-[162px] h-[162px] object-contain"
            />
          </div>

          {/* 4th partner */}
          <div className="flex items-center justify-center">
            <img
              src={partner4}
              alt="Partner 4"
              className="w-[162px] h-[32px] object-contain mix-blend-luminosity opacity-90"
            />
          </div>

          {/* 5th partner */}
          <div className="flex items-center justify-center">
            <img
              src={partner5}
              alt="Partner 5"
              className="w-[94px] h-[21px] object-contain mix-blend-luminosity opacity-90"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";

import imgRome from "../assets/Images/32e1459ae49e57046b9c9bf320fe245919168bb0.png";
import imgLondon from "../assets/Images/599d5437ff6f71a7522170940c3ac66332ac8d2f.jpg";
import imgEurope from "../assets/Images/1119f8e879b2e4cb46bd33155639a62530f9a579.png";
import destinationbg from "/src/assets/Images/desctination-bg.png"



const items = [
  {
    city: "Rome, Italy",
    price: "$5.42k",
    days: "10 Days Trip",
    img: imgRome,
  },
  {
    city: "London, UK",
    price: "$4.2k",
    days: "12 Days Trip",
    img: imgLondon,
  },
  {
    city: "Full Europe",
    price: "$15k",
    days: "28 Days Trip",
    img: imgEurope,
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl px-6">
        <h3 className="text-center text-xs tracking-widest text-[#5E6282]">Top Selling</h3>
        <h2
          className="mt-2 text-center font-bold text-[40px] leading-[100%] tracking-[0] text-[#14183E]"
          style={{ fontFamily: 'Volkhov, serif' }}
        >
          Top Destinations
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {items.map((d, idx) => (
            <div
              key={d.city}
              className="group relative z-10 w-[315px] h-[457px] rounded-2xl bg-white shadow-[0_10px_30px_rgba(25,25,25,0.06)] hover:shadow-[0_20px_40px_rgba(25,25,25,0.10)] transition transform hover:-translate-y-1 mx-auto"
            >
              {/* top image */}
              <div className="h-80 w-full overflow-hidden rounded-t-2xl">
                <img src={d.img} alt={d.city} className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-[#1F2937]">{d.city}</p>
                  <span className="font-semibold text-[#5E6282]">{d.price}</span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-[#5E6282]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#5E6282]">
                    <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" fill="currentColor"/>
                  </svg>
                  <span>{d.days}</span>
                </div>
              </div>

              {/* decorative bg for 3rd card */}
              {idx === 2 && (
                <img
                  src={destinationbg}
                  alt=""
                  aria-hidden
                  className="pointer-events-none select-none absolute -right-16 top-1/2 -translate-y-1/2 hidden md:block z-[-1]"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

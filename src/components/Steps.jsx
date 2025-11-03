import React from "react";
import romeImg from "../assets/Images/0936a74669c796b13d6446c8177e79c2a2249ca6.png";
import girlImg from "../assets/Images/bdc4e9e798bb7e15ae87fe31c13c5b3cc6d31461.jpg";
import makePayment from "/src/assets/Images/makePayment.png"
import reachAirport from "/src/assets/Images/reachAirport.png"
import chooseDestination from "/src/assets/Images/choose_destination.png"



const steps = [
  { title: "Choose Destination", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.", color: "#F1A501", icon: chooseDestination },
  { title: "Make Payment", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.", color: "#DF6951", icon: makePayment },
  { title: "Reach Airport on Selected Date", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.", color: "#006380", icon: reachAirport },
];

export default function Steps() {
  return (
    <section id="steps" className="py-20">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left copy */}
        <div>
          <p className="text-sm text-[#5E6282] font-semibold">Easy and Fast</p>
          <h2
            className="mt-2 font-bold text-[#14183E] text-[40px] md:text-[50px] leading-[120%]"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Book Your Next Trip
            <br />
            In 3 Easy Steps
          </h2>

          <div className="mt-8 space-y-7">
            {steps.map((s) => (
              <div key={s.title} className="flex items-start gap-5">
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center shadow-sm"
                  style={{ backgroundColor: `${s.color}22` }}
                >
                  <img src={s.icon} alt="" className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-[#14183E]">{s.title}</p>
                  <p className="text-sm text-[#5E6282] max-w-[360px] leading-[170%]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right card */}
        <div className="relative">
          {/* stacked shadow card behind */}
          <div className="absolute inset-x-6 bottom-4 h-28 rounded-2xl bg-white shadow-[0_20px_50px_rgba(25,25,25,0.08)] blur-[2px] -z-10" />
          <div className="rounded-2xl bg-white shadow-[0_10px_30px_rgba(25,25,25,0.10)] p-4 w-full max-w-md ml-auto">
            <div className="h-60 w-full overflow-hidden rounded-xl">
              <img src={girlImg} alt="Trip image" className="h-full w-full object-cover" />
            </div>
            <div className="mt-4">
              <p className="font-semibold text-[#14183E]">Trip To Greece</p>
              <p className="text-sm text-[#5E6282]">14-29 June | by Robbin</p>
            </div>

            <div className="mt-3 flex items-center gap-3 text-[#5E6282]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">🏷️</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">🛡️</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">❤</span>
            </div>

            {/* bottom meta row */}
            <div className="mt-5 flex items-center justify-between text-[#5E6282]">
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2"><span className="text-lg">📷</span></div>
                <div className="flex items-center gap-2"><span className="text-lg">🗺️</span></div>
                <div className="flex items-center gap-2"><span className="text-lg">🎧</span></div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-xl">👥</span>
                <span>24 people going</span>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -right-6 bottom-8 rounded-2xl bg-white p-4 shadow-[0_15px_40px_rgba(25,25,25,0.15)] w-56">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-full">
                <img src={romeImg} alt="rome" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-xs text-[#5E6282]">Ongoing</p>
                <p className="text-sm font-semibold text-[#14183E]">Trip to rome</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-[40%] bg-[#8A79DF]"></div>
              </div>
              <p className="mt-1 text-xs text-[#5E6282]">40% completed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

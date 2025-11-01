import React from "react";
import traveller from "../assets/Images/Traveller.jpeg";
import bg from "../assets/Images/bg.jpeg";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden mt-10">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="uppercase font-poppins text-xs tracking-widest text-[#DF6951] font-semibold">Best destinations around the world</p>
          <h1
            className="mt-3 font-bold text-[84px] text-[#181E4B] leading-[89px] tracking-[-0.04em]"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Travel, enjoy and live a new and full life
          </h1>
          <p
            className="mt-4 text-gray-600 text-[16px] leading-[30px] tracking-[0] max-w-[477px]"
            style={{ fontFamily: 'Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}
          >
            Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <a href="#services" className="px-5 py-3 rounded-md bg-[#F2994A] text-white hover:bg-[#F2994A] transition">Find out more </a>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Play demo"
                className="relative inline-flex h-12 w-12 rounded-full focus:outline-none"
              >
                <span className="absolute inset-0 rounded-full bg-[#DF6951] opacity-40 blur-md" aria-hidden="true"></span>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#DF6951] shadow-lg">
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    <path d="M0.5 1.5V14.5L13 8L0.5 1.5Z" fill="currentColor" />
                  </svg>
                </span>
              </button>
              <span
                className="text-[#686D77] text-[16px] leading-[30px]"
                style={{ fontFamily: 'Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}
              >
                Play demo
              </span>
            </div>
          </div>
        </div>

        <div className="relative">
          <img src={bg} alt="decor" className="absolute -right-16 -top-16 w-[520px] opacity-40 select-none pointer-events-none rotate-6" />
          <img src={traveller} alt="traveller" className="relative z-10 w-[520px] max-w-full rounded-xl shadow-2xl" />
        </div>
      </div>
    </section>
  );
}
